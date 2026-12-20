import type { Metadata } from "next";
import { BookingList } from "@/components/bookings/booking-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Bookings | Dawat Co" };

const ManagerBookingsPage = () => (
  <>
    <PageHeading title="Customer" accent="bookings" description="Answer new requests and move each event through to completion." />
    <BookingList role="manager" />
  </>
);

export default ManagerBookingsPage;
