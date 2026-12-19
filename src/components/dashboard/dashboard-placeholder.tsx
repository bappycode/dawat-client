import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/site-shell";

type DashboardPlaceholderProps = {
  title: string;
  message: string;
  children?: ReactNode; // optional extra content under the message
};

// Temporary page for each dashboard until its real content is built in a later spec
export const DashboardPlaceholder = ({ title, message, children }: DashboardPlaceholderProps) => (
  <SiteShell>
    <section className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <h1 className="heading-sans text-4xl">{title}</h1>
      <p className="text-muted-foreground">{message}</p>
      {children}
    </section>
  </SiteShell>
);
