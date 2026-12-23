import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/dashboard/page-heading";
import { TransactionDetails } from "@/components/payments/transaction-details";
import { getTransaction } from "@/lib/payments-server";

export const metadata: Metadata = { title: "Transaction | Dawat Co" };

// One payment attempt. A made-up id (or someone else's) gives the 404 page.
const AdminTransactionPage = async ({ params }: PageProps<"/dashboard/admin/transactions/[id]">) => {
  const payment = await getTransaction((await params).id);

  if (!payment) {
    notFound();
  }

  return (
    <>
      <Link href="/dashboard/admin/transactions" className="text-sm font-semibold text-emerald hover:underline">
        ← All transactions
      </Link>
      <PageHeading title="Transaction" accent="details" description={payment.packageName} />
      <TransactionDetails payment={payment} viewer="admin" />
    </>
  );
};

export default AdminTransactionPage;
