import type { ReactNode } from "react";

type ProfileSectionProps = {
  id: string;
  title: string;
  description: string;
  children: ReactNode; // the form
};

// A white card with a title, a short explanation and a form inside. The profile page uses it twice.
export const ProfileSection = ({ id, title, description, children }: ProfileSectionProps) => (
  <section aria-labelledby={id} className="rounded-panel border border-line bg-white p-6 sm:p-8">
    <h2 id={id} className="heading-sans text-xl">
      {title}
    </h2>
    <p className="mt-1 mb-6 text-sm text-ink-soft">{description}</p>
    {children}
  </section>
);
