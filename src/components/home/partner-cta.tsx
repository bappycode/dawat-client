import Link from "next/link";
import { Reveal } from "@/components/marketing/reveal";
import { Button } from "@/components/ui/button";

export const PartnerCta = () => (
  <Reveal className="mx-auto w-full max-w-6xl px-6">
    <div className="rounded-panel bg-linear-135/srgb from-emerald-darkest via-emerald to-emerald-light p-8 text-white sm:p-12">
      <h2 className="font-extrabold tracking-tight">
        <span className="block text-3xl">Run a catering business?</span>
        <span className="block font-serif text-4xl font-normal italic text-saffron sm:text-5xl">List your packages here.</span>
      </h2>
      <p className="mt-4 max-w-xl text-mint">
        Manage booking requests, track every event, and get paid once your event is delivered.
      </p>
      <Button asChild variant="action" size="lg" className="mt-6">
        <Link href="/contact">Become a catering partner</Link>
      </Button>
    </div>
  </Reveal>
);
