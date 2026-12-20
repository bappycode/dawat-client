import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Manager dashboard | Dawat Co" };

// The first things a new manager should do. Bookings, revenue and charts arrive with later specs.
const steps = [
  {
    title: "Set up your business profile",
    text: "Customers see your business name, description and address on every package you publish.",
    href: "/dashboard/manager/profile",
    action: "Open profile",
  },
  {
    title: "Add your first package",
    text: "Describe the food, set a price per person and add photos. You can save it as a draft first.",
    href: "/dashboard/manager/packages?new=1",
    action: "Add a package",
  },
  {
    title: "Publish it",
    text: "Published packages appear on the public catering page right away. You can unpublish any time.",
    href: "/dashboard/manager/packages",
    action: "Your packages",
  },
];

const ManagerDashboardPage = () => (
  <>
    <PageHeading
      title="Dashboard"
      accent="overview"
      description="Your packages, bookings and revenue in one place."
      action={
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/dashboard/manager/bookings">View bookings</Link>
          </Button>
          <Button asChild variant="action">
            <Link href="/dashboard/manager/packages?new=1">Add a package</Link>
          </Button>
        </div>
      }
    />

    <section aria-labelledby="getting-started" className="rounded-panel border border-line bg-white p-6 sm:p-8">
      <h2 id="getting-started" className="heading-sans text-xl">
        Getting started
      </h2>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-3 rounded-card bg-cream p-5">
            <span className="flex size-8 items-center justify-center rounded-full bg-emerald text-sm font-bold text-white">
              {index + 1}
            </span>
            <h3 className="font-bold text-ink">{step.title}</h3>
            <p className="flex-1 text-sm text-ink-soft">{step.text}</p>
            <Button asChild variant="outline" size="sm" className="self-start">
              <Link href={step.href}>{step.action}</Link>
            </Button>
          </li>
        ))}
      </ol>
    </section>
  </>
);

export default ManagerDashboardPage;
