import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Same look as the Input, for longer text. It has softer corners because a full pill shape looks odd on a tall box.
const Textarea = ({ className, ...props }: ComponentProps<"textarea">) => (
  <textarea
    data-slot="textarea"
    className={cn(
      "min-h-28 w-full min-w-0 resize-y rounded-[22px] border-[1.5px] border-sand-line bg-white px-[18px] py-3 text-sm text-ink transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-emerald-light focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
      className,
    )}
    {...props}
  />
);

export { Textarea };
