import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PackageCard } from "@/components/packages/package-card";
import { PackageFilters } from "@/components/packages/package-filters";
import { PackageGrid } from "@/components/packages/package-grid";
import { Pagination } from "@/components/packages/pagination";
import { Button } from "@/components/ui/button";
import { hasActiveFilters, parsePackageQuery, toQueryString } from "@/lib/package-query";
import { getCategories, getPackages } from "@/lib/packages";

export const metadata: Metadata = { title: "Catering packages | Dawat Co" };

type PackagesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>; // the part of the URL after "?"
};

// Server component: it reads the URL, asks the API for the matching packages and sends finished HTML.
// If the API fails, the error.tsx next to this file is shown. While it loads, loading.tsx is shown.
const PackagesPage = async ({ searchParams }: PackagesPageProps) => {
  const query = parsePackageQuery(await searchParams); // a clean query, whatever was typed in the URL

  // Both requests start together, so the page waits for the slower one only
  const [categories, { data: packages, meta }] = await Promise.all([
    getCategories(),
    getPackages(toQueryString(query)),
  ]);

  // A page number past the end (an old link, or a typed URL): go to the last real page
  if (packages.length === 0 && meta.total > 0) {
    redirect(`/packages${toQueryString(query, { page: meta.totalPages })}`);
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12">
      <header className="mb-8">
        <h1 className="heading-sans text-4xl">
          Catering <span className="heading-serif text-5xl">packages</span>
        </h1>
        <p className="mt-2 text-muted-foreground" aria-live="polite">
          {meta.total} {meta.total === 1 ? "package" : "packages"}
          {hasActiveFilters(query) && " found"}
          {meta.totalPages > 1 && ` · page ${meta.page} of ${meta.totalPages}`}
        </p>
      </header>

      <PackageFilters query={query} categories={categories} />

      {packages.length === 0 ? (
        <div className="rounded-panel border border-line bg-white p-10 text-center">
          <p className="heading-sans text-xl">
            {hasActiveFilters(query) ? "No packages match your filters" : "No packages yet"}
          </p>
          <p className="mt-2 text-muted-foreground">
            {hasActiveFilters(query) ? "Try a different search or widen the price range." : "Please check back soon."}
          </p>
          {hasActiveFilters(query) && (
            <Button asChild variant="outline" className="mt-5">
              <Link href="/packages">Clear filters</Link>
            </Button>
          )}
        </div>
      ) : (
        <>
          <PackageGrid>
            {packages.map((item) => (
              <PackageCard key={item.id} item={item} />
            ))}
          </PackageGrid>
          <Pagination query={query} totalPages={meta.totalPages} />
        </>
      )}
    </section>
  );
};

export default PackagesPage;
