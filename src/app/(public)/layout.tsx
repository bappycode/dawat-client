import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/site-shell";

const PublicLayout = ({ children }: { children: ReactNode }) => {
  return <SiteShell>{children}</SiteShell>;
};

export default PublicLayout;
