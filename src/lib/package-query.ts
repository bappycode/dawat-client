// The packages page keeps all its filters in the URL: /packages?q=biryani&category=wedding&page=2
// This file turns that URL into a clean query object, and a query object back into a URL.
// The same text works as the API query, so the page never sends junk to the API.

export const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

export type PackageQuery = {
  q: string; // search text, "" means no search
  category: string; // a category slug, "" means all
  minPrice: number | null; // null means no limit
  maxPrice: number | null;
  sort: SortValue;
  page: number;
};

// What Next.js gives a page for its query string
type RawParams = Record<string, string | string[] | undefined>;

// "500" -> 500. Anything that is not a whole number of 0 or more (empty, "abc", "-5", "1.5") -> null.
export const toWholeNumber = (text: string | undefined) => {
  if (!text || text.trim() === "") return null;
  const number = Number(text);
  return Number.isSafeInteger(number) && number >= 0 ? number : null;
};

// ?q=a&q=b gives a list. We only use the first value.
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export const parsePackageQuery = (params: RawParams): PackageQuery => {
  const sort = sortOptions.find((option) => option.value === first(params.sort))?.value ?? "newest";
  let minPrice = toWholeNumber(first(params.minPrice));
  let maxPrice = toWholeNumber(first(params.maxPrice));

  // A min above the max would be refused by the API, so swap them
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  return {
    q: (first(params.q) ?? "").trim().slice(0, 100),
    category: (first(params.category) ?? "").trim().toLowerCase(),
    minPrice,
    maxPrice,
    sort,
    page: Math.max(toWholeNumber(first(params.page)) ?? 1, 1),
  };
};

// A query object -> "?q=biryani&page=2". Values that are just the default are left out,
// so the plain /packages page has a plain URL. `changes` lets you tweak a few values on the way.
export const toQueryString = (query: PackageQuery, changes: Partial<PackageQuery> = {}) => {
  const next = { ...query, ...changes };
  const params = new URLSearchParams();

  if (next.q) params.set("q", next.q);
  if (next.category) params.set("category", next.category);
  if (next.minPrice !== null) params.set("minPrice", String(next.minPrice));
  if (next.maxPrice !== null) params.set("maxPrice", String(next.maxPrice));
  if (next.sort !== "newest") params.set("sort", next.sort);
  if (next.page > 1) params.set("page", String(next.page));

  const text = params.toString();
  return text ? `?${text}` : "";
};

// True when the visitor has narrowed the list (sorting does not count as a filter)
export const hasActiveFilters = (query: PackageQuery) =>
  query.q !== "" || query.category !== "" || query.minPrice !== null || query.maxPrice !== null;
