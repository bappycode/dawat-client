import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Tiles } from "@/components/marketing/tiles";
import { Button } from "@/components/ui/button";
import { bookingSteps, reasons } from "@/lib/site-content";

export const metadata: Metadata = { title: "About us | Dawat Co", description: "What Dawat Co is and how booking catering works." };

const AboutPage = () => (
  <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-12">
    <div>
      <PageHeading title="About" accent="Dawat Co" />
      <p className="mt-4 max-w-2xl text-lg text-ink-soft">
        Planning a wedding, a family dawat or an office lunch often means calling caterers one by one. Dawat Co puts their packages,
        menus and prices in one place, so you can compare, book and pay online.
      </p>
    </div>

    <section>
      <h2 className="heading-sans text-2xl">How it works</h2>
      <Tiles items={bookingSteps} numbered />
    </section>

    <section>
      <h2 className="heading-sans text-2xl">Why Dawat Co</h2>
      <Tiles items={reasons} />
    </section>

    <div className="flex flex-wrap gap-3">
      <Button asChild variant="action" size="lg">
        <Link href="/packages">Browse packages</Link>
      </Button>
      <Button asChild variant="outline" size="lg">
        <Link href="/contact">Contact us</Link>
      </Button>
    </div>
  </div>
);

export default AboutPage;
