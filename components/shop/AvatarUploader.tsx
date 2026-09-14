"use client";

import { useRef, useState, useTransition } from "react";
import { uploadAvatar } from "@/lib/actions/profile";

export default function AvatarUploader({
  initialUrl,
  initial,
}: {
  initialUrl: string | null;
  initial: string;
}) {
  const [preview, setPreview] = useState<string | null>(initialUrl);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    const formData = new FormData();
    formData.set("avatar", file);

    startTransition(async () => {
      const result = await uploadAvatar(formData);
      if (result.error) {
        setError(result.error);
        setPreview(initialUrl);
      } else if (result.avatarUrl) {
        setPreview(result.avatarUrl);
      }
    });
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-white shadow-xl">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Foto profil" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-[var(--font-fraunces)] text-3xl text-[#D1477A]">{initial}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isPending}
          className="absolute inset-0 flex items-center justify-center bg-[#3B2417]/0 opacity-0 transition-colors duration-200 group-hover:bg-[#3B2417]/40 group-hover:opacity-100"
        >
          <span className="text-xs font-medium text-white">
            {isPending ? "..." : "Ganti"}
          </span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />

      {error && <p className="text-xs text-white/90 bg-[#993556]/80 rounded px-2 py-1">{error}</p>}
    </div>
  );
}