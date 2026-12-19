import { PackageGrid } from "@/components/packages/package-grid";

// Shown by Next.js while the page waits for the API: grey cards shaped like real ones
const LoadingPackages = () => (
  <section className="mx-auto w-full max-w-6xl px-6 py-12" aria-busy="true" aria-label="Loading packages">
    <div className="mb-8 space-y-3">
      <div className="h-10 w-72 animate-pulse rounded-full bg-mint" />
      <div className="h-5 w-24 animate-pulse rounded-full bg-mint" />
    </div>

    <PackageGrid>
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="overflow-hidden rounded-card border border-line bg-white">
          <div className="aspect-[4/3] animate-pulse bg-mint" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-mint" />
            <div className="h-4 w-full animate-pulse rounded-full bg-mint" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-mint" />
            <div className="h-6 w-1/3 animate-pulse rounded-full bg-mint" />
          </div>
        </div>
      ))}
    </PackageGrid>
  </section>
);

export default LoadingPackages;
