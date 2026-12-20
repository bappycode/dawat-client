import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PaymentList } from "@/components/payments/payment-list";

export const metadata: Metadata = { title: "My payments | Dawat Co" };

const CustomerPaymentsPage = () => (
  <>
    <PageHeading title="Your" accent="payments" description="Every payment you have made or started." />
    <PaymentList role="customer" />
  </>
);

export default CustomerPaymentsPage;
