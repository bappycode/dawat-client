import type { ReactNode } from "react";

// The responsive grid: 1 column on phones, 2 on tablets, 3 on desktops.
// The page and its loading skeleton both use it, so they always line up.
export const PackageGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
);
