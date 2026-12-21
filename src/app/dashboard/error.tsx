"use client"; // Next.js requires error.tsx to be a client component (the button needs a click handler)

import { Button } from "@/components/ui/button";

// Shown when a dashboard page fails, for example when the API cannot be reached
const DashboardError = ({ retry }: { error: Error; retry: () => void }) => (
  <section className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-24 text-center">
    <h1 className="heading-sans text-2xl">We could not load this page</h1>
    <p className="text-muted-foreground">Something went wrong on our side. Please try again in a moment.</p>
    <Button variant="action" onClick={() => retry()}>
      Try again
    </Button>
  </section>
);

export default DashboardError;
