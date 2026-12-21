import type { Metadata } from "next";
import { CategoryDialog } from "@/components/admin/category-dialog";
import { CategoryList } from "@/components/admin/category-list";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Categories | Dawat Co" };

const AdminCategoriesPage = () => (
  <>
    <PageHeading
      title="Package"
      accent="categories"
      description="The groups customers filter packages by."
      action={<CategoryDialog trigger={<Button variant="action">Add a category</Button>} />}
    />
    <CategoryList />
  </>
);

export default AdminCategoriesPage;
