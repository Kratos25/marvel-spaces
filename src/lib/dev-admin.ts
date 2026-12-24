// Temporary admin login from environment variables.
// Active only when DEV_ADMIN_EMAIL, DEV_ADMIN_PASSWORD and DEV_ADMIN_SECRET (32+ chars) are all set.
// Uses Web Crypto only, so it works in middleware (edge) and on the server.

export const DEV_ADMIN_COOKIE = "marvel_dev_admin";
const SESSION_HOURS = 12;
export const DEV_SESSION_MAX_AGE = SESSION_HOURS * 60 * 60;

function devAdminConfig() {
  const email = process.env.DEV_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.DEV_ADMIN_PASSWORD;
  const secret = process.env.DEV_ADMIN_SECRET;
  if (!email || !password || !secret || secret.length < 32) return null;
  return { email, password, secret };
}

export function isDevAdminEnabled() {
  return devAdminConfig() !== null;
}

const encoder = new TextEncoder();

async function hmac(data: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function checkDevCredentials(email: string, password: string) {
  const cfg = devAdminConfig();
  if (!cfg) return false;
  // Compare HMACs so the check takes the same time whatever the password length.
  const [given, expected] = await Promise.all([hmac(password, cfg.secret), hmac(cfg.password, cfg.secret)]);
  return email.trim().toLowerCase() === cfg.email && safeEqual(given, expected);
}

export async function createDevSessionToken() {
  const cfg = devAdminConfig();
  if (!cfg) return null;
  const exp = Date.now() + DEV_SESSION_MAX_AGE * 1000;
  return `${exp}.${await hmac(`${cfg.email}|${exp}`, cfg.secret)}`;
}

export async function verifyDevSessionToken(token: string | undefined) {
  const cfg = devAdminConfig();
  if (!cfg || !token) return null;
  const [expStr, sig = ""] = token.split(".");
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Date.now()) return null;
  const expected = await hmac(`${cfg.email}|${exp}`, cfg.secret);
  return safeEqual(sig, expected) ? { email: cfg.email } : null;
}
