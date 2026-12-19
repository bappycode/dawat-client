import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "My dashboard | Dawat Co" };

const CustomerDashboardPage = () => (
  <>
    <PageHeading
      title="My"
      accent="dashboard"
      description="Your bookings and payments will appear here soon."
      action={
        <Button asChild variant="action">
          <Link href="/packages">Browse packages</Link>
        </Button>
      }
    />
    <section className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <h2 className="heading-sans text-xl">Make it yours</h2>
      <p className="mt-1 mb-5 text-sm text-ink-soft">Add a profile photo and your phone number so managers can reach you.</p>
      <Button asChild variant="outline" size="sm">
        <Link href="/dashboard/customer/profile">Open profile</Link>
      </Button>
    </section>
  </>
);

export default CustomerDashboardPage;
