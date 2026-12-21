import { cn } from "@/lib/utils";

export type Stat = {
  label: string;
  value: string | number;
  note: string;
  highlight?: boolean; // true: needs attention, so it gets the warm background of the design
};

// The big numbers at the top of an overview
export const StatCards = ({ stats }: { stats: Stat[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
    {stats.map((stat) => (
      <li
        key={stat.label}
        className={cn(
          "rounded-card border border-line bg-white p-5",
          stat.highlight && "bg-linear-135/srgb from-sand to-sand-deep",
        )}
      >
        <p className="text-sm font-semibold text-ink-soft">{stat.label}</p>
        <p className="heading-sans mt-1 text-3xl">{stat.value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
      </li>
    ))}
  </ul>
);
