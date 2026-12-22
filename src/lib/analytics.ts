import type { BookingListItem, BookingStatus } from "@/lib/bookings";

// What GET /analytics/overview sends. Some parts only come for managers and admins.
export type Overview = {
  bookings: { total: number; byStatus: Partial<Record<BookingStatus, number>> };
  awaitingPayment: number;
  money: { total: number; count: number; months: { month: string; total: number }[] }; // paid transactions only
  packages?: { total: number; published: number };
  popularPackages?: { name: string; count: number }[];
  people?: { customers: number; managers: number };
  bookingsPerManager?: { name: string; count: number }[];
};

export type RecentBookings = BookingListItem[];

// "2026-07" -> "Jul"
export const monthName = (month: string) => new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" });
