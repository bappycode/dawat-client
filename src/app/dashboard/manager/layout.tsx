import type { ReactNode } from "react";
import { QueryProvider } from "@/components/providers/query-provider";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { managerNav } from "@/lib/dashboard-nav";
import { requireRole } from "@/lib/session";

// Only signed-in, active catering managers get past this point.
// Every manager page then appears inside the dashboard frame (sidebar and header).
const ManagerLayout = async ({ children }: { children: ReactNode }) => {
  const { user } = await requireRole("manager");

  return (
    <DashboardShell
      nav={managerNav}
      roleLabel="Catering manager"
      user={{ name: user.name, email: user.email, image: user.image }}
      dashboardHref="/dashboard/manager"
      profileHref="/dashboard/manager/profile"
      notifications
    >
      <QueryProvider>{children}</QueryProvider>
    </DashboardShell>
  );
};

export default ManagerLayout;
