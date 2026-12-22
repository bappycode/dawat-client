import type { Metadata } from "next";
import Link from "next/link";
import { BookingStatusChart } from "@/components/dashboard/booking-status-chart";
import { MoneyChart } from "@/components/dashboard/money-chart";
import { PageHeading } from "@/components/dashboard/page-heading";
import { RecentBookings } from "@/components/dashboard/recent-bookings";
import { StatCards } from "@/components/dashboard/stat-cards";
import { Button } from "@/components/ui/button";
import { getDashboardData } from "@/lib/analytics-server";
import { formatTaka } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My dashboard | Dawat Co" };

const CustomerDashboardPage = async () => {
  await requireRole("customer");
  const [{ bookings, awaitingPayment, money }, recent] = await getDashboardData();
  const byStatus = bookings.byStatus;

  return (
    <>
      <PageHeading
        title="My"
        accent="dashboard"
        description="Your bookings and payments at a glance."
        action={
          <Button asChild variant="action">
            <Link href="/packages">Browse packages</Link>
          </Button>
        }
      />

      <StatCards
        stats={[
          { label: "Total bookings", value: bookings.total, note: "Everything you have booked" },
          { label: "Pending requests", value: byStatus.pending ?? 0, note: "Waiting for a reply" },
          {
            label: "Confirmed bookings",
            value: (byStatus.confirmed ?? 0) + (byStatus.preparation ?? 0) + (byStatus.in_progress ?? 0),
            note: "Accepted, not finished yet",
          },
          { label: "Completed events", value: byStatus.completed ?? 0, note: "Delivered successfully" },
          { label: "To pay", value: awaitingPayment, note: "Completed events not paid yet", highlight: awaitingPayment > 0 },
          { label: "Total paid", value: formatTaka(money.total), note: "All successful payments" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <MoneyChart title="My spending" months={money.months} />
        <BookingStatusChart byStatus={bookings.byStatus} />
      </div>

      <RecentBookings items={recent} listHref="/dashboard/customer/bookings" />
    </>
  );
};

export default CustomerDashboardPage;
