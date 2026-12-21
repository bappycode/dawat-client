// The two-part heading of the design: bold words, then a serif italic phrase
export const SectionTitle = ({ title, accent }: { title: string; accent: string }) => (
  <h2 className="heading-sans text-3xl sm:text-4xl">
    {title} <span className="heading-serif text-4xl sm:text-5xl">{accent}</span>
  </h2>
);
