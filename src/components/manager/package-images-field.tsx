"use client";

import { useRef, useState } from "react";
import { PackageCover } from "@/components/packages/package-cover";
import { Button } from "@/components/ui/button";
import { imageAccept, maxImageMb } from "@/lib/image-file";
import { uploadImage } from "@/lib/upload-image";

export const maxPackageImages = 6;

type PackageImagesFieldProps = {
  images: string[]; // links, the first one is the cover
  onChange: (images: string[]) => void;
  error?: string;
};

// Up to 6 photos for a package. Each photo uploads as soon as it is chosen.
// The first photo is the cover (the one on the package card), and any photo can be made the cover.
export const PackageImagesField = ({ images, onChange, error }: PackageImagesFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleChoose = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).slice(0, maxPackageImages - images.length);
    event.target.value = ""; // so choosing the same file again still works
    if (files.length === 0) {
      return;
    }

    setBusy(true);
    setUploadError(null);
    const uploaded: string[] = [];
    let firstProblem: string | null = null;

    // One at a time (simple, and it keeps the order the person chose)
    for (const file of files) {
      try {
        uploaded.push(await uploadImage(file));
      } catch (problem) {
        firstProblem ??= `${file.name}: ${problem instanceof Error ? problem.message : "upload failed"}`;
      }
    }

    if (uploaded.length > 0) {
      onChange([...images, ...uploaded]);
    }
    setUploadError(firstProblem);
    setBusy(false);
  };

  const makeCover = (index: number) => onChange([images[index], ...images.filter((_, i) => i !== index)]);
  const remove = (index: number) => onChange(images.filter((_, i) => i !== index));

  const message = uploadError ?? error;

  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((src, index) => (
            <li key={src} className="space-y-2">
              <div className="relative">
                <PackageCover src={src} alt={`Package photo ${index + 1}`} sizes="200px" className="aspect-4/3 rounded-card" />
                {index === 0 && (
                  <span className="absolute top-2 left-2 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-emerald-deep shadow">
                    Cover
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {index > 0 && (
                  <Button type="button" variant="outline" size="sm" className="max-md:h-11" onClick={() => makeCover(index)}>
                    Make cover
                  </Button>
                )}
                <Button type="button" variant="ghost" size="sm" className="text-danger hover:text-danger max-md:h-11" onClick={() => remove(index)}>
                  Remove
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <input ref={inputRef} type="file" multiple accept={imageAccept} onChange={handleChoose} className="hidden" aria-label="Add package photos" />
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={busy || images.length >= maxPackageImages}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? "Uploading..." : images.length === 0 ? "Add photos" : "Add more photos"}
        </Button>
        <p className="text-sm text-muted-foreground">
          {images.length} of {maxPackageImages} · JPG, PNG or WebP, up to {maxImageMb} MB each
        </p>
      </div>
      {message && (
        <p role="alert" className="text-sm text-danger">
          {message}
        </p>
      )}
    </div>
  );
};
