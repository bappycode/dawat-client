import { authFetch, authFetchWithMeta } from "@/lib/auth-fetch";
import type { ListMeta } from "@/lib/manager-packages";

export type UserRole = "manager" | "customer";
export type UserStatus = "active" | "suspended";

// One person in the admin's list. A manager has a business and packages, a customer has bookings.
export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  businessName?: string;
  packageCount?: number;
  bookingCount?: number;
};

export const userStatusTabs = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "suspended", label: "Suspended" },
] as const;

export type UserStatusTab = (typeof userStatusTabs)[number]["value"];

type UsersQuery = { role: UserRole; status: UserStatusTab; search: string; page: number; limit?: number };

export const fetchUsers = ({ role, status, search, page, limit = 10 }: UsersQuery) => {
  const params = new URLSearchParams({ role, status, page: String(page), limit: String(limit) });
  if (search) {
    params.set("search", search);
  }
  return authFetchWithMeta<AdminUser[], ListMeta>(`/users?${params}`);
};

export const changeUserStatus = (id: string, status: UserStatus) =>
  authFetch<AdminUser>(`/users/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });

// Promotes a customer from the list to a catering manager or an admin
export const changeUserRole = (id: string, role: "manager" | "admin") =>
  authFetch<AdminUser>(`/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role }) });

// Turns the customer who has this email into a catering manager
export const addManager = (email: string) => authFetch<AdminUser>("/users/managers", { method: "POST", body: JSON.stringify({ email }) });
