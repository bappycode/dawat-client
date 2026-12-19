import Image from "next/image";
import { menuCategories, type MenuItem } from "@/lib/packages";

// The menu, grouped by kind of dish (appetizers first, then main courses, and so on).
// A group with no dishes is left out.
export const PackageMenu = ({ items }: { items: MenuItem[] }) => (
  <div className="space-y-8">
    {menuCategories.map((group) => {
      const dishes = items.filter((item) => item.category === group.value);
      if (dishes.length === 0) return null;

      return (
        <div key={group.value}>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-copper uppercase">{group.label}</h3>
          <ul className="divide-y divide-line rounded-card border border-line bg-white">
            {dishes.map((dish) => (
              <li key={dish.name} className="flex items-start gap-4 p-4">
                {dish.image && (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={dish.image} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-ink">{dish.name}</p>
                  {dish.description && <p className="mt-0.5 text-sm text-ink-soft">{dish.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      );
    })}
  </div>
);
