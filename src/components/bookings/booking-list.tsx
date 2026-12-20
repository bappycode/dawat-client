"use client";

import Link from "next/link";
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { type BookingTab, bookingTabs, fetchMyBookings, managerBookingTabs } from "@/lib/bookings";
import { cn } from "@/lib/utils";
import { BookingRow } from "./booking-row";

type BookingListProps = { role: "customer" | "manager" };

const ListSkeleton = () => (
  <ul aria-label="Loading bookings" className="space-y-3">
    {[1, 2, 3].map((n) => (
      <li key={n} className="h-24 animate-pulse rounded-card border border-line bg-white" />
    ))}
  </ul>
);

// The bookings list for a customer or a manager: status tabs, rows and paging.
// The API only ever sends the signed-in person's own bookings, so both roles share this component.
export const BookingList = ({ role }: BookingListProps) => {
  // A manager starts on "Pending" (the requests waiting for an answer), a customer on "All"
  const tabs = role === "manager" ? managerBookingTabs : bookingTabs;
  const [status, setStatus] = useState<BookingTab>(tabs[0].value);
  const [page, setPage] = useState(1);

  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["my-bookings", role, status, page],
    queryFn: () => fetchMyBookings({ status, page }),
    placeholderData: keepPreviousData, // old rows stay on screen while the next page loads
  });

  const changeStatus = (next: BookingTab) => {
    setStatus(next);
    setPage(1);
  };

  const items = data?.data ?? [];
  const meta = data?.meta;
  const isFiltered = status !== "all";
  const detailsPath = `/dashboard/${role}/bookings`;

  return (
    <section aria-label="Bookings" className="space-y-5">
      <div role="tablist" aria-label="Filter by status" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={status === tab.value}
            onClick={() => changeStatus(tab.value)}
            className={cn(
              "min-h-11 shrink-0 cursor-pointer rounded-full border-[1.5px] border-sand-line bg-white px-4 text-sm font-semibold text-ink outline-none transition-colors hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40",
              status === tab.value && "btn-brand border-transparent hover:bg-transparent",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isPending ? (
        <ListSkeleton />
      ) : error ? (
        <div role="alert" className="rounded-card border border-line bg-white p-8 text-center">
          <p className="font-bold text-ink">We could not load your bookings</p>
          <p className="mt-1 text-sm text-ink-soft">{error.message}</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-card border border-dashed border-sand-line bg-white p-10 text-center">
          <p className="font-bold text-ink">{isFiltered ? "No bookings in this tab" : "No bookings yet"}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {isFiltered
              ? "Try another tab."
              : role === "customer"
                ? "Pick a package and book your first event."
                : "When a customer books one of your packages, it shows up here."}
          </p>
          {!isFiltered && role === "customer" && (
            <Button asChild variant="action" className="mt-5">
              <Link href="/packages">Browse packages</Link>
            </Button>
          )}
        </div>
      ) : (
        <ul className={cn("space-y-3 transition-opacity", isFetching && "opacity-60")}>
          {items.map((item) => (
            <BookingRow key={item.id} item={item} href={`${detailsPath}/${item.id}`} />
          ))}
        </ul>
      )}

      {meta && meta.totalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center justify-between gap-3 pt-2">
          <Button variant="outline" size="sm" className="max-md:h-11" disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <p className="text-sm text-ink-soft">
            Page {meta.page} of {meta.totalPages} · {meta.total} bookings
          </p>
          <Button variant="outline" size="sm" className="max-md:h-11" disabled={page >= meta.totalPages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </nav>
      )}
    </section>
  );
};
