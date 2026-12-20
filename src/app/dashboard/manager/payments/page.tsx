import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PaymentList } from "@/components/payments/payment-list";

export const metadata: Metadata = { title: "Payments | Dawat Co" };

const ManagerPaymentsPage = () => (
  <>
    <PageHeading title="Payments" accent="received" description="What customers have paid for your completed events." />
    <PaymentList role="manager" />
  </>
);

export default ManagerPaymentsPage;
