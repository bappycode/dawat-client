import { statusLabels, type BookingStatus } from "@/lib/bookings";
import type { Overview } from "@/lib/analytics";
import { BarList } from "./bar-list";
import { ChartCard } from "./chart-card";

// How many bookings are at each step
export const BookingStatusChart = ({ byStatus }: { byStatus: Overview["bookings"]["byStatus"] }) => (
  <ChartCard title="Booking status" description="All bookings so far">
    <BarList
      items={(Object.keys(statusLabels) as BookingStatus[]).map((status) => ({
        label: statusLabels[status],
        value: byStatus[status] ?? 0,
      }))}
      empty="No bookings yet."
    />
  </ChartCard>
);
