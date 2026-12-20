import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PackageEditor } from "@/components/manager/package-editor";
import { PackageList } from "@/components/manager/package-list";
import { Button } from "@/components/ui/button";
import { getMyBusinessProfile } from "@/lib/manager-profile";
import { getCategories } from "@/lib/packages";

export const metadata: Metadata = { title: "My packages | Dawat Co" };

// The heading is a server component. The list is the client part that fetches and updates.
// Adding and editing happen in a window (PackageEditor) that opens on top of this page.
const ManagerPackagesPage = async () => {
  const [profile, categories] = await Promise.all([getMyBusinessProfile(), getCategories()]);

  return (
    <>
      <PageHeading
        title="Your"
        accent="packages"
        description="Create, publish and manage the catering packages customers can book."
        action={
          <Button asChild variant="action">
            <Link href="/dashboard/manager/packages?new=1" scroll={false}>
              Add a package
            </Link>
          </Button>
        }
      />
      <PackageList />
      <Suspense>
        <PackageEditor categories={categories} hasProfile={!!profile} />
      </Suspense>
    </>
  );
};

export default ManagerPackagesPage;
