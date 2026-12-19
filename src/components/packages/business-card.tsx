import Image from "next/image";

type BusinessCardProps = { name: string; description?: string; address?: string; image?: string };

// "Catered by": who prepares the food. Only public details are shown (no phone, no email).
export const BusinessCard = ({ name, description, address, image }: BusinessCardProps) => (
  <div className="rounded-panel border border-line bg-white p-6">
    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Catered by</p>

    <div className="mt-3 flex items-center gap-3">
      {image ? (
        <div className="relative size-12 shrink-0 overflow-hidden rounded-full">
          <Image src={image} alt="" fill sizes="48px" className="object-cover" />
        </div>
      ) : (
        // no logo: the first letter of the name on the brand gradient
        <div
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-linear-135/srgb from-emerald to-emerald-light text-lg font-bold text-white"
        >
          {name.charAt(0)}
        </div>
      )}
      <h2 className="heading-sans text-lg">{name}</h2>
    </div>

    {description && <p className="mt-3 text-sm text-ink-soft">{description}</p>}
    {address && (
      <p className="mt-3 text-sm text-muted-foreground">
        <span className="font-medium text-ink-soft">Address:</span> {address}
      </p>
    )}
  </div>
);
