import type { BookingListItem } from "@/lib/bookings";

// The payment pill next to a booking's status: "Awaiting payment" after the event, "Paid" once it is paid.
// Nothing shows for a booking that is not at the payment stage yet.
export const PaymentBadge = ({ booking }: { booking: Pick<BookingListItem, "awaitingPayment" | "paymentStatus"> }) => {
  if (booking.awaitingPayment) {
    return <span className="inline-flex rounded-full bg-saffron/30 px-3 py-1 text-xs font-semibold text-copper-dark">Awaiting payment</span>;
  }
  if (booking.paymentStatus === "paid") {
    return <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-emerald-deep">Paid</span>;
  }
  return null;
};
