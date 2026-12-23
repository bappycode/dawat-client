import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DetailRow, DetailSection } from "@/components/dashboard/detail-section";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PackageEditor } from "@/components/manager/package-editor";
import { PackageStatusBadge } from "@/components/manager/package-status-badge";
import { PackageMenu } from "@/components/packages/package-menu";
import { Button } from "@/components/ui/button";
import { getAdminPackage } from "@/lib/admin-packages-server";
import { formatTaka } from "@/lib/format";
import { getCategories } from "@/lib/packages";

export const metadata: Metadata = { title: "Package | Dawat Co" };

// Any package, published or not, with its full menu. "Edit package" opens the same form the manager uses.
const AdminPackagePage = async ({ params }: PageProps<"/dashboard/admin/packages/[id]">) => {
  const [item, categories] = await Promise.all([getAdminPackage((await params).id), getCategories()]);

  if (!item) {
    notFound();
  }

  return (
    <>
      <Link href="/dashboard/admin/packages" className="text-sm font-semibold text-emerald hover:underline">
        ← All packages
      </Link>
      <PageHeading
        title="Package"
        accent="details"
        description={item.name}
        action={
          <Button asChild variant="action">
            <Link href={`/dashboard/admin/packages/${item.id}?edit=${item.id}`} scroll={false}>
              Edit package
            </Link>
          </Button>
        }
      />

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {item.images.map((image) => (
          <li key={image} className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Image src={image} alt="" fill sizes="(min-width: 640px) 33vw, 50vw" className="object-cover" />
          </li>
        ))}
      </ul>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <DetailSection title="Package">
          <dl className="divide-y divide-line text-sm">
            <DetailRow label="Status">
              <PackageStatusBadge status={item.status} />
            </DetailRow>
            <DetailRow label="Caterer">
              {item.managerId ? (
                <Link href={`/dashboard/admin/managers/${item.managerId}`} className="text-emerald hover:underline">
                  {item.businessName ?? "View manager"}
                </Link>
              ) : (
                "Unknown"
              )}
            </DetailRow>
            <DetailRow label="Category">{item.categoryName ?? "No category"}</DetailRow>
            <DetailRow label="Price per person">{formatTaka(item.pricePerPerson)}</DetailRow>
            <DetailRow label="Minimum guests">{item.minGuests}</DetailRow>
          </dl>
        </DetailSection>

        <DetailSection title="Description">
          <div className="space-y-3 text-sm whitespace-pre-line text-ink-soft">
            <p className="font-medium text-ink">{item.shortDescription}</p>
            <p>{item.description}</p>
            {item.additionalInfo && <p>{item.additionalInfo}</p>}
          </div>
        </DetailSection>
      </div>

      <section className="space-y-4">
        <h2 className="heading-sans text-lg">Menu</h2>
        <PackageMenu items={item.menuItems} />
      </section>

      <Suspense>
        <PackageEditor categories={categories} hasProfile />
      </Suspense>
    </>
  );
};

export default AdminPackagePage;
