import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | Dawat Co",
};

const NotFound = () => {
  return (
    <SiteShell>
      <section className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center">
        <p className="heading-serif text-8xl">404</p>
        <h1 className="heading-sans text-4xl">This page is not on the menu</h1>
        <p className="text-muted-foreground">
          The page you are looking for does not exist or has moved.
        </p>
        <Button asChild size="lg" variant="action">
          <Link href="/">Back to home</Link>
        </Button>
      </section>
    </SiteShell>
  );
};

export default NotFound;
