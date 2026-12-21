import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const card = "flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4";

// One row of a list. With an address the whole card is a link, without one it is just a card.
export const ListCard = ({ href, children }: { href?: string; children: ReactNode }) => (
  <li>
    {href ? (
      <Link href={href} className={cn(card, "outline-none transition-colors hover:bg-cream focus-visible:ring-3 focus-visible:ring-ring/40")}>
        {children}
      </Link>
    ) : (
      <div className={card}>{children}</div>
    )}
  </li>
);
