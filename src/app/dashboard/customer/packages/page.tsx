import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PackagesBrowser } from "@/components/packages/packages-browser";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Explore packages | Dawat Co" };

// The same packages as the public page, shown inside the dashboard. "View" opens the package page, where the booking starts.
const CustomerPackagesPage = async ({ searchParams }: PageProps<"/dashboard/customer/packages">) => {
  await requireRole("customer");

  return (
    <>
      <PageHeading title="Explore" accent="packages" description="Open a package to see its menu, then book your event." />
      <PackagesBrowser searchParams={searchParams} basePath="/dashboard/customer/packages" />
    </>
  );
};

export default CustomerPackagesPage;
