import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UserBookings } from "@/components/admin/user-bookings";
import { DetailRow, DetailSection } from "@/components/dashboard/detail-section";
import { PageHeading } from "@/components/dashboard/page-heading";
import { getCustomer } from "@/lib/admin-users-server";
import { formatEventDate } from "@/lib/format";

export const metadata: Metadata = { title: "Customer | Dawat Co" };

// One customer: who they are and what they have booked
const AdminCustomerPage = async ({ params }: PageProps<"/dashboard/admin/customers/[id]">) => {
  const customer = await getCustomer((await params).id);

  if (!customer) {
    notFound();
  }

  return (
    <>
      <Link href="/dashboard/admin/customers" className="text-sm font-semibold text-emerald hover:underline">
        ← All customers
      </Link>
      <PageHeading title="Customer" accent="details" description={customer.name} />

      <DetailSection title="Account">
        <dl className="divide-y divide-line text-sm">
          <DetailRow label="Name">{customer.name}</DetailRow>
          <DetailRow label="Email">{customer.email}</DetailRow>
          <DetailRow label="Phone">{customer.phone ?? "Not added"}</DetailRow>
          <DetailRow label="Status">{customer.status === "suspended" ? "Suspended" : "Active"}</DetailRow>
          <DetailRow label="Joined">{formatEventDate(customer.createdAt)}</DetailRow>
          <DetailRow label="Bookings">{customer.bookingCount ?? 0}</DetailRow>
        </dl>
      </DetailSection>

      <section className="space-y-4">
        <h2 className="heading-sans text-lg">Bookings</h2>
        <UserBookings userId={customer.id} role="customer" />
      </section>
    </>
  );
};

export default AdminCustomerPage;
