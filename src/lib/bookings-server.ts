import "server-only";
import { ApiError } from "@/lib/api-client";
import type { BookingDetails } from "@/lib/bookings";
import { serverApiFetch } from "@/lib/server-api";

// One booking for a details page (server components). Returns null when it is not found:
// a made-up id, someone else's booking, or a bad id all look the same, on purpose.
export const getMyBooking = async (id: string) => {
  try {
    return await serverApiFetch<BookingDetails>(`/bookings/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};
