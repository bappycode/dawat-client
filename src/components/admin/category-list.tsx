"use client";

import { useQuery } from "@tanstack/react-query";
import { ListEmpty, ListError, ListSkeleton } from "@/components/dashboard/list-parts";
import { fetchAllCategories } from "@/lib/admin-categories";
import { CategoryRow } from "./category-row";

// There are only a handful of categories, so no tabs, search or paging
export const CategoryList = () => {
  const { data, error, isPending, refetch } = useQuery({ queryKey: ["admin-categories"], queryFn: fetchAllCategories });

  if (isPending) {
    return <ListSkeleton label="Loading categories" />;
  }
  if (error) {
    return <ListError title="We could not load the categories" message={error.message} onRetry={() => refetch()} />;
  }
  if (data.length === 0) {
    return <ListEmpty title="No categories yet" text="Add the first one with the button above." />;
  }

  return (
    <ul aria-label="Categories" className="space-y-3">
      {data.map((category) => (
        <CategoryRow key={category.id} category={category} />
      ))}
    </ul>
  );
};
