import { Check } from "lucide-react";
import Link from "next/link";
import { PackageCover } from "@/components/packages/package-cover";
import { Button } from "@/components/ui/button";
import { getFeaturedPackages } from "@/lib/home";
import { HeroEstimate } from "./hero-estimate";

const promises = ["Fixed price per person", "Pay after the event", "Reviews from real bookings"];

// The photo and price card come from the first featured package
const HeroPackage = async () => {
  const item = (await getFeaturedPackages())?.[0];

  return (
    <div className="mx-auto w-full max-w-md">
      <PackageCover
        src={item?.coverImage ?? undefined}
        alt={item?.name ?? ""}
        sizes="(min-width: 1024px) 448px, 100vw"
        preload
        className="aspect-[4/4] rounded-t-[200px] rounded-b-[28px]"
      />
      {item && (
        <div className="relative -mt-16 px-3">
          <HeroEstimate item={item} />
        </div>
      )}
    </div>
  );
};

export const Hero = () => (
  <section className="bg-[radial-gradient(55%_60%_at_88%_12%,rgb(247_194_90/0.45),transparent_70%),radial-gradient(50%_60%_at_4%_95%,rgb(30_138_107/0.2),transparent_70%)]">
    <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-12 lg:grid-cols-2">
      <div className="space-y-7">
        <h1>
          <span className="heading-sans block text-4xl sm:text-5xl">Book the whole feast.</span>
          <span className="heading-serif block text-5xl sm:text-6xl">Pay when it is done.</span>
        </h1>
        <p className="max-w-lg text-lg text-ink-soft">
          Choose a catering package with a fixed price per person, send your event details, and pay only after your caterer has
          served every guest.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="action" size="lg">
            <Link href="/packages">Explore catering services</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Become a catering partner</Link>
          </Button>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-soft">
          {promises.map((promise) => (
            <li key={promise} className="flex items-center gap-2">
              <span className="flex size-5 items-center justify-center rounded-full bg-emerald text-white">
                <Check className="size-3" />
              </span>
              {promise}
            </li>
          ))}
        </ul>
      </div>
      <HeroPackage />
    </div>
  </section>
);
