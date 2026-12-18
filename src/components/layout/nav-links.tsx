"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

// The only client part of the navbar: it needs the current URL to highlight the active link
export const NavLinks = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-8 md:flex">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isActive(pathname, link.href) ? "page" : undefined}
          className={cn(
            "text-[15px] font-semibold text-ink transition-colors hover:text-emerald",
            isActive(pathname, link.href) && "text-emerald",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};
