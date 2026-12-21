import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PaymentList } from "@/components/payments/payment-list";

export const metadata: Metadata = { title: "Transactions | Dawat Co" };

const AdminTransactionsPage = () => (
  <>
    <PageHeading title="All" accent="transactions" description="Every payment attempt on the platform, newest first." />
    <PaymentList role="admin" />
  </>
);

export default AdminTransactionsPage;
