import type { ReactNode } from "react";
import { AnnouncementBar } from "./announcement-bar";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

// The public look of the site: a thin strip and the navbar on top, page content in the middle, footer at the bottom
export const SiteShell = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
};
