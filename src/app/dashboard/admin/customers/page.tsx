import type { Metadata } from "next";
import { UserList } from "@/components/admin/user-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Customers | Dawat Co" };

const AdminCustomersPage = () => (
  <>
    <PageHeading title="Your" accent="customers" description="The people who book catering." />
    <UserList role="customer" />
  </>
);

export default AdminCustomersPage;
