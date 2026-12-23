import type { ReactNode } from "react";

// A white card with a title, used on the details pages
export const DetailSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-panel border border-line bg-white p-6">
    <h2 className="heading-sans mb-4 text-lg">{title}</h2>
    {children}
  </section>
);

// One "label ........ value" line. Put these inside a <dl>.
export const DetailRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2 first:pt-0 last:pb-0">
    <dt className="text-ink-soft">{label}</dt>
    <dd className="min-w-0 text-right font-medium break-all text-ink">{children}</dd>
  </div>
);
