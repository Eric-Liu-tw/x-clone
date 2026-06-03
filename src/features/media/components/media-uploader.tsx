"use client";

import { useRef, useState } from "react";
import { uploadToCloudinary } from "@/features/media/lib/cloudinary";
import type { PostMedia } from "@/types/post";
import { Button } from "@/components/ui/button";

interface MediaUploaderProps {
  value: PostMedia[];
  onChange: (media: PostMedia[]) => void;
  maxFiles?: number;
}

export function MediaUploader({
  value,
  onChange,
  maxFiles = 4,
}: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    if (value.length >= maxFiles) {
      setError(`最多上傳 ${maxFiles} 個媒體`);
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const remaining = maxFiles - value.length;
      const toUpload = Array.from(files).slice(0, remaining);
      const uploaded: PostMedia[] = [];

      for (const file of toUpload) {
        const result = await uploadToCloudinary(file);
        uploaded.push(result);
      }

      onChange([...value, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "上傳失敗");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function removeAt(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <Button
        type="button"
        variant="ghost"
        disabled={uploading || value.length >= maxFiles}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? "上傳中…" : "新增圖片/影片"}
      </Button>
      {error && <p className="text-sm text-red-400">{error}</p>}
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {value.map((item, index) => (
            <li
              key={`${item.url}-${index}`}
              className="relative overflow-hidden rounded-lg border border-zinc-700"
            >
              {item.type === "video" ? (
                <video src={item.url} className="h-20 w-20 object-cover" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt=""
                  className="h-20 w-20 object-cover"
                />
              )}
              <button
                type="button"
                className="absolute right-0 top-0 bg-black/70 px-1 text-xs text-white"
                onClick={() => removeAt(index)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
