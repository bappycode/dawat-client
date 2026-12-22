import type { LucideIcon } from "lucide-react";

type TilesProps = {
  items: { title: string; text: string; icon?: LucideIcon }[];
  numbered?: boolean; // for steps that happen in order
};

// Each card gets its own soft colour, taken in turn from the palette
const tints = ["bg-mint", "bg-saffron/25", "bg-emerald-light/20", "bg-copper-light/25", "bg-sand"];

// A row of small text cards, used by the home and about pages. Five cards share one row, four also do.
export const Tiles = ({ items, numbered = false }: TilesProps) => (
  <ul className={`mt-5 grid gap-4 sm:grid-cols-2 ${items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
    {items.map(({ title, text, icon: Icon }, index) => (
      <li key={title} className={`rounded-card p-5 ${tints[index % tints.length]}`}>
        {numbered && <span className="heading-serif text-5xl">{index + 1}</span>}
        {Icon && (
          <span className="flex size-11 items-center justify-center rounded-2xl bg-white text-emerald">
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
        <h3 className="heading-sans mt-2 text-lg">{title}</h3>
        <p className="mt-2 text-sm text-ink-soft">{text}</p>
      </li>
    ))}
  </ul>
);
