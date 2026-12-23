"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { BookingRow } from "@/components/bookings/booking-row";
import { ListEmpty, ListError, ListPagination, ListSkeleton, ListTabs } from "@/components/dashboard/list-parts";
import { FormField } from "@/components/forms/form-field";
import { FormSelect } from "@/components/forms/form-select";
import { Button } from "@/components/ui/button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { fetchUsers } from "@/lib/admin-users";
import { type AdminBookingFilters, bookingTabs, fetchAdminBookings, paymentFilterOptions } from "@/lib/bookings";
import { cn } from "@/lib/utils";

// What the boxes hold at the start, and what "Clear filters" goes back to
const noFilters: AdminBookingFilters = { status: "all", search: "", manager: "", paymentStatus: "all", issue: "all", eventFrom: "", eventTo: "", page: 1 };

// The admin's list of every booking: status tabs, the filter boxes, rows and paging.
// Each row opens the booking's details page.
export const AdminBookingList = () => {
  const [filters, setFilters] = useState(noFilters);
  const search = useDebouncedValue(filters.search.trim(), 400); // ask the API only after typing pauses

  // Any change to a filter goes back to page 1
  const change = (changes: Partial<AdminBookingFilters>) => setFilters((current) => ({ ...current, page: 1, ...changes }));

  // The caterers for the dropdown. Fifty is the most the API sends in one page.
  const { data: managers } = useQuery({
    queryKey: ["admin-users", "manager-options"],
    queryFn: () => fetchUsers({ role: "manager", status: "all", search: "", page: 1, limit: 50 }),
    staleTime: 5 * 60 * 1000,
  });

  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["admin-bookings", { ...filters, search }],
    queryFn: () => fetchAdminBookings({ ...filters, search }),
    placeholderData: keepPreviousData,
  });

  const items = data?.data ?? [];
  const meta = data?.meta;
  const hasFilters = JSON.stringify({ ...filters, page: 1 }) !== JSON.stringify(noFilters);

  return (
    <section aria-label="Bookings" className="space-y-5">
      <ListTabs tabs={bookingTabs} value={filters.status} onChange={(status) => change({ status })} />

      <div className="grid gap-4 rounded-panel border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <FormField
          id="booking-search"
          label="Customer name"
          type="search"
          placeholder="Search by customer name"
          value={filters.search}
          onChange={(event) => change({ search: event.target.value })}
        />
        <FormSelect id="booking-manager" label="Caterer" value={filters.manager} onChange={(event) => change({ manager: event.target.value })}>
          <option value="">All caterers</option>
          {managers?.data.map((manager) => (
            <option key={manager.id} value={manager.id}>
              {manager.businessName ?? manager.name}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          id="booking-payment"
          label="Payment"
          value={filters.paymentStatus}
          onChange={(event) => change({ paymentStatus: event.target.value as AdminBookingFilters["paymentStatus"] })}
        >
          {paymentFilterOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </FormSelect>
        <FormSelect
          id="booking-issue"
          label="Reported issues"
          value={filters.issue}
          onChange={(event) => change({ issue: event.target.value as AdminBookingFilters["issue"] })}
        >
          <option value="all">All bookings</option>
          <option value="open">Open issues</option>
          <option value="resolved">Resolved issues</option>
        </FormSelect>
        <FormField
          id="booking-from"
          label="Event from"
          type="date"
          value={filters.eventFrom}
          max={filters.eventTo || undefined}
          onChange={(event) => change({ eventFrom: event.target.value })}
        />
        <FormField
          id="booking-to"
          label="Event to"
          type="date"
          value={filters.eventTo}
          min={filters.eventFrom || undefined}
          onChange={(event) => change({ eventTo: event.target.value })}
        />
        {hasFilters && (
          <div className="flex items-end">
            <Button type="button" variant="outline" className="max-md:h-11" onClick={() => setFilters(noFilters)}>
              Clear filters
            </Button>
          </div>
        )}
      </div>

      {isPending ? (
        <ListSkeleton label="Loading bookings" />
      ) : error ? (
        <ListError title="We could not load the bookings" message={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        hasFilters ? (
          <ListEmpty title="No bookings match" text="Try other filters, or clear them." />
        ) : (
          <ListEmpty title="No bookings yet" text="When a customer books a package, it shows up here." />
        )
      ) : (
        <ul className={cn("space-y-3 transition-opacity", isFetching && "opacity-60")}>
          {items.map((item) => (
            <BookingRow key={item.id} item={item} href={`/dashboard/admin/bookings/${item.id}`} />
          ))}
        </ul>
      )}

      {meta && <ListPagination page={filters.page} totalPages={meta.totalPages} total={meta.total} noun="bookings" onPageChange={(page) => setFilters((current) => ({ ...current, page }))} />}
    </section>
  );
};
