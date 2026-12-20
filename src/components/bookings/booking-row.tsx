import Link from "next/link";
import { PackageCover } from "@/components/packages/package-cover";
import { type BookingListItem, eventTypeLabel } from "@/lib/bookings";
import { formatEventDate, formatTaka } from "@/lib/format";
import { BookingStatusBadge } from "./booking-status-badge";

type BookingRowProps = { item: BookingListItem; href: string };

// One booking in a list. The whole card is a link to the details page.
export const BookingRow = ({ item, href }: BookingRowProps) => (
  <li>
    <Link
      href={href}
      className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4 outline-none transition-colors hover:bg-cream focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      <PackageCover src={item.packageImage ?? undefined} alt="" sizes="64px" className="size-16 shrink-0 rounded-xl" />

      <div className="min-w-0 flex-1 basis-48">
        <p className="truncate font-bold text-ink">{item.packageName}</p>
        {/* a customer sees the business, a manager sees the customer */}
        <p className="truncate text-sm text-ink-soft">{item.businessName ?? item.customerName}</p>
        <p className="truncate text-sm text-ink-soft">
          {formatEventDate(item.eventDate)} · {eventTypeLabel(item.eventType)} · {item.guestCount.toLocaleString("en-US")} guests
        </p>
      </div>

      <p className="text-sm font-bold text-ink">{formatTaka(item.totalAmount)}</p>

      <div className="flex flex-wrap items-center gap-2">
        <BookingStatusBadge status={item.status} />
        {item.awaitingPayment && (
          <span className="inline-flex rounded-full bg-saffron/30 px-3 py-1 text-xs font-semibold text-copper-dark">
            Awaiting payment
          </span>
        )}
      </div>
    </Link>
  </li>
);
