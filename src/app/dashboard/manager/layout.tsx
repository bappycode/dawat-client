import type { ReactNode } from "react";
import { requireRole } from "@/lib/session";

// Only signed-in, active catering managers get past this point
const ManagerLayout = async ({ children }: { children: ReactNode }) => {
  await requireRole("manager");
  return children;
};

export default ManagerLayout;
