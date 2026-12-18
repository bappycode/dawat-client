import type { ReactNode } from "react";
import { requireRole } from "@/lib/session";

// Only signed-in, active admins get past this point
const AdminLayout = async ({ children }: { children: ReactNode }) => {
  await requireRole("admin");
  return children;
};

export default AdminLayout;
