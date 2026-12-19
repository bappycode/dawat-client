"use client";

import { useEffect, useRef, useState } from "react";
import { UserAvatar } from "@/components/layout/user-avatar";
import { Button } from "@/components/ui/button";
import { imageAccept, maxImageMb, validateImageFile } from "@/lib/image-file";

type PhotoPickerProps = {
  label: string; // for example "Profile photo"
  name: string; // the person's or business's name: its first letter shows while there is no photo
  url?: string | null; // the photo that is already saved
  previewChosen?: boolean; // true: show the file the person just chose (for forms that upload later, like register)
  busy?: boolean; // true while the parent uploads
  onSelect: (file: File) => void;
  onRemove: () => void;
};

// Round preview, a "Choose photo" button and a Remove button. It only picks the file and checks it.
// What happens next (upload now, or later) is up to the parent, so this works in every form.
export const PhotoPicker = ({ label, name, url, previewChosen, busy, onSelect, onRemove }: PhotoPickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null); // a preview of the chosen file, made in the browser
  const localUrlRef = useRef<string | null>(null); // the same value, so we can free it when the picker closes

  const showLocalUrl = (next: string | null) => {
    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current); // free the memory of the previous preview
    }
    localUrlRef.current = next;
    setLocalUrl(next);
  };

  useEffect(
    () => () => {
      if (localUrlRef.current) {
        URL.revokeObjectURL(localUrlRef.current);
      }
    },
    [],
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = event.target.files?.[0];
    event.target.value = ""; // so choosing the same file again still triggers this
    if (!chosen) {
      return;
    }

    const problem = validateImageFile(chosen);
    setError(problem);
    if (problem) {
      return;
    }
    if (previewChosen) {
      showLocalUrl(URL.createObjectURL(chosen));
    }
    onSelect(chosen);
  };

  const hasPhoto = !!(localUrl || url);

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-ink">{label}</p>
      <div className="flex items-center gap-4">
        {localUrl ? (
          // A plain <img>: next/image only loads from the allowed websites, and this preview is a local file
          // eslint-disable-next-line @next/next/no-img-element
          <img src={localUrl} alt="" className="size-20 shrink-0 rounded-full object-cover" />
        ) : (
          <UserAvatar
            name={name}
            image={url}
            className="size-20 bg-linear-135/srgb from-saffron to-saffron-deep text-2xl text-on-saffron"
          />
        )}

        <div className="flex flex-wrap gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={imageAccept}
            onChange={handleChange}
            className="hidden"
            aria-label={label}
          />
          <Button type="button" variant="outline" disabled={busy} onClick={() => inputRef.current?.click()}>
            {busy ? "Uploading..." : hasPhoto ? "Change photo" : "Choose photo"}
          </Button>
          {hasPhoto && (
            <Button
              type="button"
              variant="ghost"
              size="default"
              disabled={busy}
              onClick={() => {
                setError(null);
                showLocalUrl(null);
                onRemove();
              }}
            >
              Remove
            </Button>
          )}
        </div>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">JPG, PNG or WebP, up to {maxImageMb} MB.</p>
      )}
    </div>
  );
};
