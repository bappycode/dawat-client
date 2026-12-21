import Link from "next/link";
import { BookingRow } from "@/components/bookings/booking-row";
import { Button } from "@/components/ui/button";
import type { RecentBookings as Items } from "@/lib/analytics";

type RecentBookingsProps = {
  items: Items;
  listHref: string;
  withDetails?: boolean; // the admin has no page for one booking
};

export const RecentBookings = ({ items, listHref, withDetails = true }: RecentBookingsProps) => (
  <section className="space-y-3">
    <div className="flex items-center justify-between gap-3">
      <h2 className="heading-sans text-xl">Recent bookings</h2>
      <Button asChild variant="outline" size="sm">
        <Link href={listHref}>View all</Link>
      </Button>
    </div>

    {items.length === 0 ? (
      <p className="rounded-card border border-line bg-white p-6 text-center text-muted-foreground">No bookings yet.</p>
    ) : (
      <ul className="space-y-3">
        {items.map((item) => (
          <BookingRow key={item.id} item={item} href={withDetails ? `${listHref}/${item.id}` : undefined} />
        ))}
      </ul>
    )}
  </section>
);
