import Link from "next/link";
import { Reveal } from "@/components/marketing/reveal";
import { SectionTitle } from "@/components/marketing/section-title";
import { PackageCard } from "@/components/packages/package-card";
import { Button } from "@/components/ui/button";
import { getFeaturedPackages } from "@/lib/home";

export const FeaturedPackages = async () => {
  const packages = await getFeaturedPackages();

  return (
    <Reveal className="mx-auto w-full max-w-6xl px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle title="Packages" accent="guests love" />
        <Button asChild variant="outline">
          <Link href="/packages">See all packages</Link>
        </Button>
      </div>

      {packages?.length ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-card border border-line bg-white p-8 text-center text-muted-foreground">
          {packages ? "No packages yet. Please check back soon." : "We could not load the packages. Please refresh in a moment."}
        </p>
      )}
    </Reveal>
  );
};

// Shown in its place while the packages are loading
export const FeaturedSkeleton = () => (
  <div aria-hidden className="mx-auto grid w-full max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
    {[1, 2, 3, 4].map((card) => (
      <div key={card} className="h-80 animate-pulse rounded-card bg-sand" />
    ))}
  </div>
);
