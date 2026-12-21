import { formatTaka } from "@/lib/format";

// Upright bars, one per month. The tallest month fills the chart and the others are drawn to scale.
export const ColumnChart = ({ items }: { items: { label: string; value: number }[] }) => {
  const max = Math.max(1, ...items.map((item) => item.value)); // at least 1, so we never divide by zero

  return (
    <ul className="flex h-52 items-stretch gap-2 sm:gap-4">
      {items.map((item) => (
        <li key={item.label} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2">
          <span className="truncate text-xs font-semibold text-ink">{formatTaka(item.value)}</span>
          <span
            aria-hidden
            className="w-full max-w-12 rounded-t-xl bg-linear-180/srgb from-emerald-light to-emerald"
            style={{ height: `${Math.max(2, (item.value / max) * 75)}%` }}
          />
          <span className="text-xs text-muted-foreground">{item.label}</span>
        </li>
      ))}
    </ul>
  );
};
