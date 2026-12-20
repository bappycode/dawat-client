import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingStatusCard } from "@/components/bookings/booking-status-card";
import { BookingSummary } from "@/components/bookings/booking-summary";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { PageHeading } from "@/components/dashboard/page-heading";
import { getMyBooking } from "@/lib/bookings-server";

export const metadata: Metadata = { title: "Booking | Dawat Co" };

// One of the customer's bookings. Someone else's booking or a made-up id gives the 404 page.
const CustomerBookingPage = async ({ params }: PageProps<"/dashboard/customer/bookings/[id]">) => {
  const booking = await getMyBooking((await params).id);

  if (!booking) {
    notFound();
  }

  return (
    <>
      <Link href="/dashboard/customer/bookings" className="text-sm font-semibold text-emerald hover:underline">
        ← All bookings
      </Link>
      <PageHeading title="Your" accent="booking" description={booking.snapshot.name} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <BookingSummary booking={booking} />
        <BookingStatusCard booking={booking} viewer="customer">
          {booking.status === "pending" && <CancelBookingButton id={booking.id} />}
        </BookingStatusCard>
      </div>
    </>
  );
};

export default CustomerBookingPage;
