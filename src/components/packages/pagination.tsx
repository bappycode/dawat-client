import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { toQueryString, type PackageQuery } from "@/lib/package-query";

// Which page numbers to show: always the first, the last, and the pages around the current one.
// Page 7 of 20 -> [1, "gap", 6, 7, 8, "gap", 20]
const pageNumbersToShow = (current: number, total: number) => {
  const wanted = [1, current - 1, current, current + 1, total]
    .filter((page) => page >= 1 && page <= total)
    .filter((page, index, all) => all.indexOf(page) === index)
    .sort((a, b) => a - b);

  const items: (number | "gap")[] = [];
  wanted.forEach((page, index) => {
    if (index > 0 && page - wanted[index - 1] > 1) items.push("gap");
    items.push(page);
  });
  return items;
};

// Plain links (a server component, no JavaScript needed). Every link keeps the current filters.
type PaginationProps = { query: PackageQuery; totalPages: number; basePath: string }; // basePath: the page the links go to

export const Pagination = ({ query, totalPages, basePath }: PaginationProps) => {
  if (totalPages <= 1) return null;

  const hrefFor = (page: number) => `${basePath}${toQueryString(query, { page })}`;
  const arrowClass = buttonVariants({ variant: "outline", size: "sm" });
  const disabledClass = `${arrowClass} pointer-events-none opacity-50`;

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {query.page > 1 ? (
        <Link href={hrefFor(query.page - 1)} className={arrowClass} rel="prev">
          Previous
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          Previous
        </span>
      )}

      {pageNumbersToShow(query.page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="px-1 text-muted-foreground" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={hrefFor(item)}
            aria-label={`Page ${item}`}
            aria-current={item === query.page ? "page" : undefined}
            className={buttonVariants({ variant: item === query.page ? "default" : "outline", size: "icon-sm" })}
          >
            {item}
          </Link>
        ),
      )}

      {query.page < totalPages ? (
        <Link href={hrefFor(query.page + 1)} className={arrowClass} rel="next">
          Next
        </Link>
      ) : (
        <span className={disabledClass} aria-disabled="true">
          Next
        </span>
      )}
    </nav>
  );
};
