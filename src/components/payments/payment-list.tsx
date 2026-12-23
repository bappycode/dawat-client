"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ListError, ListPagination, ListSkeleton, ListTabs } from "@/components/dashboard/list-parts";
import { fetchMyPayments, type PaymentTab, paymentTabs } from "@/lib/payments";
import { cn } from "@/lib/utils";
import { PaymentRow } from "./payment-row";

type PaymentListProps = { role: "customer" | "manager" | "admin" };

// The payments history of every dashboard: status tabs, rows and paging.
// The API decides what each role gets (own payments, or all of them for an admin), so they share this component.
export const PaymentList = ({ role }: PaymentListProps) => {
  const [status, setStatus] = useState<PaymentTab>("all");
  const [page, setPage] = useState(1);

  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["my-payments", role, status, page],
    queryFn: () => fetchMyPayments({ status, page }),
    placeholderData: keepPreviousData, // old rows stay on screen while the next page loads
  });

  const changeStatus = (next: PaymentTab) => {
    setStatus(next);
    setPage(1);
  };

  const items = data?.data ?? [];
  const meta = data?.meta;
  const isFiltered = status !== "all";

  return (
    <section aria-label="Payments" className="space-y-5">
      <ListTabs tabs={paymentTabs} value={status} onChange={changeStatus} />

      {isPending ? (
        <ListSkeleton label="Loading payments" />
      ) : error ? (
        <ListError title="We could not load your payments" message={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        <div className="rounded-card border border-dashed border-sand-line bg-white p-10 text-center">
          <p className="font-bold text-ink">{isFiltered ? "No payments in this tab" : "No payments yet"}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {isFiltered
              ? "Try another tab."
              : role === "customer"
                ? "After your event is completed, you pay from the booking page. Your payments show up here."
                : "When a customer pays for a completed event, it shows up here."}
          </p>
        </div>
      ) : (
        <ul className={cn("space-y-3 transition-opacity", isFetching && "opacity-60")}>
          {items.map((item) => (
            <PaymentRow key={item.id} item={item} href={
                role === "customer"
                  ? `/dashboard/customer/bookings/${item.bookingId}`
                  : `/dashboard/${role}/${role === "admin" ? "transactions" : "payments"}/${item.id}`
              } />
          ))}
        </ul>
      )}

      {meta && <ListPagination page={page} totalPages={meta.totalPages} total={meta.total} noun="payments" onPageChange={setPage} />}
    </section>
  );
};
