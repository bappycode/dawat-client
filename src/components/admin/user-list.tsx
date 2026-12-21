"use client";

import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ListEmpty, ListError, ListPagination, ListSearch, ListSkeleton, ListTabs } from "@/components/dashboard/list-parts";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { fetchUsers, type UserRole, type UserStatusTab, userStatusTabs } from "@/lib/admin-users";
import { cn } from "@/lib/utils";
import { UserRow } from "./user-row";

// The managers or the customers: status tabs, search, rows and paging. The page says which role.
export const UserList = ({ role }: { role: UserRole }) => {
  const [status, setStatus] = useState<UserStatusTab>("all");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const search = useDebouncedValue(searchText.trim(), 400); // ask the API only after typing pauses

  const { data, error, isPending, isFetching, refetch } = useQuery({
    queryKey: ["admin-users", role, status, search, page],
    queryFn: () => fetchUsers({ role, status, search, page }),
    placeholderData: keepPreviousData,
  });

  const items = data?.data ?? [];
  const meta = data?.meta;
  const noun = `${role}s`;

  return (
    <section aria-label={noun} className="space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ListTabs
          tabs={userStatusTabs}
          value={status}
          onChange={(next) => {
            setStatus(next);
            setPage(1);
          }}
        />
        <ListSearch
          label="Search by name or email"
          value={searchText}
          onChange={(value) => {
            setSearchText(value);
            setPage(1);
          }}
        />
      </div>

      {isPending ? (
        <ListSkeleton label={`Loading ${noun}`} />
      ) : error ? (
        <ListError title={`We could not load the ${noun}`} message={error.message} onRetry={() => refetch()} />
      ) : items.length === 0 ? (
        status !== "all" || search !== "" ? (
          <ListEmpty title={`No ${noun} match`} text="Try another tab or a different search." />
        ) : (
          <ListEmpty title={`No ${noun} yet`} text="They show up here once they have an account." />
        )
      ) : (
        <ul className={cn("space-y-3 transition-opacity", isFetching && "opacity-60")}>
          {items.map((user) => (
            <UserRow key={user.id} user={user} />
          ))}
        </ul>
      )}

      {meta && <ListPagination page={page} totalPages={meta.totalPages} total={meta.total} noun={noun} onPageChange={setPage} />}
    </section>
  );
};
