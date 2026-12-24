import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES, MEDIA_BUCKET } from "@/lib/constants";

export const dynamic = "force-dynamic";

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };
const FOLDERS = ["properties", "sliders"];

/**
 * Returns a one-time signed upload URL. The browser then uploads the file
 * straight to Supabase Storage, so large images never pass through Vercel.
 */
export async function POST(request: NextRequest) {
  const { supabase, user, isAdmin } = await getAdmin();
  if (!user || !isAdmin) return NextResponse.json({ error: "Sign in again to upload images." }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { contentType?: string; size?: number; folder?: string } | null;
  const contentType = body?.contentType ?? "";
  const size = Number(body?.size ?? 0);
  const folder = body?.folder && FOLDERS.includes(body.folder) ? body.folder : "properties";

  if (!ACCEPTED_IMAGE_TYPES.includes(contentType)) {
    return NextResponse.json({ error: "Use a JPG, PNG, WebP or AVIF image." }, { status: 400 });
  }
  if (!size || size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "Images must be under 5 MB." }, { status: 400 });
  }

  const path = `${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${EXT[contentType]}`;
  const { data, error } = await supabase.storage.from(MEDIA_BUCKET).createSignedUploadUrl(path);
  if (error || !data) {
    return NextResponse.json({ error: `Couldn’t start the upload: ${error?.message ?? "unknown error"}` }, { status: 500 });
  }

  const publicUrl = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
  return NextResponse.json({ path: data.path, token: data.token, publicUrl });
}
