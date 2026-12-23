import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ManagerPackages } from "@/components/admin/manager-packages";
import { UserBookings } from "@/components/admin/user-bookings";
import { DetailRow, DetailSection } from "@/components/dashboard/detail-section";
import { PageHeading } from "@/components/dashboard/page-heading";
import { formatEventDate } from "@/lib/format";
import { getManager } from "@/lib/admin-users-server";

export const metadata: Metadata = { title: "Manager | Dawat Co" };

// One catering manager: who they are, their business, their packages and their bookings
const AdminManagerPage = async ({ params }: PageProps<"/dashboard/admin/managers/[id]">) => {
  const manager = await getManager((await params).id);

  if (!manager) {
    notFound();
  }

  const { business } = manager;

  return (
    <>
      <Link href="/dashboard/admin/managers" className="text-sm font-semibold text-emerald hover:underline">
        ← All managers
      </Link>
      <PageHeading title="Manager" accent="details" description={manager.businessName ?? manager.name} />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <DetailSection title="Account">
          <dl className="divide-y divide-line text-sm">
            <DetailRow label="Name">{manager.name}</DetailRow>
            <DetailRow label="Email">{manager.email}</DetailRow>
            {manager.phone && <DetailRow label="Phone">{manager.phone}</DetailRow>}
            <DetailRow label="Status">{manager.status === "suspended" ? "Suspended" : "Active"}</DetailRow>
            <DetailRow label="Joined">{formatEventDate(manager.createdAt)}</DetailRow>
          </dl>
        </DetailSection>

        <DetailSection title="Business">
          {business.image && (
            <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-card">
              <Image src={business.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          )}
          <dl className="divide-y divide-line text-sm">
            <DetailRow label="Name">{manager.businessName ?? "No business name"}</DetailRow>
            {business.phone && <DetailRow label="Phone">{business.phone}</DetailRow>}
            {business.address && <DetailRow label="Address">{business.address}</DetailRow>}
          </dl>
          {business.description && <p className="mt-3 text-sm text-ink-soft">{business.description}</p>}
        </DetailSection>
      </div>

      <section className="space-y-4">
        <h2 className="heading-sans text-lg">Packages</h2>
        <ManagerPackages managerId={manager.id} />
      </section>

      <section className="space-y-4">
        <h2 className="heading-sans text-lg">Bookings</h2>
        <UserBookings userId={manager.id} role="manager" />
      </section>
    </>
  );
};

export default AdminManagerPage;
