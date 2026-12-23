import { authFetch, authFetchWithMeta } from "@/lib/auth-fetch";

export type NotificationItem = {
  id: string;
  type: "booking_request" | "booking_status" | "booking_issue" | "payment";
  title: string;
  message: string;
  link: string; // the page on this site that it is about
  isRead: boolean;
  createdAt: string;
};

// The ten newest, and how many are unread. Client components only (it needs the sign-in token).
export const fetchNotifications = () => authFetchWithMeta<NotificationItem[], { unread: number }>("/notifications");

export const markNotificationRead = (id: string) => authFetch(`/notifications/${id}/read`, { method: "PATCH" });

export const markAllNotificationsRead = () => authFetch("/notifications/read-all", { method: "PATCH" });
