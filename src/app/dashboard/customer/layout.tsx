import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { QueryProvider } from "@/components/providers/query-provider";
import { customerNav } from "@/lib/dashboard-nav";
import { requireRole } from "@/lib/session";

// Only signed-in, active customers get past this point.
// Every customer page then appears inside the dashboard frame (sidebar and header).
const CustomerLayout = async ({ children }: { children: ReactNode }) => {
  const { user } = await requireRole("customer");

  return (
    <DashboardShell
      nav={customerNav}
      roleLabel="Customer"
      user={{ name: user.name, email: user.email, image: user.image }}
      dashboardHref="/dashboard/customer"
      profileHref="/dashboard/customer/profile"
      notifications
    >
      <QueryProvider>{children}</QueryProvider>
    </DashboardShell>
  );
};

export default CustomerLayout;
