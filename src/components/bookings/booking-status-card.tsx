import type { ReactNode } from "react";
import type { BookingDetails } from "@/lib/bookings";
import { BookingIssue } from "./booking-issue";
import { BookingStatusBadge } from "./booking-status-badge";
import { BookingTimeline } from "./booking-timeline";

type BookingStatusCardProps = {
  booking: BookingDetails;
  viewer: "customer" | "manager" | "admin";
  children?: ReactNode; // the buttons: Cancel for a customer, Accept / Reject / next step for a manager, Cancel for an admin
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
        <span className="font-semibold text-danger">{viewer === "manager" ? "Your reason:" : "The caterer said:"}</span>{" "}
        {booking.rejectionReason}
      </p>
    )}

    {booking.awaitingPayment && (
      <p role="status" className="rounded-card bg-saffron/30 p-4 text-sm text-copper-dark">
        <span className="font-semibold">Awaiting payment.</span>{" "}
        {viewer === "customer" ? "The event is done. Pay below to finish this booking." : "The event is done. The customer has not paid yet."}
      </p>
    )}

    {booking.paymentStatus === "paid" && (
      <p role="status" className="rounded-card bg-mint p-4 text-sm text-emerald-deep">
        <span className="font-semibold">Paid.</span> {viewer === "customer" ? "Thank you, this booking is paid in full." : "The customer has paid in full."}
      </p>
    )}

    {booking.issue && <BookingIssue issue={booking.issue} />}

    <BookingTimeline history={booking.statusHistory} />

    {children && <div className="flex flex-wrap gap-3 border-t border-line pt-5">{children}</div>}
  </aside>
);
