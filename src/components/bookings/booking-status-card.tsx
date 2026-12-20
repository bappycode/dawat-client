import type { ReactNode } from "react";
import type { BookingDetails } from "@/lib/bookings";
import { BookingStatusBadge } from "./booking-status-badge";
import { BookingTimeline } from "./booking-timeline";

type BookingStatusCardProps = {
  booking: BookingDetails;
  viewer: "customer" | "manager";
  children?: ReactNode; // the buttons: Cancel for a customer, Accept / Reject / next step for a manager
};

// The right-hand card of a booking page: the status, why it was rejected, the timeline and the actions
export const BookingStatusCard = ({ booking, viewer, children }: BookingStatusCardProps) => (
  <aside className="space-y-5 rounded-panel border border-line bg-white p-6 lg:sticky lg:top-28">
    <div className="flex items-center justify-between gap-3">
      <h2 className="heading-sans text-lg">Status</h2>
      <BookingStatusBadge status={booking.status} />
    </div>

    {booking.status === "rejected" && booking.rejectionReason && (
      <p role="status" className="rounded-card bg-danger/10 p-4 text-sm text-ink">
        <span className="font-semibold text-danger">{viewer === "customer" ? "The caterer said:" : "Your reason:"}</span>{" "}
        {booking.rejectionReason}
      </p>
    )}

    {booking.awaitingPayment && (
      <p role="status" className="rounded-card bg-saffron/30 p-4 text-sm text-copper-dark">
        <span className="font-semibold">Awaiting payment.</span>{" "}
        {viewer === "customer" ? "The event is done. You will be able to pay here soon." : "The event is done. The customer has not paid yet."}
      </p>
    )}

    <BookingTimeline history={booking.statusHistory} />

    {children && <div className="flex flex-wrap gap-3 border-t border-line pt-5">{children}</div>}
  </aside>
);
