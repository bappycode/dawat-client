"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { PackageStatusBadge } from "@/components/manager/package-status-badge";
import { PackageCover } from "@/components/packages/package-cover";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { type AdminPackageItem, setPackageHidden } from "@/lib/admin-packages";
import { formatTaka } from "@/lib/format";

// One package with its owner, and the admin's two actions: hide it, or restore a hidden one
export const AdminPackageRow = ({ item }: { item: AdminPackageItem }) => {
  const queryClient = useQueryClient();
  const isHidden = item.status === "hidden_by_admin";

  const mutation = useMutation({
    mutationFn: (hidden: boolean) => setPackageHidden(item.id, hidden),
    onSuccess: (_row, hidden) => {
      toast.success(hidden ? "Package hidden" : "Package restored");
      return queryClient.invalidateQueries({ queryKey: ["admin-packages"] });
    },
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
  });

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4">
      <PackageCover src={item.coverImage ?? undefined} alt="" sizes="64px" className="size-16 shrink-0 rounded-xl" />

      <div className="min-w-0 flex-1 basis-48">
        <p className="truncate font-bold text-ink">{item.name}</p>
        <p className="truncate text-sm text-ink-soft">
          {item.businessName} · {item.managerName}
        </p>
        <p className="truncate text-sm text-ink-soft">{item.category?.name ?? "No category"}</p>
      </div>

      <p className="text-sm text-ink">
        <span className="font-bold">{formatTaka(item.pricePerPerson)}</span> / person
      </p>

      <PackageStatusBadge status={item.status} />

      <div className="flex flex-wrap items-center gap-2">
        {/* only a published package has a public page */}
        {item.status === "published" && (
          <Button asChild variant="ghost" size="sm" className="max-md:h-11">
            <Link href={`/packages/${item.id}`}>View</Link>
          </Button>
        )}
        <ConfirmDialog
          trigger={
            <Button variant="outline" size="sm" className={isHidden ? "max-md:h-11" : "text-danger hover:text-danger max-md:h-11"} disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : isHidden ? "Restore" : "Hide"}
            </Button>
          }
          title={isHidden ? `Restore "${item.name}"?` : `Hide "${item.name}"?`}
          description={
            isHidden
              ? "It goes back to unpublished. The manager decides when to publish it again."
              : "It disappears from the website, and the manager cannot publish it until you restore it."
          }
          confirmLabel={isHidden ? "Restore package" : "Hide package"}
          confirmVariant={isHidden ? "default" : "destructive"}
          onConfirm={() => mutation.mutate(!isHidden)}
        />
      </div>
    </li>
  );
};
