import "server-only";
import type { AdminUser } from "@/lib/admin-users";
import { ApiError } from "@/lib/api-client";
import { serverApiFetch } from "@/lib/server-api";

// A manager's row plus their business profile
export type ManagerDetails = AdminUser & {
  phone: string | null;
  business: { description: string | null; phone: string | null; address: string | null; image: string | null };
};

// One manager for the admin's details page. Returns null when there is no manager with this id.
export const getManager = async (id: string) => {
  try {
    return await serverApiFetch<ManagerDetails>(`/users/managers/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};
