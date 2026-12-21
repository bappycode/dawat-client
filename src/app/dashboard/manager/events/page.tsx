import type { Metadata } from "next";
import { BookingList } from "@/components/bookings/booking-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Events | Dawat Co" };

// Accepted bookings, followed from confirmation to completion
const ManagerEventsPage = () => (
  <>
    <PageHeading title="Confirmed" accent="events" description="Your accepted events, the soonest first." />
    <BookingList role="manager" view="events" />
  </>
);

export default ManagerEventsPage;
