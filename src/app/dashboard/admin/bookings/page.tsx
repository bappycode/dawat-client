import type { Metadata } from "next";
import { BookingList } from "@/components/bookings/booking-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Bookings | Dawat Co" };

const AdminBookingsPage = () => (
  <>
    <PageHeading title="All" accent="bookings" description="Every booking on the platform, newest first." />
    <BookingList role="admin" />
  </>
);

export default AdminBookingsPage;
