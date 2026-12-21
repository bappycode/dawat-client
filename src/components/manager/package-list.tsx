"use client";

import Link from "next/link";
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { fetchMyPackages, statusTabs, type StatusFilter } from "@/lib/manager-packages";
import { cn } from "@/lib/utils";
import { PackageRow } from "./package-row";


// A few grey bars while the first page loads
const ListSkeleton = () => (
  <ul aria-label="Loading packages" className="space-y-3">
    {[1, 2, 3].map((n) => (
      <li key={n} className="h-24 animate-pulse rounded-card border border-line bg-white" />
    ))}
  </ul>
);

// The manager's package list: tabs, search, rows and paging. The data comes from TanStack Query.
export const PackageList = () => {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);

  const q = useDebouncedValue(searchText.trim(), 400); // ask the API only after typing pauses

  // The query key lists everything the answer depends on. Change any of them and the list is fetched again.
  // keepPreviousData keeps the old rows on screen while the next ones load, so the list does not flash empty.
  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["my-packages", status, q, page],
    queryFn: () => fetchMyPackages({ status, q, page }),
    placeholderData: keepPreviousData,
  });

  const changeStatus = (next: StatusFilter) => {
    setStatus(next);
    setPage(1);
  };

  const items = data?.data ?? [];
  const meta = data?.meta;
  const isFiltered = status !== "all" || q !== "";

  return (
    <section aria-label="Your packages" className="space-y-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div role="tablist" aria-label="Filter by status" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={status === tab.value}
              onClick={() => changeStatus(tab.value)}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer rounded-full border-[1.5px] border-sand-line bg-white px-4 text-sm font-semibold text-ink outline-none transition-colors hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40",
                status === tab.value && "btn-brand border-transparent text-white hover:bg-transparent",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value);
              setPage(1);
            }}
            placeholder="Search by name"
            aria-label="Search your packages by name"
            className="pl-10"
          />
        </div>
      </div>

      {isPending ? (
        <ListSkeleton />
      ) : error ? (
        <div role="alert" className="rounded-card border border-line bg-white p-8 text-center">
          <p className="font-bold text-ink">We could not load your packages</p>
          <p className="mt-1 text-sm text-ink-soft">{error.message}</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-card border border-dashed border-sand-line bg-white p-10 text-center">
          <p className="font-bold text-ink">{isFiltered ? "No packages match" : "No packages yet"}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {isFiltered ? "Try another tab or a different search." : "Add your first package to start getting bookings."}
          </p>
          {!isFiltered && (
            <Button asChild variant="action" className="mt-5">
              <Link href="/dashboard/manager/packages?new=1" scroll={false}>
                Add a package
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <ul className={cn("space-y-3 transition-opacity", isFetching && "opacity-60")}>
          {items.map((item) => (
            <PackageRow
              key={item.id}
              item={item}
              onDeleted={() => items.length === 1 && page > 1 && setPage(page - 1)}
            />
          ))}
        </ul>
      )}

      {meta && meta.totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-between gap-3 pt-2">
          <Button variant="outline" size="sm" className="max-md:h-11" disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <p className="text-sm text-ink-soft">
            Page {meta.page} of {meta.totalPages} · {meta.total} packages
          </p>
          <Button variant="outline" size="sm" className="max-md:h-11" disabled={page >= meta.totalPages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </nav>
      )}
    </section>
  );
};
