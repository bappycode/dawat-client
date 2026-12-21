"use client";

import { CalendarCheck, CalendarDays, CreditCard, LayoutDashboard, type LucideIcon, Package, Tags, UserRound, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { DashboardIcon, DashboardNavItem } from "@/lib/dashboard-nav";
import { cn } from "@/lib/utils";

const icons: Record<DashboardIcon, LucideIcon> = {
  overview: LayoutDashboard,
  packages: Package,
  bookings: CalendarCheck,
  events: CalendarDays,
  payments: CreditCard,
  profile: UserRound,
  users: Users,
  categories: Tags,
};

const isActive = (pathname: string, item: DashboardNavItem) =>
  item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);

type DashboardNavProps = {
  items: DashboardNavItem[];
  className?: string; // the layout of the list: a column in the sidebar, a scrolling row on phones
};

// The only client part of the dashboard menu: it needs the current URL to highlight the active page
export const DashboardNav = ({ items, className }: DashboardNavProps) => {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // On phones the menu is a sideways scrolling row: bring the current page into view
  useEffect(() => {
    navRef.current?.querySelector("[aria-current=page]")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  return (
    <nav ref={navRef} aria-label="Dashboard" className={className}>
      {items.map((item) => {
        const Icon = icons[item.icon];
        const active = isActive(pathname, item);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-11 shrink-0 items-center gap-3 rounded-full px-4 text-[14.5px] font-medium whitespace-nowrap text-ink outline-none transition-colors hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40",
              active && "btn-brand font-semibold text-white hover:bg-transparent",
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};
