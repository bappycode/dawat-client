"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ListEmpty, ListError, ListPagination, ListSkeleton } from "@/components/dashboard/list-parts";
import { fetchAllPackages } from "@/lib/admin-packages";
import { AdminPackageRow } from "./admin-package-row";

// The packages of one manager, with the same hide and restore buttons as the admin's packages page
export const ManagerPackages = ({ managerId }: { managerId: string }) => {
  const [page, setPage] = useState(1);

  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["admin-packages", "manager", managerId, page],
    queryFn: () => fetchAllPackages({ status: "all", q: "", page, manager: managerId }),
    placeholderData: keepPreviousData,
  });

  if (isPending) return <ListSkeleton label="Loading packages" />;
  if (error) return <ListError title="We could not load the packages" message={error.message} onRetry={() => refetch()} />;
  if (data.data.length === 0) return <ListEmpty title="No packages yet" text="This manager has not created a package." />;

  return (
    <div className="space-y-3">
      <ul className="space-y-3">
        {data.data.map((item) => (
          <AdminPackageRow key={item.id} item={item} />
        ))}
      </ul>
      <ListPagination page={page} totalPages={data.meta.totalPages} total={data.meta.total} noun="packages" onPageChange={setPage} />
    </div>
  );
};
