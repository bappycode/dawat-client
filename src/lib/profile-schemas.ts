import { z } from "zod";

// Rules for the profile forms. They match the API's rules (the API checks everything again).
// An empty box is allowed for the optional fields: the API removes the saved value.
const optionalText = (label: string, max: number) =>
  z.string().trim().max(max, `${label} must be ${max} characters or less`);

const phoneSchema = z
  .string()
  .trim()
  .refine((value) => value === "" || /^\+?[\d\s-]{7,20}$/.test(value), "Phone must be 7 to 20 characters: digits, spaces, + or -");

export const businessProfileSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Business name must be at least 2 characters")
    .max(100, "Business name must be 100 characters or less"),
  description: optionalText("Description", 1000),
  phone: phoneSchema,
  address: optionalText("Address", 200),
  image: z.string().optional(), // the link of the business photo, filled in by the photo picker (not typed)
});

export const personalDetailsSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100, "Name must be 100 characters or less"),
  phone: phoneSchema,
});

export type BusinessProfileValues = z.infer<typeof businessProfileSchema>;
export type PersonalDetailsValues = z.infer<typeof personalDetailsSchema>;
