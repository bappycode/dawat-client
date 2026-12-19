import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatTaka } from "@/lib/format";

type PackageBookingCardProps = { id: string; pricePerPerson: number; minGuests: number };

// The price and the Book button. The booking page itself comes in a later spec.
export const PackageBookingCard = ({ id, pricePerPerson, minGuests }: PackageBookingCardProps) => (
  <div className="rounded-panel border border-line bg-white p-6">
    <p>
      <span className="heading-sans text-3xl">{formatTaka(pricePerPerson)}</span>
      <span className="text-muted-foreground"> / person</span>
    </p>
    <p className="mt-1 text-sm text-ink-soft">Minimum {minGuests} guests</p>

    <Button asChild variant="action" size="lg" className="mt-5 w-full">
      <Link href={`/packages/${id}/book`}>Book this package</Link>
    </Button>

    <p className="mt-3 text-center text-xs text-muted-foreground">
      You choose the number of guests when you book, and see the total before you confirm.
    </p>
  </div>
);
