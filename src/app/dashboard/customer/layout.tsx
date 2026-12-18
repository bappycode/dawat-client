import type { ReactNode } from "react";
import { requireRole } from "@/lib/session";

// Only signed-in, active customers get past this point
const CustomerLayout = async ({ children }: { children: ReactNode }) => {
  await requireRole("customer");
  return children;
};

export default CustomerLayout;
