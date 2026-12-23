import "server-only";
import { ApiError } from "@/lib/api-client";
import type { ManagerPackage } from "@/lib/manager-packages";
import { serverApiFetch } from "@/lib/server-api";

// The edit form's fields, plus what only the admin's details page shows
export type AdminPackageDetails = ManagerPackage & {
  managerId: string | null;
  businessName: string | null;
  categoryName: string | null;
};

// Returns null when the package does not exist or was deleted
export const getAdminPackage = async (id: string) => {
  try {
    return await serverApiFetch<AdminPackageDetails>(`/packages/manage/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};
