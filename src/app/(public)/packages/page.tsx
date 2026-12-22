import type { Metadata } from "next";
import { PackagesBrowser } from "@/components/packages/packages-browser";

export const metadata: Metadata = { title: "Catering packages | Dawat Co" };

type PackagesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>; // the part of the URL after "?"
};

// If the API fails, the error.tsx next to this file is shown. While it loads, loading.tsx is shown.
const PackagesPage = ({ searchParams }: PackagesPageProps) => (
  <section className="mx-auto w-full max-w-6xl px-6 py-12">
    <h1 className="heading-sans text-4xl">
      Catering <span className="heading-serif text-5xl">packages</span>
    </h1>
    <PackagesBrowser searchParams={searchParams} basePath="/packages" />
  </section>
);

export default PackagesPage;
