import "server-only";
import type { AdminUser } from "@/lib/admin-users";
import { ApiError } from "@/lib/api-client";
import { serverApiFetch } from "@/lib/server-api";

export type CustomerDetails = AdminUser & { phone: string | null };

// A manager's row plus their business profile
export type ManagerDetails = AdminUser & {
  phone: string | null;
  business: { description: string | null; phone: string | null; address: string | null; image: string | null };
};

// Returns null when there is nobody with this id
const getPerson = async <T>(path: string) => {
  try {
    return await serverApiFetch<T>(path);
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};

export const getCustomer = (id: string) => getPerson<CustomerDetails>(`/users/customers/${encodeURIComponent(id)}`);

export const getManager = (id: string) => getPerson<ManagerDetails>(`/users/managers/${encodeURIComponent(id)}`);
