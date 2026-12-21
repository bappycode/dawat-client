import Link from "next/link";
import { Dialog } from "radix-ui";
import { PackageCover } from "@/components/packages/package-cover";
import type { SuggestedPackage } from "@/lib/assistant";
import { formatTaka } from "@/lib/format";

// One suggested package. Pressing it opens the package page and closes the chat.
export const AssistantPackageCard = ({ item }: { item: SuggestedPackage }) => (
  <Dialog.Close asChild>
    <Link
      href={`/packages/${item.id}`}
      className="flex gap-3 rounded-2xl border border-line bg-white p-2.5 outline-none hover:border-emerald-light focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <PackageCover src={item.coverImage ?? undefined} alt="" sizes="72px" className="size-18 shrink-0 rounded-xl" />

      <span className="min-w-0 flex-1 text-xs text-muted-foreground">
        <span className="block truncate text-sm font-bold text-ink">{item.name}</span>
        <span className="block truncate">
          {item.categoryName} · {item.businessName}
        </span>
        <span className="mt-1 block text-ink">
          <span className="font-bold">{formatTaka(item.pricePerPerson)}</span> / person · min {item.minGuests}
        </span>
        {item.estimatedTotal !== null && (
          <span className="block font-semibold text-emerald">
            About {formatTaka(item.estimatedTotal)} for {item.guests} guests
          </span>
        )}
      </span>
    </Link>
  </Dialog.Close>
);
