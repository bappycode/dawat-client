import { type BookingStatus, statusLabels } from "@/lib/bookings";
import { cn } from "@/lib/utils";

const styles: Record<BookingStatus, string> = {
  pending: "bg-saffron/30 text-copper-dark",
  confirmed: "bg-mint text-emerald-deep",
  preparation: "bg-mint text-emerald-deep",
  in_progress: "bg-emerald-light/20 text-emerald-deep",
  completed: "bg-emerald text-white",
  rejected: "bg-danger/10 text-danger",
  cancelled: "bg-sand text-ink-soft",
};

// A coloured pill with the booking's status. Customers and managers see the same one.
export const BookingStatusBadge = ({ status }: { status: BookingStatus }) => (
  <span className={cn("inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold", styles[status])}>
    {statusLabels[status]}
  </span>
);
