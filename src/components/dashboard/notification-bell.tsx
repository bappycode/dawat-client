"use client";

import { useQuery } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import { DropdownMenu } from "radix-ui";
import { toast } from "sonner";
import { formatDateTime } from "@/lib/format";
import { fetchNotifications, markAllNotificationsRead, markNotificationRead, type NotificationItem } from "@/lib/notifications";
import { cn } from "@/lib/utils";

const itemClass = "cursor-pointer rounded-xl px-3 py-2 outline-none data-[highlighted]:bg-mint";

// The bell in the dashboard header. It asks the API again every 30 seconds, so new notices appear by themselves.
export const NotificationBell = () => {
  const router = useRouter();
  const { data, error, refetch } = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    refetchInterval: 30_000,
  });

  const items = data?.data ?? [];
  const unread = data?.meta?.unread ?? 0;

  // Marks as read, then reloads the list. The page is opened even if marking fails.
  const update = async (request: Promise<unknown>) => {
    try {
      await request;
      await refetch();
    } catch {
      toast.error("Could not update your notifications.");
    }
  };

  const open = (item: NotificationItem) => {
    if (!item.isRead) update(markNotificationRead(item.id));
    router.push(item.link);
    router.refresh(); // if we are already on that page, show the latest numbers and status
  };

  return (
    <DropdownMenu.Root onOpenChange={(isOpen) => isOpen && refetch()}>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={unread ? `Notifications, ${unread} unread` : "Notifications"}
          className="relative flex size-11 cursor-pointer items-center justify-center rounded-full text-ink outline-none hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <Bell className="size-5" aria-hidden />
          {unread > 0 && (
            <span className="absolute top-1 right-1 flex min-w-4.5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={10}
          collisionPadding={12}
          className="z-50 max-h-[70vh] w-80 max-w-[calc(100vw-24px)] overflow-y-auto rounded-card border border-line bg-white p-2 shadow-lg"
        >
          <DropdownMenu.Label className="px-3 py-2 text-sm font-bold text-ink">Notifications</DropdownMenu.Label>

          {items.length === 0 ? (
            <p className="px-3 pb-3 text-sm text-muted-foreground">
              {error ? "Could not load your notifications." : "Nothing yet."}
            </p>
          ) : (
            items.map((item) => (
              <DropdownMenu.Item key={item.id} className={cn(itemClass, !item.isRead && "bg-sand")} onSelect={() => open(item)}>
                <p className="text-sm font-bold text-ink">{item.title}</p>
                <p className="text-sm text-ink-soft">{item.message}</p>
                <p className="text-xs text-muted-foreground">{formatDateTime(item.createdAt)}</p>
              </DropdownMenu.Item>
            ))
          )}

          {unread > 0 && (
            <DropdownMenu.Item
              className={cn(itemClass, "mt-1 text-center text-sm font-semibold text-emerald")}
              onSelect={() => update(markAllNotificationsRead())}
            >
              Mark all as read
            </DropdownMenu.Item>
          )}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
