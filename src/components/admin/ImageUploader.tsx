"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, Upload, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES, MEDIA_BUCKET } from "@/lib/constants";

type Props = {
  name: string;
  label: string;
  folder: string;
  multiple?: boolean;
  defaultValue?: string[];
  hint?: string;
};

/**
 * Gets a signed upload URL from /admin/upload-url (admin-only), uploads the file
 * straight from the browser to Supabase Storage, then stores the public URL(s) in a hidden input for the server action.
 * Single mode → plain URL string. Multiple mode → JSON array of URLs.
 */
export function ImageUploader({ name, label, folder, multiple = false, defaultValue = [], hint }: Props) {
  const [urls, setUrls] = useState<string[]>(defaultValue.filter(Boolean));
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    setUploading(true);
    const uploaded: string[] = [];

    try {
      const supabase = createClient();
      for (const file of Array.from(files)) {
        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) throw new Error(`${file.name}: use JPG, PNG, WebP or AVIF`);
        if (file.size > MAX_UPLOAD_BYTES) throw new Error(`${file.name}: must be under 5 MB`);

        // 1. Ask the server (which checks admin access) for a one-time upload URL
        const res = await fetch("/admin/upload-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contentType: file.type, size: file.size, folder }),
        });
        const json = (await res.json().catch(() => ({}))) as { path?: string; token?: string; publicUrl?: string; error?: string };
        if (!res.ok || !json.path || !json.token || !json.publicUrl) {
          throw new Error(json.error ?? `${file.name}: upload couldn’t start`);
        }

        // 2. Upload the file straight to Supabase Storage
        const { error: upErr } = await supabase.storage
          .from(MEDIA_BUCKET)
          .uploadToSignedUrl(json.path, json.token, file, { contentType: file.type, cacheControl: "31536000" });
        if (upErr) throw new Error(upErr.message);

        uploaded.push(json.publicUrl);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      if (uploaded.length) setUrls((prev) => (multiple ? [...prev, ...uploaded] : [uploaded[uploaded.length - 1]]));
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const move = (from: number, to: number) =>
    setUrls((prev) => {
      if (to < 0 || to >= prev.length) return prev;
      const next = [...prev];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });

  return (
    <div>
      <span className="admin-label">{label}</span>
      {hint && <p className="mt-0.5 text-xs text-gray-500">{hint}</p>}
      <input type="hidden" name={name} value={multiple ? JSON.stringify(urls) : (urls[0] ?? "")} />

      <div className="mt-2 flex flex-wrap gap-3">
        {urls.map((url, i) => (
          <div key={url} className="group relative h-24 w-32 overflow-hidden rounded-lg border bg-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 top-0 flex justify-between p-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
              {multiple ? (
                <span className="flex gap-1">
                  <IconBtn label="Move left" onClick={() => move(i, i - 1)}><ArrowLeft className="h-3 w-3" /></IconBtn>
                  <IconBtn label="Move right" onClick={() => move(i, i + 1)}><ArrowRight className="h-3 w-3" /></IconBtn>
                </span>
              ) : <span />}
              <IconBtn label="Remove image" onClick={() => setUrls((prev) => prev.filter((u) => u !== url))}>
                <X className="h-3 w-3" />
              </IconBtn>
            </div>
          </div>
        ))}

        {(multiple || urls.length === 0) && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="flex h-24 w-32 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-gray-300 text-xs text-gray-500 hover:border-brand-600 hover:text-brand-600 disabled:opacity-60"
          >
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Upload className="h-5 w-5" />}
            {uploading ? "Uploading…" : multiple ? "Add images" : "Upload image"}
          </button>
        )}
        {!multiple && urls.length > 0 && (
          <button type="button" onClick={() => inputRef.current?.click()} className="self-end text-xs text-brand-700 underline">
            Replace
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(",")}
        multiple={multiple}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="rounded bg-black/60 p-1 text-white hover:bg-black/80">
      {children}
    </button>
  );
}
