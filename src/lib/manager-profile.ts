import { ApiError } from "@/lib/api-client";
import { serverApiFetch } from "@/lib/server-api";

// The manager's business card, as the API sends it
export type ManagerProfile = {
  id: string;
  businessName: string;
  description?: string;
  phone?: string;
  address?: string;
  image?: string;
};

// Server only. Returns null when the manager has not set up the business profile yet.
export const getMyBusinessProfile = async () => {
  try {
    return await serverApiFetch<ManagerProfile>("/manager-profile");
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return null;
    }
    throw error;
  }
};
