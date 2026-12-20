import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingStatusCard } from "@/components/bookings/booking-status-card";
import { BookingSummary } from "@/components/bookings/booking-summary";
import { BookingReview } from "@/components/reviews/booking-review";
import { ManagerBookingActions } from "@/components/bookings/manager-booking-actions";
import { PageHeading } from "@/components/dashboard/page-heading";
import { nextSteps } from "@/lib/bookings";
import { getMyBooking } from "@/lib/bookings-server";

export const metadata: Metadata = { title: "Booking | Dawat Co" };

// One booking made on this manager's packages. Someone else's booking or a made-up id gives the 404 page.
const ManagerBookingPage = async ({ params }: PageProps<"/dashboard/manager/bookings/[id]">) => {
  const booking = await getMyBooking((await params).id);

  if (!booking) {
    notFound();
  }

  // Buttons only exist while the manager still has something to do
  const hasActions = booking.status === "pending" || !!nextSteps[booking.status];

  return (
    <>
      <Link href="/dashboard/manager/bookings" className="text-sm font-semibold text-emerald hover:underline">
        ← All bookings
      </Link>
      <PageHeading title="Customer" accent="booking" description={booking.snapshot.name} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-8">
          <BookingSummary booking={booking} />
          <BookingReview booking={booking} viewer="manager" />
        </div>
        <BookingStatusCard booking={booking} viewer="manager">
          {hasActions && <ManagerBookingActions id={booking.id} status={booking.status} />}
        </BookingStatusCard>
      </div>
    </>
  );
};

export default ManagerBookingPage;
