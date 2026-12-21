import type { ReactNode } from "react";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { SiteShell } from "@/components/layout/site-shell";

const PublicLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <SiteShell>{children}</SiteShell>
      <AssistantWidget />
    </>
  );
};

export default PublicLayout;
