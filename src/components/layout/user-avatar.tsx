import Image from "next/image";
import { isAllowedImageUrl } from "@/lib/image-hosts";
import { cn } from "@/lib/utils";

type UserAvatarProps = {
  name: string;
  image?: string | null;
  className?: string; // the size and the background colour of the circle (shown when there is no photo)
};

// A round avatar: the person's photo, or their first letter when they have none.
// A photo link from an unknown website is ignored (the letter is shown), so it can never break the page.
export const UserAvatar = ({ name, image, className }: UserAvatarProps) => (
  <span
    aria-hidden="true"
    className={cn("relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold", className)}
  >
    {image && isAllowedImageUrl(image) ? (
      <Image src={image} alt="" fill sizes="96px" className="object-cover" />
    ) : (
      name.trim().charAt(0).toUpperCase() || "?"
    )}
  </span>
);
