import Image from "next/image";
import { cn } from "@/lib/utils";

type PackageCoverProps = {
  src?: string; // no photo: the green gradient shows instead
  alt: string;
  sizes: string; // how wide the photo is on screen, so the browser downloads the right size
  preload?: boolean; // true for the big photo at the top of the page, so it starts loading early
  className?: string; // the shape: for example "aspect-[4/3] rounded-card"
};

// One photo in a frame. The gallery (client) and the details page (server) both use it.
export const PackageCover = ({ src, alt, sizes, preload = false, className }: PackageCoverProps) => (
  <div className={cn("relative overflow-hidden bg-linear-135/srgb from-emerald to-emerald-light", className)}>
    {src && <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />}
  </div>
);
