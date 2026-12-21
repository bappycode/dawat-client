import "server-only";
import type { Overview, RecentBookings } from "@/lib/analytics";
import { serverApiFetch } from "@/lib/server-api";

// The numbers and the five newest bookings of the signed-in person, fetched together
export const getDashboardData = () =>
  Promise.all([serverApiFetch<Overview>("/analytics/overview"), serverApiFetch<RecentBookings>("/bookings?limit=5")]);
