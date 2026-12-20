"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { PackageCover } from "@/components/packages/package-cover";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { formatTaka } from "@/lib/format";
import { changePackageStatus, deletePackage, type ManagerPackageItem } from "@/lib/manager-packages";
import { PackageStatusBadge } from "./package-status-badge";

type PackageRowProps = {
  item: ManagerPackageItem;
  onDeleted: () => void; // the list uses this to step back a page when the last row of a page is deleted
};

// One package in the list: photo, details, status and the actions (edit, publish/unpublish, delete).
// On a phone the parts wrap onto several lines, on a wide screen they sit in one row.
export const PackageRow = ({ item, onDeleted }: PackageRowProps) => {
  const queryClient = useQueryClient();
  const refreshList = () => queryClient.invalidateQueries({ queryKey: ["my-packages"] });
  const errorMessage = (error: Error) => toast.error(error.message || "Something went wrong. Please try again.");

  const statusMutation = useMutation({
    mutationFn: (status: "published" | "unpublished") => changePackageStatus(item.id, status),
    onSuccess: (_updated, status) => {
      toast.success(status === "published" ? "Package published" : "Package unpublished");
      refreshList();
    },
    onError: errorMessage,
  });

  const deleteMutation = useMutation({
    mutationFn: () => deletePackage(item.id),
    onSuccess: () => {
      toast.success("Package deleted");
      onDeleted();
      refreshList();
    },
    onError: errorMessage,
  });

  const busy = statusMutation.isPending || deleteMutation.isPending;
  const nextStatus = item.status === "published" ? "unpublished" : "published";

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4">
      <PackageCover
        src={item.coverImage ?? undefined}
        alt=""
        sizes="64px"
        className="size-16 shrink-0 rounded-xl"
      />

      <div className="min-w-0 flex-1 basis-48">
        <p className="truncate font-bold text-ink">{item.name}</p>
        <p className="truncate text-sm text-ink-soft">{item.category?.name ?? "No category"}</p>
      </div>

      <p className="text-sm text-ink">
        <span className="font-bold">{formatTaka(item.pricePerPerson)}</span> / person
        <span className="block text-ink-soft">Min {item.minGuests} guests</span>
      </p>

      <PackageStatusBadge status={item.status} />

      <div className="flex flex-wrap items-center gap-2">
        <Button asChild variant="outline" size="sm" className="max-md:h-11">
          <Link href={`/dashboard/manager/packages?edit=${item.id}`} scroll={false}>Edit</Link>
        </Button>
        {item.status !== "hidden_by_admin" && (
          <Button variant="secondary" size="sm" className="max-md:h-11" disabled={busy} onClick={() => statusMutation.mutate(nextStatus)}>
            {statusMutation.isPending ? "Saving..." : item.status === "published" ? "Unpublish" : "Publish"}
          </Button>
        )}
        <ConfirmDialog
          trigger={
            <Button variant="ghost" size="sm" disabled={busy} className="text-danger hover:text-danger max-md:h-11">
              Delete
            </Button>
          }
          title={`Delete "${item.name}"?`}
          description="It disappears from the public catalog and from your list. This cannot be undone."
          confirmLabel="Delete package"
          onConfirm={() => deleteMutation.mutate()}
        />
      </div>
    </li>
  );
};
