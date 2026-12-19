// Shown while the package loads: grey shapes where the title, photo, text and booking card will be.
// (Without this file, the list page's skeleton would show here, which looks wrong.)
const LoadingPackage = () => (
  <section className="mx-auto w-full max-w-6xl px-6 py-10" aria-busy="true" aria-label="Loading the package">
    <div className="h-5 w-28 animate-pulse rounded-full bg-mint" />

    <div className="mt-5 mb-8 max-w-3xl space-y-3">
      <div className="h-6 w-24 animate-pulse rounded-full bg-mint" />
      <div className="h-10 w-3/4 animate-pulse rounded-full bg-mint" />
      <div className="h-5 w-full animate-pulse rounded-full bg-mint" />
    </div>

    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-6">
        <div className="aspect-[4/3] animate-pulse rounded-card bg-mint" />
        <div className="space-y-3">
          <div className="h-4 w-full animate-pulse rounded-full bg-mint" />
          <div className="h-4 w-full animate-pulse rounded-full bg-mint" />
          <div className="h-4 w-2/3 animate-pulse rounded-full bg-mint" />
        </div>
      </div>
      <div className="h-64 animate-pulse rounded-panel bg-mint" />
    </div>
  </section>
);

export default LoadingPackage;
