import { monthName, type Overview } from "@/lib/analytics";
import { ChartCard } from "./chart-card";
import { ColumnChart } from "./column-chart";

export const MoneyChart = ({ title, months }: { title: string; months: Overview["money"]["months"] }) => (
  <ChartCard title={title} description="Paid bookings only, last six months">
    <ColumnChart items={months.map((item) => ({ label: monthName(item.month), value: item.total }))} />
  </ChartCard>
);
