import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string; // the bold words
  accent: string; // the serif italic word that follows, like on the public pages
  description?: string;
  action?: ReactNode; // for example an "Add a package" button on the right
};

// The title at the top of every dashboard page
export const PageHeading = ({ title, accent, description, action }: PageHeadingProps) => (
  <header className="flex flex-wrap items-center justify-between gap-4">
    <div>
      <h1 className="heading-sans text-3xl sm:text-4xl">
        {title} <span className="heading-serif text-4xl sm:text-5xl">{accent}</span>
      </h1>
      {description && <p className="mt-1.5 text-muted-foreground">{description}</p>}
    </div>
    {action}
  </header>
);
