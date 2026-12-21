import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { QueryProvider } from "@/components/providers/query-provider";
import { adminNav } from "@/lib/dashboard-nav";
import { requireRole } from "@/lib/session";

// Only signed-in, active admins get past this point.
// Every admin page then appears inside the dashboard frame (sidebar and header).
const AdminLayout = async ({ children }: { children: ReactNode }) => {
  const { user } = await requireRole("admin");

  return (
    <DashboardShell
      nav={adminNav}
      roleLabel="Admin"
      user={{ name: user.name, email: user.email, image: user.image }}
      dashboardHref="/dashboard/admin"
    >
      <QueryProvider>{children}</QueryProvider>
    </DashboardShell>
  );
};

export default AdminLayout;
