import { ListCard } from "@/components/dashboard/list-card";
import { PackageCover } from "@/components/packages/package-cover";
import { type BookingListItem, eventTypeLabel } from "@/lib/bookings";
import { formatEventDate, formatTaka, partiesLine } from "@/lib/format";
import { BookingStatusBadge } from "./booking-status-badge";
import { PaymentBadge } from "./payment-badge";

type BookingRowProps = { item: BookingListItem; href?: string };

// One booking in a list. The whole card is a link to the details page, when there is one.
export const BookingRow = ({ item, href }: BookingRowProps) => (
  <ListCard href={href}>
    <PackageCover src={item.packageImage ?? undefined} alt="" sizes="64px" className="size-16 shrink-0 rounded-xl" />

    <div className="min-w-0 flex-1 basis-48">
      <p className="truncate font-bold text-ink">{item.packageName}</p>
      <p className="truncate text-sm text-ink-soft">{partiesLine(item)}</p>
      <p className="truncate text-sm text-ink-soft">
        {formatEventDate(item.eventDate)} · {eventTypeLabel(item.eventType)} · {item.guestCount.toLocaleString("en-US")} guests
      </p>
    </div>

    <p className="text-sm font-bold text-ink">{formatTaka(item.totalAmount)}</p>

    <div className="flex flex-wrap items-center gap-2">
      <BookingStatusBadge status={item.status} />
      <PaymentBadge booking={item} />
      {item.issueStatus === "open" && <span className="rounded-full bg-danger/10 px-3 py-1 text-xs font-semibold text-danger">Issue reported</span>}
    </div>
  </ListCard>
);
