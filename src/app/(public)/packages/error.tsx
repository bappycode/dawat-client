"use client"; // Next.js requires error.tsx to be a client component (the button needs a click handler)

import { Button } from "@/components/ui/button";

// Shown when the page fails, for example when the API cannot be reached.
// "retry" asks Next.js to fetch the page again. (The older "reset" only clears the error
// and re-renders what it already had, so the page would stay broken.)
const PackagesError = ({ retry }: { error: Error; retry: () => void }) => (
  <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
    <h1 className="heading-sans text-3xl">We could not load the packages</h1>
    <p className="text-muted-foreground">Something went wrong on our side. Please try again in a moment.</p>
    <Button variant="action" onClick={() => retry()}>
      Try again
    </Button>
  </section>
);

export default PackagesError;
