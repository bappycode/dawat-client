"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// The small pieces the dashboard lists share: tabs, search, loading, empty, error and paging.

type Tab<T extends string> = { value: T; label: string };

// The status tabs above a list. The active one is highlighted.
export const ListTabs = <T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: readonly Tab<T>[];
  value: T;
  onChange: (value: T) => void;
}) => (
  <div role="tablist" aria-label="Filter by status" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        type="button"
        role="tab"
        aria-selected={value === tab.value}
        onClick={() => onChange(tab.value)}
        className={cn(
          "min-h-11 shrink-0 cursor-pointer rounded-full border-[1.5px] border-sand-line bg-white px-4 text-sm font-semibold text-ink outline-none transition-colors hover:bg-mint focus-visible:ring-3 focus-visible:ring-ring/40",
          value === tab.value && "btn-brand border-transparent text-white hover:bg-transparent",
        )}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

// Grey placeholder rows while the first page loads
export const ListSkeleton = ({ label }: { label: string }) => (
  <ul aria-label={label} className="space-y-3">
    {[1, 2, 3].map((n) => (
      <li key={n} className="h-24 animate-pulse rounded-card border border-line bg-white" />
    ))}
  </ul>
);

export const ListError = ({ title, message, onRetry }: { title: string; message: string; onRetry: () => void }) => (
  <div role="alert" className="rounded-card border border-line bg-white p-8 text-center">
    <p className="font-bold text-ink">{title}</p>
    <p className="mt-1 text-sm text-ink-soft">{message}</p>
    <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
      Try again
    </Button>
  </div>
);

type ListPaginationProps = {
  page: number;
  totalPages: number;
  total: number;
  noun: string; // "bookings", "payments"
  onPageChange: (page: number) => void;
};

// Previous / Next with "Page 2 of 5 · 42 bookings". Not shown when everything fits on one page.
export const ListPagination = ({ page, totalPages, total, noun, onPageChange }: ListPaginationProps) =>
  totalPages > 1 && (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-3 pt-2">
      <Button variant="outline" size="sm" className="max-md:h-11" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        Previous
      </Button>
      <p className="text-sm text-ink-soft">
        Page {page} of {totalPages} · {total} {noun}
      </p>
      <Button variant="outline" size="sm" className="max-md:h-11" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </Button>
    </nav>
  );

// The search box beside the tabs
export const ListSearch = ({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) => (
  <div className="relative md:w-72">
    <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
    <Input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={label} aria-label={label} className="pl-10" />
  </div>
);

// Shown instead of the rows when there is nothing to list
export const ListEmpty = ({ title, text }: { title: string; text: string }) => (
  <div className="rounded-card border border-dashed border-sand-line bg-white p-10 text-center">
    <p className="font-bold text-ink">{title}</p>
    <p className="mt-1 text-sm text-ink-soft">{text}</p>
  </div>
);
