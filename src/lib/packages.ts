import { apiFetchWithMeta } from "@/lib/api-client";

// One card in the packages list (this is what GET /packages sends for each package)
export type PackageListItem = {
  id: string;
  name: string;
  shortDescription: string;
  coverImage: string | null; // a package can have no photo
  pricePerPerson: number;
  minGuests: number;
  category: { id: string; name: string; slug: string };
  business: { name: string };
};

export type ListMeta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// Asks the API for a page of packages. The API does the filtering and the cutting into pages.
export const getPackages = (query = "") =>
  apiFetchWithMeta<PackageListItem[], ListMeta>(`/packages${query}`);
