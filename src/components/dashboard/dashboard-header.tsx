import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { UserMenu } from "@/components/layout/user-menu";
import { QueryProvider } from "@/components/providers/query-provider";
import { Button } from "@/components/ui/button";
import type { DashboardNavItem } from "@/lib/dashboard-nav";
import { DashboardNav } from "./dashboard-nav";
import { NotificationBell } from "./notification-bell";

type DashboardHeaderProps = {
  user: { name: string; email: string; image?: string | null };
  dashboardHref: string;
  profileHref?: string;
  nav: DashboardNavItem[];
  notifications?: boolean; // customers and managers get the bell
};

// The bar on top of every dashboard page.
// Desktop: a greeting on the left (the menu is in the sidebar). Phone: the logo, and the menu as a row under it.
export const DashboardHeader = ({ user, dashboardHref, profileHref, nav, notifications }: DashboardHeaderProps) => {
  const firstName = user.name.trim().split(" ")[0];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-9 lg:py-4">
        <div className="lg:hidden">
          <Logo />
        </div>
        <p className="hidden text-sm text-muted-foreground lg:block">
          Welcome back, <span className="font-semibold text-ink">{firstName}</span>
        </p>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/">Back to website</Link>
          </Button>
          {notifications && (
            <QueryProvider>
              <NotificationBell />
            </QueryProvider>
          )}
          <UserMenu
            name={user.name}
            email={user.email}
            image={user.image}
            dashboardHref={dashboardHref}
            profileHref={profileHref}
          />
        </div>
      </div>

      {/* A row you can swipe sideways. The scrollbar is hidden, the cut-off last link shows there is more. */}
      <DashboardNav
        items={nav}
        className="flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:px-6 lg:hidden [&::-webkit-scrollbar]:hidden"
      />
    </header>
  );
};
