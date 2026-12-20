import { z } from "zod";

// Rules for the package form. They match the API's rules (the API checks everything again).
const text = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters`)
    .max(max, `${label} must be ${max} characters or less`);

// An empty box is fine for optional fields
const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, `${label} must be ${max} characters or less`);

// An empty number box gives NaN, which z.number() rejects, so the message below is what the person sees
const wholeNumber = (label: string, min: number, max: number) =>
  z
    .number({ error: `Enter ${label.toLowerCase()}` })
    .int(`${label} must be a whole number`)
    .min(min, `${label} must be ${min} or more`)
    .max(max, `${label} must be ${max.toLocaleString("en-US")} or less`);

const menuItemSchema = z.object({
  name: text("Menu item name", 2, 100),
  description: optionalText("Menu item description", 300),
  category: z.enum(["appetizer", "main_course", "side", "dessert", "beverage", "other"]),
  image: z.string().optional(), // a link, filled in by the photo picker
});

export const packageFormSchema = z.object({
  name: text("Name", 3, 100),
  shortDescription: text("Short description", 10, 200),
  description: text("Description", 20, 5000),
  categoryId: z.string().regex(/^[0-9a-f]{24}$/i, "Choose a category"),
  images: z.array(z.string()).max(6, "You can add up to 6 photos"), // the first one is the cover
  pricePerPerson: wholeNumber("Price per person", 1, 1_000_000),
  minGuests: wholeNumber("Minimum guests", 1, 10_000),
  menuItems: z.array(menuItemSchema).min(1, "Add at least one menu item").max(50, "A package can have up to 50 menu items"),
  additionalInfo: optionalText("Additional info", 2000),
});

export type PackageFormValues = z.infer<typeof packageFormSchema>;
export type MenuItemValues = z.infer<typeof menuItemSchema>;
