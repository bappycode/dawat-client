import type { Metadata } from "next";
import Link from "next/link";
import { BarList } from "@/components/dashboard/bar-list";
import { BookingStatusChart } from "@/components/dashboard/booking-status-chart";
import { ChartCard } from "@/components/dashboard/chart-card";
import { MoneyChart } from "@/components/dashboard/money-chart";
import { PageHeading } from "@/components/dashboard/page-heading";
import { RecentBookings } from "@/components/dashboard/recent-bookings";
import { StatCards } from "@/components/dashboard/stat-cards";
import { Button } from "@/components/ui/button";
import { getDashboardData } from "@/lib/analytics-server";
import { formatTaka } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Manager dashboard | Dawat Co" };

const ManagerDashboardPage = async () => {
  await requireRole("manager");
  const [overview, recent] = await getDashboardData();
  const { bookings, awaitingPayment, money, packages } = overview;
  const { byStatus } = bookings;

  return (
    <>
      <PageHeading
        title="Dashboard"
        accent="overview"
        description="Your packages, bookings and revenue in one place."
        action={
          <Button asChild variant="action">
            <Link href="/dashboard/manager/packages?new=1">Add a package</Link>
          </Button>
        }
      />

      <StatCards
        stats={[
          { label: "Total packages", value: packages?.total ?? 0, note: `${packages?.published ?? 0} published` },
          { label: "Booking requests", value: bookings.total, note: `${byStatus.pending ?? 0} waiting for your reply` },
          {
            label: "Confirmed bookings",
            value: (byStatus.confirmed ?? 0) + (byStatus.preparation ?? 0) + (byStatus.in_progress ?? 0),
            note: "Accepted and not yet completed",
          },
          { label: "Completed events", value: byStatus.completed ?? 0, note: "Delivered successfully" },
          { label: "Total revenue", value: formatTaka(money.total), note: "Received from paid bookings" },
          {
            label: "Awaiting payment",
            value: awaitingPayment,
            note: "Completed, the customer has not paid yet",
            highlight: awaitingPayment > 0,
          },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <MoneyChart title="Monthly revenue" months={money.months} />
        <BookingStatusChart byStatus={byStatus} />
        <ChartCard title="Popular packages" description="Your most booked">
          <BarList items={(overview.popularPackages ?? []).map((item) => ({ label: item.name, value: item.count }))} empty="No bookings yet." />
        </ChartCard>
      </div>

      <RecentBookings items={recent} listHref="/dashboard/manager/bookings" />
    </>
  );
};

export default ManagerDashboardPage;
