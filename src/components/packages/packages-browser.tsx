import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { hasActiveFilters, parsePackageQuery, toQueryString } from "@/lib/package-query";
import { getCategories, getPackages } from "@/lib/packages";
import { PackageCard } from "./package-card";
import { PackageFilters } from "./package-filters";
import { PackageGrid } from "./package-grid";
import { Pagination } from "./pagination";

type PackagesBrowserProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>; // the part of the URL after "?"
  basePath: string; // the page it is shown on: "/packages" or the customer's dashboard page
};

// The count, the filters and the grid of packages. The public page and the customer dashboard both use it.
// Server component: it reads the URL, asks the API for the matching packages and sends finished HTML.
export const PackagesBrowser = async ({ searchParams, basePath }: PackagesBrowserProps) => {
  const query = parsePackageQuery(await searchParams); // a clean query, whatever was typed in the URL

  // Both requests start together, so the page waits for the slower one only
  const [categories, { data: packages, meta }] = await Promise.all([getCategories(), getPackages(toQueryString(query))]);

  // A page number past the end (an old link, or a typed URL): go to the last real page
  if (packages.length === 0 && meta.total > 0) {
    redirect(`${basePath}${toQueryString(query, { page: meta.totalPages })}`);
  }

  return (
    <>
      <p className="mt-2 mb-8 text-muted-foreground" aria-live="polite">
        {meta.total} {meta.total === 1 ? "package" : "packages"}
        {hasActiveFilters(query) && " found"}
        {meta.totalPages > 1 && ` · page ${meta.page} of ${meta.totalPages}`}
      </p>

      <PackageFilters query={query} categories={categories} />

      {packages.length === 0 ? (
        <div className="rounded-panel border border-line bg-white p-10 text-center">
          <p className="heading-sans text-xl">{hasActiveFilters(query) ? "No packages match your filters" : "No packages yet"}</p>
          <p className="mt-2 text-muted-foreground">
            {hasActiveFilters(query) ? "Try a different search or widen the price range." : "Please check back soon."}
          </p>
          {hasActiveFilters(query) && (
            <Button asChild variant="outline" className="mt-5">
              <Link href={basePath}>Clear filters</Link>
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
          <Pagination query={query} totalPages={meta.totalPages} basePath={basePath} />
        </>
      )}
    </>
  );
};
