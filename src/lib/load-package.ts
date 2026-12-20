import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api-client";
import { getPackage } from "@/lib/packages";

// Loads a public package for a server page. If the API says "not found" (made-up id, unpublished or
// deleted package) we show our own 404 page. Any other problem (API down) goes to error.tsx.
export const loadPackageOr404 = async (id: string) => {
  try {
    return await getPackage(id);
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) notFound();
    throw error;
  }
};
