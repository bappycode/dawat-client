type TilesProps = {
  items: { title: string; text: string }[];
  numbered?: boolean; // for steps that happen in order
};

// A row of small text cards, used by the home and about pages
export const Tiles = ({ items, numbered = false }: TilesProps) => (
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
