import type { Metadata } from "next";
import { AdminPackageList } from "@/components/admin/admin-package-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Packages | Dawat Co" };

const AdminPackagesPage = () => (
  <>
    <PageHeading title="All" accent="packages" description="Hide a package that should not be on the website, or restore it." />
    <AdminPackageList />
  </>
);

export default AdminPackagesPage;
