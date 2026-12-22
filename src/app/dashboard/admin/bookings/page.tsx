import type { Metadata } from "next";
import { AdminBookingList } from "@/components/admin/admin-booking-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Bookings | Dawat Co" };

const AdminBookingsPage = () => (
  <>
    <PageHeading title="All" accent="bookings" description="Every booking on the platform. Search, filter and open one to see the details." />
    <AdminBookingList />
  </>
);

export default AdminBookingsPage;
