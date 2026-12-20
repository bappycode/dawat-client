import Image from "next/image";
import { formatTaka } from "@/lib/format";

type PriceSummaryProps = {
  name: string;
  image?: string;
  businessName: string;
  pricePerPerson: number;
  guestCount: number; // can be NaN while the customer is typing
};

// The package, the sum and the total. Only a preview: the server works out the real total when you confirm.
export const PriceSummary = ({ name, image, businessName, pricePerPerson, guestCount }: PriceSummaryProps) => {
  const validGuests = Number.isInteger(guestCount) && guestCount > 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-card bg-linear-135/srgb from-emerald to-emerald-light">
          {image && <Image src={image} alt="" fill sizes="64px" className="object-cover" />}
        </div>
        <div className="min-w-0">
          <p className="truncate font-bold text-ink">{name}</p>
          <p className="truncate text-sm text-ink-soft">by {businessName}</p>
        </div>
      </div>

      <dl className="space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">Price per person</dt>
          <dd className="font-medium text-ink">{formatTaka(pricePerPerson)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-ink-soft">Guests</dt>
          <dd className="font-medium text-ink">{validGuests ? guestCount.toLocaleString("en-US") : "-"}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
          <dt className="font-bold text-ink">Total</dt>
          <dd aria-live="polite" className="heading-sans text-2xl">
            {validGuests ? formatTaka(pricePerPerson * guestCount) : "-"}
          </dd>
        </div>
      </dl>

      <p className="text-xs text-muted-foreground">
        The caterer must accept your booking first. You pay only after the event is completed.
      </p>
    </div>
  );
};
