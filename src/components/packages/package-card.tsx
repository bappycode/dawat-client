import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatTaka } from "@/lib/format";
import type { PackageListItem } from "@/lib/packages";

// One package in the list. The whole card is a link to the package's page.
export const PackageCard = ({ item }: { item: PackageListItem }) => (
  <Link
    href={`/packages/${item.id}`}
    className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow hover:shadow-[0_14px_36px_rgb(11_93_71/0.12)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
  >
    {/* 4:3 photo. With no photo, a green gradient takes its place. */}
    <div className="relative aspect-[4/3] overflow-hidden bg-linear-135/srgb from-emerald to-emerald-light">
      {item.coverImage && (
        <Image
          src={item.coverImage}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
      <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-emerald">
        {item.category.name}
      </span>
    </div>

    <div className="flex flex-1 flex-col gap-2 p-5">
      <h2 className="heading-sans text-lg">{item.name}</h2>
      <p className="line-clamp-2 text-sm text-ink-soft">{item.shortDescription}</p>

      {/* mt-auto pushes this to the bottom, so every card ends at the same height */}
      <div className="mt-auto flex items-end justify-between gap-3 pt-3">
        <div>
          <p>
            <span className="heading-sans text-xl">{formatTaka(item.pricePerPerson)}</span>
            <span className="text-sm text-muted-foreground"> / person</span>
          </p>
          <p className="text-xs text-muted-foreground">Min {item.minGuests} guests</p>
        </div>
        {/* Not a second link: the whole card is already one */}
        <span className="flex items-center gap-1 rounded-full bg-emerald px-3.5 py-1.5 text-[13px] font-semibold text-white transition-colors group-hover:bg-emerald-light">
          View details <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
      <p className="border-t border-line pt-3 text-xs text-muted-foreground">by {item.business.name}</p>
    </div>
  </Link>
);
