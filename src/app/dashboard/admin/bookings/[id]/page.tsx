import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCancelBooking } from "@/components/admin/admin-cancel-booking";
import { ResolveIssue } from "@/components/admin/resolve-issue";
import { BookingStatusCard } from "@/components/bookings/booking-status-card";
import { BookingSummary } from "@/components/bookings/booking-summary";
import { PageHeading } from "@/components/dashboard/page-heading";
import { BookingReview } from "@/components/reviews/booking-review";
import { adminCancellableStatuses } from "@/lib/bookings";
import { getMyBooking } from "@/lib/bookings-server";

export const metadata: Metadata = { title: "Booking | Dawat Co" };

// Any booking on the platform, with both the customer and the caterer. A made-up id gives the 404 page.
const AdminBookingPage = async ({ params }: PageProps<"/dashboard/admin/bookings/[id]">) => {
  const booking = await getMyBooking((await params).id);

  if (!booking) {
    notFound();
  }

  return (
    <>
      <Link href="/dashboard/admin/bookings" className="text-sm font-semibold text-emerald hover:underline">
        ← All bookings
      </Link>
      <PageHeading title="Booking" accent="details" description={booking.snapshot.name} />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-8">
          <BookingSummary booking={booking} />
          <BookingReview booking={booking} viewer="admin" />
        </div>
        <BookingStatusCard booking={booking} viewer="admin">
          {booking.issue?.status === "open" && <ResolveIssue id={booking.id} />}
          {adminCancellableStatuses.includes(booking.status) && <AdminCancelBooking id={booking.id} />}
        </BookingStatusCard>
      </div>
    </>
  );
};

export default AdminBookingPage;
