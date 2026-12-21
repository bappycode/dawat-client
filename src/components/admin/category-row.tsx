"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { PackageCover } from "@/components/packages/package-cover";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { type AdminCategory, deleteCategory } from "@/lib/admin-categories";
import { cn } from "@/lib/utils";
import { CategoryDialog } from "./category-dialog";

export const CategoryRow = ({ category }: { category: AdminCategory }) => {
  const queryClient = useQueryClient();

  // The API refuses (409) while packages use the category, and its message says so
  const remove = useMutation({
    mutationFn: () => deleteCategory(category.id),
    onSuccess: () => {
      toast.success("Category deleted");
      return queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
    },
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
  });

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4">
      <PackageCover src={category.image || undefined} alt="" sizes="64px" className="size-16 shrink-0 rounded-xl" />

      <div className="min-w-0 flex-1 basis-48">
        <p className="truncate font-bold text-ink">{category.name}</p>
        <p className="truncate text-sm text-ink-soft">
          {category.packageCount} {category.packageCount === 1 ? "package" : "packages"}
        </p>
      </div>

      <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", category.isActive ? "bg-mint text-emerald" : "bg-sand text-ink-soft")}>
        {category.isActive ? "Active" : "Inactive"}
      </span>

      <div className="flex flex-wrap items-center gap-2">
        <CategoryDialog
          category={category}
          trigger={
            <Button variant="outline" size="sm" className="max-md:h-11">
              Edit
            </Button>
          }
        />
        <ConfirmDialog
          trigger={
            <Button variant="ghost" size="sm" className="text-danger hover:text-danger max-md:h-11" disabled={remove.isPending}>
              Delete
            </Button>
          }
          title={`Delete "${category.name}"?`}
          description="This cannot be undone. A category that packages still use cannot be deleted."
          confirmLabel="Delete category"
          onConfirm={() => remove.mutate()}
        />
      </div>
    </li>
  );
};
