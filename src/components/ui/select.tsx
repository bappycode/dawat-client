import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// A normal dropdown with the same look as the Input. The browser's own select works well on phones.
const Select = ({ className, ...props }: ComponentProps<"select">) => (
  <select
    data-slot="select"
    className={cn(
      "h-11 w-full min-w-0 cursor-pointer rounded-full border-[1.5px] border-sand-line bg-white px-[18px] text-sm text-ink transition-colors outline-none focus-visible:border-emerald-light focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
      className,
    )}
    {...props}
  />
);

export { Select };
