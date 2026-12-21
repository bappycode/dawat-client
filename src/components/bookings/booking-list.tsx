"use client";

import Link from "next/link";
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ListError, ListPagination, ListSkeleton, ListTabs } from "@/components/dashboard/list-parts";
import { Button } from "@/components/ui/button";
import { type BookingTab, bookingTabs, eventTabs, fetchMyBookings, managerBookingTabs } from "@/lib/bookings";
import { cn } from "@/lib/utils";
import { BookingRow } from "./booking-row";

type BookingListProps = {
  role: "customer" | "manager" | "admin";
  view?: "bookings" | "events"; // "events": only the manager's accepted bookings
};

// The bookings list of every dashboard: status tabs, rows and paging.
// The API decides what each role gets (own bookings, or all of them for an admin), so they share this component.
export const BookingList = ({ role, view = "bookings" }: BookingListProps) => {
  // A manager starts on "Pending" (the requests waiting for an answer), the others on "All"
  const isEvents = view === "events";
  const tabs = isEvents ? eventTabs : role === "manager" ? managerBookingTabs : bookingTabs;
  const [status, setStatus] = useState<BookingTab>(tabs[0].value);
  const [page, setPage] = useState(1);

  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["my-bookings", role, view, status, page],
    queryFn: () => fetchMyBookings({ status, page }),
    placeholderData: keepPreviousData, // old rows stay on screen while the next page loads
  });

  const changeStatus = (next: BookingTab) => {
    setStatus(next);
    setPage(1);
  };

  const items = data?.data ?? [];
  const meta = data?.meta;
  const isFiltered = status !== "all" && status !== "upcoming";
  const detailsPath = role === "admin" ? undefined : `/dashboard/${role}/bookings`; // no admin detail page yet

  return (
    <section aria-label="Bookings" className="space-y-5">
      <ListTabs tabs={tabs} value={status} onChange={changeStatus} />

      {isPending ? (
        <ListSkeleton label="Loading bookings" />
      ) : error ? (
        <ListError title="We could not load your bookings" message={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        <div className="rounded-card border border-dashed border-sand-line bg-white p-10 text-center">
          <p className="font-bold text-ink">{isFiltered ? "No bookings in this tab" : isEvents ? "No upcoming events" : "No bookings yet"}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {isFiltered
              ? "Try another tab."
              : isEvents
                ? "Bookings you accept show up here."
              : role === "customer"
                ? "Pick a package and book your first event."
                : role === "manager"
                  ? "When a customer books one of your packages, it shows up here."
                  : "When a customer books a package, it shows up here."}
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
            <BookingRow key={item.id} item={item} href={detailsPath && `${detailsPath}/${item.id}`} />
          ))}
        </ul>
      )}

      {meta && <ListPagination page={page} totalPages={meta.totalPages} total={meta.total} noun="bookings" onPageChange={setPage} />}
    </section>
  );
};
