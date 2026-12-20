import { authFetch } from "@/lib/auth-fetch";

// The same list as the API (event types a customer can choose from)
export const eventTypes = [
  { value: "wedding", label: "Wedding" },
  { value: "corporate", label: "Corporate event" },
  { value: "birthday", label: "Birthday" },
  { value: "outdoor", label: "Outdoor and BBQ" },
  { value: "family", label: "Family gathering" },
  { value: "other", label: "Other" },
] as const;

export type EventType = (typeof eventTypes)[number]["value"];

// What the booking form sends. There is no price or total here on purpose: the server works them out.
export type CreateBookingBody = {
  packageId: string;
  eventType: EventType;
  eventDate: string; // "2026-12-31"
  location: { address: string; city: string };
  guestCount: number;
  contactPhone: string;
  specialRequirements?: string;
};

// Sends a booking. Only for client components (it needs the sign-in token).
export const createBooking = (body: CreateBookingBody) =>
  authFetch<{ id: string }>("/bookings", { method: "POST", body: JSON.stringify(body) });
