export type Role = "customer" | "manager" | "admin";

const dashboardPaths: Record<Role, string> = {
  customer: "/dashboard/customer",
  manager: "/dashboard/manager",
  admin: "/dashboard/admin",
};

// Where each kind of user lands after signing in
export const dashboardPathFor = (role?: Role | null) => dashboardPaths[role ?? "customer"];
