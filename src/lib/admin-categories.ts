import { z } from "zod";
import { authFetch } from "@/lib/auth-fetch";

// One category as the admin sees it: also the switched-off ones
export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  packageCount: number;
};

// Rules for the category form. They match the API's rules (the API checks everything again).
export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must be 60 characters or less")
    .regex(/[a-z0-9]/i, "Name must contain English letters or numbers"),
  description: z.string().trim().max(300, "Description must be 300 characters or less"),
  isActive: z.boolean(),
});

export type CategoryValues = z.infer<typeof categorySchema>;

// An empty image means "no photo"
type CategoryBody = CategoryValues & { image: string };

export const fetchAllCategories = () => authFetch<AdminCategory[]>("/categories/manage");

export const createCategory = (body: CategoryBody) => authFetch<AdminCategory>("/categories", { method: "POST", body: JSON.stringify(body) });

export const updateCategory = (id: string, body: Partial<CategoryBody>) =>
  authFetch<AdminCategory>(`/categories/${id}`, { method: "PATCH", body: JSON.stringify(body) });

export const deleteCategory = (id: string) => authFetch<void>(`/categories/${id}`, { method: "DELETE" });
