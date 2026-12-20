import { authFetch, authFetchWithMeta } from "@/lib/auth-fetch";
import type { MenuCategory } from "@/lib/packages";

export type PackageStatus = "published" | "unpublished" | "hidden_by_admin";

// One row of the manager's list, as the API sends it
export type ManagerPackageItem = {
  id: string;
  name: string;
  coverImage: string | null;
  pricePerPerson: number;
  minGuests: number;
  status: PackageStatus;
  category: { id: string; name: string } | null;
  updatedAt?: string;
};

export type ListMeta = { total: number; page: number; limit: number; totalPages: number };

// The tabs above the list. "all" is not a real status: it means "no filter".
export const statusTabs = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "unpublished", label: "Unpublished" },
  { value: "hidden_by_admin", label: "Hidden by admin" },
] as const;

export type StatusFilter = (typeof statusTabs)[number]["value"];

export const statusLabels: Record<PackageStatus, string> = {
  published: "Published",
  unpublished: "Unpublished",
  hidden_by_admin: "Hidden by admin",
};

export type MyPackagesQuery = { status: StatusFilter; q: string; page: number };

export const packagesPerPage = 10;

// The manager's own packages (the API only ever returns packages owned by the signed-in manager)
export const fetchMyPackages = ({ status, q, page }: MyPackagesQuery) => {
  const params = new URLSearchParams({ status, page: String(page), limit: String(packagesPerPage) });
  if (q) {
    params.set("q", q);
  }
  return authFetchWithMeta<ManagerPackageItem[], ListMeta>(`/packages/manage/list?${params}`);
};

export const changePackageStatus = (id: string, status: "published" | "unpublished") =>
  authFetch<ManagerPackageItem>(`/packages/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });

export const deletePackage = (id: string) => authFetch<void>(`/packages/${id}`, { method: "DELETE" });

// One package with everything, as GET /packages/manage/:id sends it (the edit form starts from this)
export type ManagerPackage = {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  categoryId: string;
  images: string[];
  pricePerPerson: number;
  minGuests: number;
  menuItems: { name: string; description?: string; category: MenuCategory; image?: string }[];
  additionalInfo?: string;
  status: PackageStatus;
};

// One package for the edit form. The API says 404 when it is not yours, was deleted or does not exist.
export const fetchMyPackage = (id: string) => authFetch<ManagerPackage>(`/packages/manage/${encodeURIComponent(id)}`);
