import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PackageList } from "@/components/manager/package-list";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "My packages | Dawat Co" };

// The heading is a server component. The list below is the client part that fetches and updates.
const ManagerPackagesPage = () => (
  <>
    <PageHeading
      title="Your"
      accent="packages"
      description="Create, publish and manage the catering packages customers can book."
      action={
        <Button asChild variant="action">
          <Link href="/dashboard/manager/packages/new">Add a package</Link>
        </Button>
      }
    />
    <PackageList />
  </>
);

export default ManagerPackagesPage;
