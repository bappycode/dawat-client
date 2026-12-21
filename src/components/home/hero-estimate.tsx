"use client";

import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";
import type { PackageListItem } from "@/lib/packages";

const step = 10;

// A quick look at the price of one package. The real total is worked out by the server when booking.
export const HeroEstimate = ({ item }: { item: PackageListItem }) => {
  const [guests, setGuests] = useState(item.minGuests);

  return (
    <div className="space-y-3 rounded-card border border-line bg-white p-5 shadow-lg shadow-sand-line/40">
      <div>
        <p className="heading-sans text-lg">{item.name}</p>
        <p className="text-sm text-muted-foreground">
          {formatTaka(item.pricePerPerson)} per person · minimum {item.minGuests} guests
        </p>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-mint px-4 py-2">
        <span className="text-sm font-semibold text-ink">Guests</span>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Fewer guests"
            disabled={guests <= item.minGuests}
            onClick={() => setGuests(Math.max(item.minGuests, guests - step))}
          >
            <Minus />
          </Button>
          <b className="min-w-12 text-center text-lg text-ink">{guests}</b>
          <Button type="button" variant="outline" size="icon" aria-label="More guests" onClick={() => setGuests(guests + step)}>
            <Plus />
          </Button>
        </div>
      </div>
      <div className="flex items-end justify-between gap-3">
        <span className="text-sm text-muted-foreground">Estimated total</span>
        <span className="heading-sans text-3xl" aria-live="polite">
          {formatTaka(item.pricePerPerson * guests)}
        </span>
      </div>
      <Button asChild variant="action" className="w-full">
        <Link href={`/packages/${item.id}`}>View this package</Link>
      </Button>
    </div>
  );
};
