import { Loader2Icon } from "lucide-react";
import { cn } from "@/lib/utils";

// The turning circle on its own, for example inside a button
export const Spinner = ({ className }: { className?: string }) => (
  <Loader2Icon aria-hidden="true" className={cn("animate-spin", className)} />
);

// A centred spinner for a whole page or panel that is still loading
export const PageSpinner = ({ label = "Loading..." }: { label?: string }) => (
  <div role="status" className="flex min-h-64 flex-col items-center justify-center gap-3">
    <Spinner className="size-10 text-emerald" />
    <span className="text-sm text-ink-soft">{label}</span>
  </div>
);
