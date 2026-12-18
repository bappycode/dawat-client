import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

// The public look of the site: navbar on top, page content in the middle, footer at the bottom
export const SiteShell = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
};
