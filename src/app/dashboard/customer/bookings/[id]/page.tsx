import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingStatusCard } from "@/components/bookings/booking-status-card";
import { BookingSummary } from "@/components/bookings/booking-summary";
import { BookingReview } from "@/components/reviews/booking-review";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { ReportIssueButton } from "@/components/bookings/report-issue-button";
import { PayButton } from "@/components/bookings/pay-button";
import { PaymentReturn } from "@/components/bookings/payment-return";
import { PageHeading } from "@/components/dashboard/page-heading";
import { getMyBooking } from "@/lib/bookings-server";

export const metadata: Metadata = { title: "Booking | Dawat Co" };

// One of the customer's bookings. Someone else's booking or a made-up id gives the 404 page.
const CustomerBookingPage = async ({ params, searchParams }: PageProps<"/dashboard/customer/bookings/[id]">) => {
  const booking = await getMyBooking((await params).id);
  // Stripe sends the customer back with ?payment=success&session_id=... or ?payment=cancelled
  const { payment, session_id: sessionId } = await searchParams;

  if (!booking) {
    notFound();
  }

  return (
    <>
      <Link href="/dashboard/customer/bookings" className="text-sm font-semibold text-emerald hover:underline">
        ← All bookings
      </Link>
      <PageHeading title="Your" accent="booking" description={booking.snapshot.name} />

      {payment === "success" && typeof sessionId === "string" && <PaymentReturn sessionId={sessionId} />}
      {payment === "cancelled" && (
        <p role="status" className="rounded-card bg-sand p-4 text-sm text-ink-soft">
          Payment cancelled. Nothing was charged. You can pay again any time.
        </p>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-8">
          <BookingSummary booking={booking} />
          <BookingReview booking={booking} viewer="customer" />
        </div>
        <BookingStatusCard booking={booking} viewer="customer">
          {booking.status === "pending" && <CancelBookingButton id={booking.id} />}
          {booking.awaitingPayment && (
            <PayButton bookingId={booking.id} amount={booking.totalAmount} paymentStatus={booking.paymentStatus} />
          )}
          {booking.issue?.status !== "open" && <ReportIssueButton id={booking.id} />}
        </BookingStatusCard>
      </div>
    </>
  );
};

export default CustomerBookingPage;
