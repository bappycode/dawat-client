import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { BookingList } from "@/components/bookings/booking-list";

export const metadata: Metadata = { title: "My bookings | Dawat Co" };

// The heading is a server component. The list is the client part that fetches and updates.
const CustomerBookingsPage = () => (
  <>
    <PageHeading title="Your" accent="bookings" description="Track every event you have booked, from request to completion." />
    <BookingList role="customer" />
  </>
);

export default CustomerBookingsPage;
