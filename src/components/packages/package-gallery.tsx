"use client";

import { useState } from "react";
import { PackageCover } from "@/components/packages/package-cover";
import { cn } from "@/lib/utils";

// A big photo with small photos under it. Clicking a small one shows it big.
// This is the only part of the details page that needs the browser (it remembers which photo is chosen),
// and the page only uses it when a package has more than one photo.
export const PackageGallery = ({ images, name }: { images: string[]; name: string }) => {
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-3">
      <PackageCover
        src={images[selected]}
        alt={`${name}, photo ${selected + 1} of ${images.length}`}
        sizes="(min-width: 1024px) 700px, 100vw"
        preload
        className="aspect-[4/3] rounded-card"
      />

      <ul className="grid grid-cols-4 gap-3 sm:grid-cols-5">
        {images.map((image, index) => (
          <li key={image}>
            <button
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === selected}
              className={cn(
                "block w-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                index === selected ? "ring-2 ring-emerald ring-offset-2" : "opacity-70 hover:opacity-100",
              )}
            >
              <PackageCover src={image} alt="" sizes="140px" className="aspect-[4/3] rounded-xl" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
