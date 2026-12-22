import { HandCoins, ReceiptText } from "lucide-react";
import Link from "next/link";
import { PackageCover } from "@/components/packages/package-cover";
import { Button } from "@/components/ui/button";
import { getFeaturedPackages } from "@/lib/home";
import { HeroEstimate } from "./hero-estimate";

// A small label floating over the photo
const Chip = ({ icon: Icon, text, className }: { icon: typeof HandCoins; text: string; className: string }) => (
  <p
    className={`absolute z-10 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-[13px] font-semibold text-ink shadow-lg shadow-sand-line/50 ${className}`}
  >
    <span className="flex size-7 items-center justify-center rounded-full bg-mint text-emerald">
      <Icon className="size-4" aria-hidden="true" />
    </span>
    {text}
  </p>
);

// The photo and price card come from the first featured package
const HeroPackage = async () => {
  const item = (await getFeaturedPackages())?.[0];

  return (
    <div className="relative mx-auto w-full max-w-md">
      <Chip icon={HandCoins} text="Pay after the event" className="top-20 left-2 sm:-left-6" />
      <Chip icon={ReceiptText} text="Price shown before you book" className="top-44 right-2 sm:-right-6" />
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
      </div>
      <HeroPackage />
    </div>
  </section>
);
