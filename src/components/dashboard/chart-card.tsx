import type { ReactNode } from "react";

// The white box around a chart, with its title
export const ChartCard = ({ title, description, children }: { title: string; description: string; children: ReactNode }) => (
  <section className="rounded-panel border border-line bg-white p-6">
    <h2 className="heading-sans text-xl">{title}</h2>
    <p className="mb-5 text-sm text-muted-foreground">{description}</p>
    {children}
  </section>
);
