"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5 text-ink">
    <span className="flex size-[42px] items-center justify-center rounded-[14px] bg-linear-135/srgb from-emerald to-emerald-light">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFC24A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6" />
      </svg>
    </span>
    <span className="flex items-baseline gap-1">
      <span className="font-serif text-[32px] leading-none italic">Dawat</span>
      <span className="text-lg font-extrabold tracking-tight">Co</span>
    </span>
  </Link>
);

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-5 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white bg-white/80 py-2.5 pr-2.5 pl-5 shadow-[0_10px_30px_rgb(11_93_71/0.10)] backdrop-blur-md">
        <Logo />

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

        <div className="flex gap-2.5">
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
