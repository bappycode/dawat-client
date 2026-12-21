import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About us | Dawat Co", description: "What Dawat Co is and how booking catering works." };

const steps = [
  { title: "Choose a package", text: "Compare menus and prices per person, and read what other customers said." },
  { title: "Send your request", text: "Tell the caterer the date, place and number of guests. You see the total before you confirm." },
  { title: "The caterer confirms", text: "They accept or reject, and you can follow the progress from your dashboard." },
  { title: "Enjoy, then pay", text: "Pay by card after the event, then leave a review." },
];

const reasons = [
  { title: "Clear prices", text: "Every package shows its price per person and minimum guests." },
  { title: "Full menus", text: "You see every dish before you book." },
  { title: "Pay after the event", text: "No advance payment is taken." },
  { title: "Honest reviews", text: "Only a completed and paid booking can be reviewed." },
];

const Tiles = ({ items, numbered = false }: { items: typeof steps; numbered?: boolean }) => (
  <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {items.map((item, index) => (
      <li key={item.title} className="rounded-card border border-line bg-white p-5">
        {numbered && <span className="heading-serif text-4xl">{index + 1}</span>}
        <h3 className="heading-sans text-lg">{item.title}</h3>
        <p className="mt-2 text-sm text-ink-soft">{item.text}</p>
      </li>
    ))}
  </ul>
);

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
      <Tiles items={steps} numbered />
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
