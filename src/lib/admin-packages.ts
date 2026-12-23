import { authFetch, authFetchWithMeta } from "@/lib/auth-fetch";
import type { ListMeta, ManagerPackageItem, MyPackagesQuery } from "@/lib/manager-packages";

// The same row a manager gets, plus whose package it is
export type AdminPackageItem = ManagerPackageItem & { businessName: string; managerName: string };

// The same address as the manager's list: the API sends an admin every manager's packages
// "manager" narrows the list to one manager's packages
export const fetchAllPackages = ({ status, q, page, manager }: MyPackagesQuery & { manager?: string }) => {
  const params = new URLSearchParams({ status, page: String(page), limit: "10" });
  if (q) {
    params.set("q", q);
  }
  if (manager) {
    params.set("manager", manager);
  }
  return authFetchWithMeta<AdminPackageItem[], ListMeta>(`/packages/manage/list?${params}`);
};

// Restoring never publishes: the package goes back to "unpublished"
export const setPackageHidden = (id: string, hidden: boolean) =>
  authFetch<AdminPackageItem>(`/packages/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status: hidden ? "hidden_by_admin" : "unpublished" }),
  });
