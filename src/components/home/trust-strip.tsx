import { trustPoints } from "@/lib/site-content";

// Four short promises under the hero, each with its own coloured icon
const iconColors = ["bg-mint text-emerald", "bg-saffron/30 text-copper-dark", "bg-sand text-emerald", "bg-copper-light/25 text-copper-dark"];

export const TrustStrip = () => (
  <ul className="mx-auto grid w-full max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
    {trustPoints.map(({ title, text, icon: Icon }, index) => (
      <li key={title} className="flex items-center gap-4 rounded-card border border-line bg-white p-4">
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${iconColors[index]}`}>
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <div>
          <p className="heading-sans text-[15px]">{title}</p>
          <p className="text-[13px] text-ink-soft">{text}</p>
        </div>
      </li>
    ))}
  </ul>
);
