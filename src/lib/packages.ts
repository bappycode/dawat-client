import { cache } from "react";
import { apiFetch, apiFetchWithMeta } from "@/lib/api-client";

// One card in the packages list (this is what GET /packages sends for each package)
export type PackageListItem = {
  id: string;
  name: string;
  shortDescription: string;
  coverImage: string | null; // a package can have no photo
  pricePerPerson: number;
  minGuests: number;
  category: { id: string; name: string; slug: string };
  business: { name: string };
};

export type ListMeta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

// The kinds of dishes, in the order a meal is served (same names as the API)
export const menuCategories = [
  { value: "appetizer", label: "Appetizers" },
  { value: "main_course", label: "Main courses" },
  { value: "side", label: "Sides" },
  { value: "dessert", label: "Desserts" },
  { value: "beverage", label: "Beverages" },
  { value: "other", label: "Other" },
] as const;

export type MenuCategory = (typeof menuCategories)[number]["value"];

export type MenuItem = {
  name: string;
  description?: string;
  category: MenuCategory;
  image?: string;
};

// One package with everything, as GET /packages/:id sends it
export type PackageDetails = {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  images: string[]; // can be empty
  pricePerPerson: number;
  minGuests: number;
  additionalInfo?: string;
  category: { id: string; name: string; slug: string };
  menuItems: MenuItem[];
  business: { name: string; description?: string; address?: string; image?: string };
  createdAt: string;
};

// `cache` makes the page and its title (generateMetadata) share ONE API call for the same id
export const getPackage = cache((id: string) => apiFetch<PackageDetails>(`/packages/${encodeURIComponent(id)}`));

// One category, as GET /categories sends it
export type CategoryItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  packageCount: number; // how many packages the public can see in it
};

export const getCategories = () => apiFetch<CategoryItem[]>("/categories");

// Asks the API for a page of packages. The API does the filtering and the cutting into pages.
export const getPackages = (query = "") =>
  apiFetchWithMeta<PackageListItem[], ListMeta>(`/packages${query}`);
