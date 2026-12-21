import type { ReactNode } from "react";
import { Logo } from "@/components/layout/logo";
import { UserAvatar } from "@/components/layout/user-avatar";
import type { DashboardNavItem } from "@/lib/dashboard-nav";
import { DashboardHeader } from "./dashboard-header";
import { DashboardNav } from "./dashboard-nav";

type DashboardShellProps = {
  nav: DashboardNavItem[];
  roleLabel: string; // for example "Catering manager"
  user: { name: string; email: string; image?: string | null };
  dashboardHref: string; // this dashboard's home
  profileHref?: string; // the admin has no profile page
  notifications?: boolean; // show the bell
  children: ReactNode;
};

// The frame of every dashboard: sidebar (logo, menu, profile card), header bar and the page itself.
// It is a server component. Only the menu inside it is a client component.
export const DashboardShell = ({ nav, roleLabel, user, dashboardHref, profileHref, notifications, children }: DashboardShellProps) => (
  <div className="flex min-h-dvh flex-col lg:flex-row">
    {/* Desktop sidebar. On phones the menu moves into the header instead. */}
    <aside
      aria-label="Dashboard sidebar"
      className="hidden w-65 shrink-0 flex-col gap-7 border-r border-line bg-white px-4 py-7 lg:sticky lg:top-0 lg:flex lg:h-dvh"
    >
      <div className="px-2">
        <Logo />
      </div>
      <DashboardNav items={nav} className="flex flex-col gap-1" />

      <div className="mt-auto flex items-center gap-3 rounded-card bg-sand p-3.5">
        <UserAvatar
          name={user.name}
          image={user.image}
          className="size-10 bg-linear-135/srgb from-saffron to-saffron-deep text-on-saffron"
        />
        <div className="min-w-0 text-sm">
          <p className="truncate font-semibold text-ink">{user.name}</p>
          <p className="truncate text-[13px] text-ink-soft">{roleLabel}</p>
        </div>
      </div>
    </aside>

    <div className="flex min-w-0 flex-1 flex-col">
      <DashboardHeader
        user={user}
        dashboardHref={dashboardHref}
        profileHref={profileHref}
        nav={nav}
        notifications={notifications}
      />
      <main className="flex flex-1 flex-col gap-7 px-4 py-8 sm:px-6 lg:px-9">{children}</main>
    </div>
  </div>
);
