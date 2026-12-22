type SectionTitleProps = {
  title: string;
  accent: string;
  eyebrow?: string; // a small label above the heading
};

// The two-part heading of the design: bold words, then a serif italic phrase
export const SectionTitle = ({ title, accent, eyebrow }: SectionTitleProps) => (
  <div>
    {eyebrow && (
      <p className="mb-3 w-fit rounded-full bg-mint px-3 py-1 text-xs font-bold tracking-widest text-emerald uppercase">{eyebrow}</p>
    )}
    <h2 className="heading-sans text-3xl sm:text-4xl">
      {title} <span className="heading-serif text-4xl sm:text-5xl">{accent}</span>
    </h2>
  </div>
);
