import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Admin dashboard | Dawat Co" };

// The platform numbers and charts arrive with Spec 07
const AdminDashboardPage = () => (
  <>
    <PageHeading title="Admin" accent="overview" description="People, packages and payments across the platform." />

    <section className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <p className="text-ink-soft">Platform numbers and charts will appear here soon.</p>
    </section>
  </>
);

export default AdminDashboardPage;
