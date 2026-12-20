import type { Metadata } from "next";
import Link from "next/link";
import { BusinessCard } from "@/components/packages/business-card";
import { PackageBookingCard } from "@/components/packages/package-booking-card";
import { PackageCover } from "@/components/packages/package-cover";
import { PackageGallery } from "@/components/packages/package-gallery";
import { PackageMenu } from "@/components/packages/package-menu";
import { PackageReviews } from "@/components/reviews/package-reviews";
import { ApiError } from "@/lib/api-client";
import { loadPackageOr404 } from "@/lib/load-package";
import { getPackage } from "@/lib/packages";

type PackagePageProps = { params: Promise<{ id: string }> }; // the [id] part of the URL

// The browser tab title. getPackage is cached, so this does not make a second API call.
export const generateMetadata = async ({ params }: PackagePageProps): Promise<Metadata> => {
  const { id } = await params;
  try {
    const item = await getPackage(id);
    return { title: `${item.name} | Dawat Co`, description: item.shortDescription };
  } catch (error) {
    // Only a real "not found" says so. If the API is just down, the title stays neutral.
    const isMissing = error instanceof ApiError && error.statusCode === 404;
    return { title: isMissing ? "Package not found | Dawat Co" : "Dawat Co" };
  }
};

const PackageDetailsPage = async ({ params }: PackagePageProps) => {
  const item = await loadPackageOr404((await params).id);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <Link href="/packages" className="text-sm font-semibold text-emerald hover:underline">
        ← All packages
      </Link>

      <header className="mt-5 mb-8 max-w-3xl">
        <Link
          href={`/packages?category=${item.category.slug}`}
          className="inline-block rounded-full bg-mint px-3 py-1 text-xs font-semibold text-emerald hover:bg-mint/70"
        >
          {item.category.name}
        </Link>
        <h1 className="heading-sans mt-3 text-4xl">{item.name}</h1>
        <p className="mt-2 text-lg text-ink-soft">{item.shortDescription}</p>
      </header>

      {/* Phone: photos, booking card, then the details. Desktop: details on the left, booking card on the right. */}
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_1fr]">
        {item.images.length > 1 ? (
          <PackageGallery images={item.images} name={item.name} />
        ) : (
          <PackageCover
            src={item.images[0]}
            alt={item.name}
            sizes="(min-width: 1024px) 700px, 100vw"
            preload
            className="aspect-[4/3] rounded-card"
          />
        )}

        <aside className="space-y-6 self-start lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <PackageBookingCard id={item.id} pricePerPerson={item.pricePerPerson} minGuests={item.minGuests} />
          <BusinessCard {...item.business} />
        </aside>

        <div className="space-y-10">
          <div>
            <h2 className="heading-sans text-2xl">About this package</h2>
            <p className="mt-3 whitespace-pre-line text-ink-soft">{item.description}</p>
          </div>

          {item.menuItems.length > 0 && (
            <div>
              <h2 className="heading-sans mb-4 text-2xl">The menu</h2>
              <PackageMenu items={item.menuItems} />
            </div>
          )}

          {item.additionalInfo && (
            <div>
              <h2 className="heading-sans text-2xl">Good to know</h2>
              <p className="mt-3 whitespace-pre-line rounded-card bg-sand p-5 text-ink-soft">{item.additionalInfo}</p>
            </div>
          )}

          <PackageReviews packageId={item.id} />
        </div>
      </div>
    </section>
  );
};

export default PackageDetailsPage;
