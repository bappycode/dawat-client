"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ListEmpty, ListError, ListPagination, ListSearch, ListSkeleton, ListTabs } from "@/components/dashboard/list-parts";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { fetchAllPackages } from "@/lib/admin-packages";
import { type StatusFilter, statusTabs } from "@/lib/manager-packages";
import { cn } from "@/lib/utils";
import { AdminPackageRow } from "./admin-package-row";

// Every manager's packages: status tabs, search, rows and paging
export const AdminPackageList = () => {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const q = useDebouncedValue(searchText.trim(), 400);

  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["admin-packages", status, q, page],
    queryFn: () => fetchAllPackages({ status, q, page }),
    placeholderData: keepPreviousData,
  });

  const items = data?.data ?? [];
  const meta = data?.meta;

  return (
    <section aria-label="Packages" className="space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ListTabs
          tabs={statusTabs}
          value={status}
          onChange={(next) => {
            setStatus(next);
            setPage(1);
          }}
        />
        <ListSearch
          label="Search by name"
          value={searchText}
          onChange={(value) => {
            setSearchText(value);
            setPage(1);
          }}
        />
      </div>

      {isPending ? (
        <ListSkeleton label="Loading packages" />
      ) : error ? (
        <ListError title="We could not load the packages" message={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        status !== "all" || q !== "" ? (
          <ListEmpty title="No packages match" text="Try another tab or a different search." />
        ) : (
          <ListEmpty title="No packages yet" text="They show up here once a manager adds one." />
        )
      ) : (
        <ul className={cn("space-y-3 transition-opacity", isFetching && "opacity-60")}>
          {items.map((item) => (
            <AdminPackageRow key={item.id} item={item} />
          ))}
        </ul>
      )}

      {meta && <ListPagination page={page} totalPages={meta.totalPages} total={meta.total} noun="packages" onPageChange={setPage} />}
    </section>
  );
};
