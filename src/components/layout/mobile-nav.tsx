"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { navLinks } from "@/lib/nav-links";

const itemClass = "flex min-h-11 cursor-pointer items-center rounded-xl px-3 text-sm font-semibold text-ink outline-none data-[highlighted]:bg-mint";

// The menu button on small screens, where the links do not fit in the navbar
export const MobileNav = ({ signedIn }: { signedIn: boolean }) => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger
      aria-label="Open menu"
      className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink outline-none hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40 lg:hidden"
    >
      <Menu className="size-6" />
    </DropdownMenu.Trigger>

    <DropdownMenu.Portal>
      <DropdownMenu.Content align="end" sideOffset={10} className="z-50 min-w-56 rounded-card border border-line bg-white p-2 shadow-lg">
        {navLinks.map((link) => (
          <DropdownMenu.Item key={link.href} asChild className={itemClass}>
            <Link href={link.href}>{link.label}</Link>
          </DropdownMenu.Item>
        ))}
        {/* The navbar has no room for Register on a phone, so it is here */}
        {!signedIn && (
          <DropdownMenu.Item asChild className={`${itemClass} sm:hidden`}>
            <Link href="/register">Register</Link>
          </DropdownMenu.Item>
        )}
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  </DropdownMenu.Root>
);
