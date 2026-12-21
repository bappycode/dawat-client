import type { Metadata } from "next";
import { BarList } from "@/components/dashboard/bar-list";
import { BookingStatusChart } from "@/components/dashboard/booking-status-chart";
import { ChartCard } from "@/components/dashboard/chart-card";
import { MoneyChart } from "@/components/dashboard/money-chart";
import { PageHeading } from "@/components/dashboard/page-heading";
import { RecentBookings } from "@/components/dashboard/recent-bookings";
import { StatCards } from "@/components/dashboard/stat-cards";
import { getDashboardData } from "@/lib/analytics-server";
import { formatTaka } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Admin dashboard | Dawat Co" };

const AdminDashboardPage = async () => {
  await requireRole("admin");
  const [overview, recent] = await getDashboardData();
  const { bookings, awaitingPayment, money, packages, people } = overview;

  return (
    <>
      <PageHeading title="Admin" accent="overview" description="People, packages and payments across the platform." />

      <StatCards
        stats={[
          { label: "Customers", value: people?.customers ?? 0, note: "Registered accounts" },
          { label: "Catering managers", value: people?.managers ?? 0, note: "Authorized businesses" },
          { label: "Packages", value: packages?.total ?? 0, note: `${packages?.published ?? 0} published` },
          { label: "Bookings", value: bookings.total, note: `${bookings.byStatus.pending ?? 0} waiting for a reply` },
          { label: "Total revenue", value: formatTaka(money.total), note: "Received from paid bookings" },
          { label: "Awaiting payment", value: awaitingPayment, note: "Completed, not paid yet", highlight: awaitingPayment > 0 },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <MoneyChart title="Monthly revenue" months={money.months} />
        <BookingStatusChart byStatus={bookings.byStatus} />
        <ChartCard title="Popular packages" description="Most booked">
          <BarList items={(overview.popularPackages ?? []).map((item) => ({ label: item.name, value: item.count }))} empty="No bookings yet." />
        </ChartCard>
        <ChartCard title="Bookings per manager" description="Busiest businesses">
          <BarList items={(overview.bookingsPerManager ?? []).map((item) => ({ label: item.name, value: item.count }))} empty="No bookings yet." />
        </ChartCard>
      </div>

      <RecentBookings items={recent} listHref="/dashboard/admin/bookings" withDetails={false} />
    </>
  );
};

export default AdminDashboardPage;
