"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  sortOptions,
  toQueryString,
  toWholeNumber,
  type PackageQuery,
  type SortValue,
} from "@/lib/package-query";
import type { CategoryItem } from "@/lib/packages";

const WAIT_AFTER_TYPING_MS = 400;

// Same look as our Input, for the dropdowns
const selectClass =
  "h-11 w-full rounded-full border-[1.5px] border-sand-line bg-white px-[18px] text-sm text-ink outline-none transition-colors focus-visible:border-emerald-light focus-visible:ring-3 focus-visible:ring-ring/30";

// What is in the boxes right now. Everything is text here, because that is what a box holds.
type Fields = { q: string; category: string; minPrice: string; maxPrice: string; sort: SortValue };

const fieldsFromQuery = (query: PackageQuery): Fields => ({
  q: query.q,
  category: query.category,
  minPrice: query.minPrice === null ? "" : String(query.minPrice),
  maxPrice: query.maxPrice === null ? "" : String(query.maxPrice),
  sort: query.sort,
});

// The boxes -> a clean query. Changing a filter always goes back to page 1.
const queryFromFields = (fields: Fields): PackageQuery => ({
  q: fields.q.trim(),
  category: fields.category,
  minPrice: toWholeNumber(fields.minPrice),
  maxPrice: toWholeNumber(fields.maxPrice),
  sort: fields.sort,
  page: 1,
});

const Field = ({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) => (
  <div className="space-y-1.5">
    <label htmlFor={htmlFor} className="block pl-1 text-xs font-semibold text-ink-soft">
      {label}
    </label>
    {children}
  </div>
);

// The only client component of the packages page (it needs typing and clicks).
// The URL is the source of truth: every change updates the URL, and the server page
// reads the URL and shows the results. So refresh, shared links and the back button all work.
export const PackageFilters = ({ query, categories }: { query: PackageQuery; categories: CategoryItem[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [isUpdating, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [fields, setFields] = useState(() => fieldsFromQuery(query));

  // The URL as this component sees it (page left out: changing page does not change the boxes)
  const urlKey = toQueryString(query, { page: 1 });
  const [seenKey, setSeenKey] = useState(urlKey); // the URL we looked at last time
  const [sentKey, setSentKey] = useState(urlKey); // the URL we asked for last time

  // The URL changed. If we asked for it, the boxes are already right.
  // If not (back button, a shared link), copy the URL into the boxes.
  if (urlKey !== seenKey) {
    setSeenKey(urlKey);
    if (urlKey !== sentKey) {
      setFields(fieldsFromQuery(query));
      setSentKey(urlKey);
    }
  }

  // Leaving the page with a timer still running must not change the URL afterwards
  useEffect(() => () => clearTimeout(timer.current), []);

  const priceRangeIsWrong =
    toWholeNumber(fields.minPrice) !== null &&
    toWholeNumber(fields.maxPrice) !== null &&
    Number(fields.minPrice) > Number(fields.maxPrice);

  // Puts the boxes into the URL. The server page then shows the new results.
  const sendToUrl = (next: Fields) => {
    const nextQuery = queryFromFields(next);
    if (nextQuery.minPrice !== null && nextQuery.maxPrice !== null && nextQuery.minPrice > nextQuery.maxPrice) {
      return; // wait until the range makes sense
    }
    setSentKey(toQueryString(nextQuery));
    startTransition(() => router.push(`${pathname}${toQueryString(nextQuery)}`, { scroll: false }));
  };

  // Typing: wait until the visitor stops for a moment, so we do not ask the API on every key
  const changeText = (name: "q" | "minPrice" | "maxPrice", value: string) => {
    const next = { ...fields, [name]: value };
    setFields(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => sendToUrl(next), WAIT_AFTER_TYPING_MS);
  };

  // Picking from a dropdown: update at once
  const changeSelect = (name: "category" | "sort", value: string) => {
    const next = { ...fields, [name]: value };
    setFields(next);
    clearTimeout(timer.current);
    sendToUrl(next);
  };

  const clearFilters = () => {
    const next: Fields = { q: "", category: "", minPrice: "", maxPrice: "", sort: fields.sort }; // sorting stays
    setFields(next);
    clearTimeout(timer.current);
    sendToUrl(next);
  };

  const canClear = fields.q !== "" || fields.category !== "" || fields.minPrice !== "" || fields.maxPrice !== "";
  const categoryIsKnown = fields.category === "" || categories.some((category) => category.slug === fields.category);

  return (
    <div className="mb-8 space-y-4 rounded-panel border border-line bg-white p-5">
      <Input
        type="search"
        aria-label="Search packages"
        placeholder="Search packages, for example biryani"
        maxLength={100}
        value={fields.q}
        onChange={(event) => changeText("q", event.target.value)}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Category" htmlFor="filter-category">
          <select
            id="filter-category"
            className={selectClass}
            value={fields.category}
            onChange={(event) => changeSelect("category", event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name} ({category.packageCount})
              </option>
            ))}
            {/* a category typed into the URL that does not exist: still show what is being asked for */}
            {!categoryIsKnown && <option value={fields.category}>{fields.category}</option>}
          </select>
        </Field>

        <Field label="Lowest price (৳ per person)" htmlFor="filter-min">
          <Input
            id="filter-min"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            placeholder="Any"
            value={fields.minPrice}
            aria-invalid={priceRangeIsWrong}
            onChange={(event) => changeText("minPrice", event.target.value)}
          />
        </Field>

        <Field label="Highest price (৳ per person)" htmlFor="filter-max">
          <Input
            id="filter-max"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            placeholder="Any"
            value={fields.maxPrice}
            aria-invalid={priceRangeIsWrong}
            onChange={(event) => changeText("maxPrice", event.target.value)}
          />
        </Field>

        <Field label="Sort by" htmlFor="filter-sort">
          <select
            id="filter-sort"
            className={selectClass}
            value={fields.sort}
            onChange={(event) => changeSelect("sort", event.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* this row only appears when it has something to say or a button to show */}
      {(canClear || priceRangeIsWrong || isUpdating) && (
        <div className="flex min-h-9 flex-wrap items-center justify-between gap-3">
          <p className="text-sm" aria-live="polite">
            {priceRangeIsWrong ? (
              <span role="alert" className="text-danger">
                The lowest price is higher than the highest price.
              </span>
            ) : isUpdating ? (
              <span className="text-muted-foreground">Updating…</span>
            ) : null}
          </p>

          {canClear && (
            <Button type="button" variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
