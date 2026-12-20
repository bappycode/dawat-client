import { statusLabels, type PackageStatus } from "@/lib/manager-packages";
import { cn } from "@/lib/utils";

const styles: Record<PackageStatus, string> = {
  published: "bg-mint text-emerald-deep",
  unpublished: "bg-sand text-ink-soft",
  hidden_by_admin: "bg-danger/10 text-danger",
};

export const PackageStatusBadge = ({ status }: { status: PackageStatus }) => (
  <span className={cn("inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold", styles[status])}>
    {statusLabels[status]}
  </span>
);
