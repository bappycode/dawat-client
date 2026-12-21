import { Suspense } from "react";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedPackages, FeaturedSkeleton } from "@/components/home/featured-packages";
import { Hero } from "@/components/home/hero";
import { PartnerCta } from "@/components/home/partner-cta";
import { Testimonials } from "@/components/home/testimonials";
import { Reveal } from "@/components/marketing/reveal";
import { SectionTitle } from "@/components/marketing/section-title";
import { Tiles } from "@/components/marketing/tiles";
import { bookingSteps, reasons } from "@/lib/site-content";

// Server component. Featured packages have a loading placeholder while the API answers.
const HomePage = () => (
  <div className="space-y-20 pb-20">
    <Hero />
    <CategoriesSection />
    <Suspense fallback={<FeaturedSkeleton />}>
      <FeaturedPackages />
    </Suspense>
    <Reveal className="mx-auto w-full max-w-6xl px-6">
      <SectionTitle title="Book in four steps," accent="pay after the feast." />
      <Tiles items={bookingSteps} numbered />
    </Reveal>
    <Reveal className="mx-auto w-full max-w-6xl px-6">
      <SectionTitle title="No more" accent="back and forth" />
      <Tiles items={reasons} />
    </Reveal>
    <Testimonials />
    <PartnerCta />
  </div>
);

export default HomePage;
