import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { StatCards } from "@/components/dashboard/stat-cards";
import { PaymentList } from "@/components/payments/payment-list";
import type { Overview } from "@/lib/analytics";
import { formatTaka } from "@/lib/format";
import { requireRole } from "@/lib/session";
import { serverApiFetch } from "@/lib/server-api";

export const metadata: Metadata = { title: "Payments | Dawat Co" };

// The three numbers come from the same overview as the dashboard, so they always agree with it
const ManagerPaymentsPage = async () => {
  await requireRole("manager");
  const { money, awaitingPayment } = await serverApiFetch<Overview>("/analytics/overview");

  return (
    <>
      <PageHeading title="Payments" accent="received" description="What customers have paid for your completed events." />
      <StatCards
        stats={[
          { label: "Total revenue received", value: formatTaka(money.total), note: "Money from paid bookings" },
          { label: "Successful transactions", value: money.count, note: "Payments that went through" },
          {
            label: "Pending payments",
            value: awaitingPayment,
            note: "Completed events the customer has not paid yet",
            highlight: awaitingPayment > 0,
          },
        ]}
      />
      <PaymentList role="manager" />
    </>
  );
};

export default ManagerPaymentsPage;
