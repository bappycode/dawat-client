"use client";

import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { UserAvatar } from "@/components/layout/user-avatar";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { type AdminUser, changeUserStatus, type UserStatus } from "@/lib/admin-users";
import { cn } from "@/lib/utils";
import { PromoteButtons } from "./promote-buttons";

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

// One person: photo, name, what they have on the platform, status and the suspend or activate button
export const UserRow = ({ user }: { user: AdminUser }) => {
  const queryClient = useQueryClient();
  const isSuspended = user.status === "suspended";

  const mutation = useMutation({
    mutationFn: (status: UserStatus) => changeUserStatus(user.id, status),
    onSuccess: (_row, status) => {
      toast.success(status === "suspended" ? "Account suspended" : "Account activated");
      return queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
  });

  const suspendText =
    user.role === "manager"
      ? "They cannot use their account, and their published packages are hidden from the website."
      : "They cannot use their account until you activate it again.";

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4">
      <UserAvatar name={user.name} image={user.image} className="size-12 shrink-0 bg-mint text-ink" />

      <div className="min-w-0 flex-1 basis-48">
        <p className="truncate font-bold text-ink">{user.name}</p>
        <p className="truncate text-sm text-ink-soft">{user.email}</p>
        <p className="truncate text-sm text-ink-soft">
          {user.role === "manager"
            ? `${user.businessName ?? "No business name"} · ${plural(user.packageCount ?? 0, "package")}`
            : plural(user.bookingCount ?? 0, "booking")}
        </p>
      </div>

      <span
        className={cn(
          "rounded-full px-3 py-1 text-xs font-semibold",
          isSuspended ? "bg-danger/10 text-danger" : "bg-mint text-emerald",
        )}
      >
        {isSuspended ? "Suspended" : "Active"}
      </span>

      {user.role === "customer" && <PromoteButtons user={user} />}
      {user.role === "manager" && (
        <Button asChild variant="outline" size="sm" className="max-md:h-11">
          <Link href={`/dashboard/admin/managers/${user.id}`}>View details</Link>
        </Button>
      )}
      <ConfirmDialog
        trigger={
          <Button variant="outline" size="sm" className={cn("max-md:h-11", !isSuspended && "text-danger hover:text-danger")} disabled={mutation.isPending}>
            {mutation.isPending ? "Saving..." : isSuspended ? "Activate" : "Suspend"}
          </Button>
        }
        title={isSuspended ? `Activate ${user.name}?` : `Suspend ${user.name}?`}
        description={
          isSuspended ? "They can use their account again. Hidden packages stay hidden until you restore them." : suspendText
        }
        confirmLabel={isSuspended ? "Activate account" : "Suspend account"}
        confirmVariant={isSuspended ? "default" : "destructive"}
        onConfirm={() => mutation.mutate(isSuspended ? "active" : "suspended")}
      />
    </li>
  );
};
