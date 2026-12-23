"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { BookingRow } from "@/components/bookings/booking-row";
import { ListEmpty, ListError, ListPagination, ListSkeleton } from "@/components/dashboard/list-parts";
import { fetchAdminBookings } from "@/lib/bookings";

// The bookings made on one manager's packages. Each row opens the admin's booking page.
export const ManagerBookings = ({ managerId }: { managerId: string }) => {
  const [page, setPage] = useState(1);

  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["admin-bookings", "manager", managerId, page],
    queryFn: () =>
      fetchAdminBookings({ status: "all", search: "", manager: managerId, paymentStatus: "all", eventFrom: "", eventTo: "", page }),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <ListSkeleton label="Loading bookings" />;
  if (error) return <ListError title="We could not load the bookings" message={error.message} onRetry={() => refetch()} />;
  if (data.data.length === 0) return <ListEmpty title="No bookings yet" text="No customer has booked this manager." />;

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {data.data.map((item) => (
          <BookingRow key={item.id} item={item} href={`/dashboard/admin/bookings/${item.id}`} />
        ))}
      </ul>
      <ListPagination page={page} totalPages={data.meta.totalPages} total={data.meta.total} noun="bookings" onPageChange={setPage} />
    </div>
  );
};
