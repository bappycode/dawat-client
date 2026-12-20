import { z } from "zod";
import { eventTypes } from "@/lib/bookings";

const eventTypeValues = eventTypes.map((type) => type.value) as [string, ...string[]];

const requiredText = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters`)
    .max(max, `${label} must be ${max} characters or less`);

// The booking form rules. They match the API (which checks everything again).
// The package's minimum guests and the earliest date change from page to page, so this is a function.
export const createBookingSchema = (minGuests: number, earliestDate: string) =>
  z.object({
    eventType: z.enum(eventTypeValues, { error: "Choose the event type" }),
    eventDate: z
      .string()
      .min(1, "Choose the event date")
      .refine((value) => value >= earliestDate, "The event must be tomorrow or later"),
    address: requiredText("Street address", 5, 200),
    city: requiredText("City", 2, 60),
    guestCount: z
      .number({ error: "Enter the number of guests" })
      .int("Guests must be a whole number")
      .min(minGuests, `This package needs at least ${minGuests} guests`)
      .max(10_000, "Guests must be 10,000 or less"),
    contactPhone: z
      .string()
      .trim()
      .regex(/^\+?[\d\s-]{7,20}$/, "Phone must be 7 to 20 characters: digits, spaces, + or -"),
    specialRequirements: z.string().trim().max(1000, "Special requirements must be 1000 characters or less"),
  });

export type BookingFormValues = z.infer<ReturnType<typeof createBookingSchema>>;
