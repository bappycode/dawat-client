// Sideways bars with a name and a number, for comparing a few things
export const BarList = ({ items, empty }: { items: { label: string; value: number }[]; empty: string }) => {
  if (items.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;

  const max = Math.max(1, ...items.map((item) => item.value));

  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`}>
          <div className="flex justify-between gap-3 text-sm">
            <span className="truncate text-ink-soft">{item.label}</span>
            <b className="text-ink">{item.value}</b>
          </div>
          <div aria-hidden className="mt-1 h-2 rounded-full bg-mint">
            <div className="h-full rounded-full bg-emerald" style={{ width: `${(item.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
};
