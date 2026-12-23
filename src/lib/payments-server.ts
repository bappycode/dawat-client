import "server-only";
import { ApiError } from "@/lib/api-client";
import type { PaymentDetails } from "@/lib/payments";
import { serverApiFetch } from "@/lib/server-api";

// One transaction for a details page (admin or manager). Returns null when it is not found.
export const getTransaction = async (id: string) => {
  try {
    return await serverApiFetch<PaymentDetails>(`/payments/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};
