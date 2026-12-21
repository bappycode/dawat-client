import type { Metadata } from "next";
import { AddManagerDialog } from "@/components/admin/add-manager-dialog";
import { UserList } from "@/components/admin/user-list";
import { PageHeading } from "@/components/dashboard/page-heading";

export const metadata: Metadata = { title: "Managers | Dawat Co" };

const AdminManagersPage = () => (
  <>
    <PageHeading
      title="Catering"
      accent="managers"
      description="The businesses selling on the platform."
      action={<AddManagerDialog />}
    />
    <UserList role="manager" />
  </>
);

export default AdminManagersPage;
