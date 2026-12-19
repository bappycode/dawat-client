import type { Metadata } from "next";
import { PackageCard } from "@/components/packages/package-card";
import { PackageGrid } from "@/components/packages/package-grid";
import { getPackages } from "@/lib/packages";

export const metadata: Metadata = { title: "Catering packages | Dawat Co" };

// Server component: it asks the API for the packages and sends finished HTML to the browser.
// If the API fails, the error.tsx next to this file is shown. While it loads, loading.tsx is shown.
const PackagesPage = async () => {
  // Filters and pagination come in the next step, so for now we ask for up to 24 at once
  const { data: packages, meta } = await getPackages("?limit=24");

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12">
      <header className="mb-8">
        <h1 className="heading-sans text-4xl">
          Catering <span className="heading-serif text-5xl">packages</span>
        </h1>
        <p className="mt-2 text-muted-foreground">
          {meta.total} {meta.total === 1 ? "package" : "packages"}
        </p>
      </header>

      {packages.length === 0 ? (
        <p className="rounded-panel border border-line bg-white p-10 text-center text-muted-foreground">
          No packages yet. Please check back soon.
        </p>
      ) : (
        <PackageGrid>
          {packages.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </PackageGrid>
      )}
    </section>
  );
};

export default PackagesPage;
