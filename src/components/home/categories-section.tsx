import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/marketing/reveal";
import { SectionTitle } from "@/components/marketing/section-title";
import { getCategories } from "@/lib/packages";
import { cn } from "@/lib/utils";

// Popular categories. Each tile opens the packages page filtered to it.
export const CategoriesSection = async () => {
  const categories = await getCategories().catch(() => []);
  if (categories.length === 0) return null;

  return (
    <Reveal className="mx-auto w-full max-w-6xl px-6">
      <SectionTitle eyebrow="Popular categories" title="Whatever you are celebrating," accent="we have a table for it." />
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((category, index) => (
          <li key={category.id}>
            <Link href={`/packages?category=${category.slug}`} className="group block text-center">
              {/* Every other tile gets the arch of the design */}
              <span
                className={cn(
                  "relative block aspect-[3/4] overflow-hidden bg-linear-135/srgb from-emerald to-emerald-light",
                  index % 2 === 0 ? "rounded-arch" : "rounded-card",
                )}
              >
                {category.image && (
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 180px, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </span>
              <span className="mt-2 block font-semibold text-ink group-hover:text-emerald">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Reveal>
  );
};
