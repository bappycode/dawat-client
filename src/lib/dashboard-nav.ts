// The sidebar links of each dashboard. A server layout passes the list to the shell.
// `icon` is a name (not the icon itself) because only plain data can go from a server component
// to a client component. The client part (dashboard-nav.tsx) turns the name into the icon.
export type DashboardIcon = "overview" | "packages" | "bookings" | "events" | "payments" | "profile" | "users" | "categories";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: DashboardIcon;
  exact?: boolean; // true: highlighted only on this exact page (the overview is the parent of the others)
};

// Only links to pages that exist. Each later spec adds its own (bookings, events, payments ...).
export const managerNav: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard/manager", icon: "overview", exact: true },
  { label: "Packages", href: "/dashboard/manager/packages", icon: "packages" },
  { label: "Bookings", href: "/dashboard/manager/bookings", icon: "bookings" },
  { label: "Events", href: "/dashboard/manager/events", icon: "events" },
  { label: "Payments", href: "/dashboard/manager/payments", icon: "payments" },
  { label: "Profile", href: "/dashboard/manager/profile", icon: "profile" },
];

// The admin has no profile page
export const adminNav: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard/admin", icon: "overview", exact: true },
  { label: "Managers", href: "/dashboard/admin/managers", icon: "users" },
  { label: "Customers", href: "/dashboard/admin/customers", icon: "profile" },
  { label: "Packages", href: "/dashboard/admin/packages", icon: "packages" },
  { label: "Categories", href: "/dashboard/admin/categories", icon: "categories" },
  { label: "Bookings", href: "/dashboard/admin/bookings", icon: "bookings" },
  { label: "Transactions", href: "/dashboard/admin/transactions", icon: "payments" },
];

// "Packages" opens the public catalog: a customer browses the same packages as a visitor, so there is no second page to keep
export const customerNav: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard/customer", icon: "overview", exact: true },
  { label: "Packages", href: "/packages", icon: "packages" },
  { label: "Bookings", href: "/dashboard/customer/bookings", icon: "bookings" },
  { label: "Payments", href: "/dashboard/customer/payments", icon: "payments" },
  { label: "Profile", href: "/dashboard/customer/profile", icon: "profile" },
];
