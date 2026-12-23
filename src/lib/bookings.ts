import { authFetch, authFetchWithMeta } from "@/lib/auth-fetch";
import type { MenuItem } from "@/lib/packages";
import type { MyReview } from "@/lib/reviews";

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

// ---------------------------------------------------------------------------
// Reading bookings (customers and managers use the same shapes)
// ---------------------------------------------------------------------------

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "preparation"
  | "in_progress"
  | "completed"
  | "rejected"
  | "cancelled";

export type PaymentStatus = "unpaid" | "pending" | "paid" | "failed" | "refunded";

export type BookingListMeta = { total: number; page: number; limit: number; totalPages: number };

// One row of a bookings list. A customer also gets businessName, a manager gets customerName, an admin both.
export type BookingListItem = {
  id: string;
  packageId: string;
  packageName: string;
  packageImage: string | null;
  eventType: EventType;
  eventDate: string;
  guestCount: number;
  totalAmount: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  awaitingPayment: boolean; // completed but not paid yet
  createdAt: string;
  businessName?: string;
  customerName?: string;
  issueStatus?: IssueStatus | null; // not sent to a manager
};

export type IssueStatus = "open" | "resolved";

// The whole booking, for the details page
export type BookingDetails = BookingListItem & {
  location: { address: string; city: string };
  contactPhone: string;
  specialRequirements?: string;
  pricePerPerson: number;
  snapshot: {
    name: string;
    image?: string;
    categoryName: string;
    pricePerPerson: number;
    minGuests: number;
    menuItems: MenuItem[];
  };
  statusHistory: { status: BookingStatus; at: string; note?: string }[];
  rejectionReason?: string;
  issue?: { message: string; reportedAt: string; status: IssueStatus; reply?: string; resolvedAt?: string };
  review: MyReview | null; // the customer's review, once written
  customer?: { name: string; phone: string }; // managers and admins
  business?: { name: string; phone?: string; address?: string }; // customers and admins
};

export const statusLabels: Record<BookingStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparation: "Preparation",
  in_progress: "In progress",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

// The tabs above a bookings list. "all" is not a real status: it means "no filter".
export const bookingTabs = [
  { value: "all", label: "All" },
  ...(["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"] as const).map((status) => ({
    value: status,
    label: statusLabels[status],
  })),
] as const;

// "upcoming" is not a status either: it means accepted and not yet completed
export type BookingTab = (typeof bookingTabs)[number]["value"] | "upcoming";

// The tabs of the manager's events page
export const eventTabs: { value: BookingTab; label: string }[] = [
  { value: "upcoming", label: "All upcoming" },
  ...(["confirmed", "preparation", "in_progress", "completed"] as const).map((status) => ({ value: status, label: statusLabels[status] })),
];

export const eventTypeLabel = (type: EventType) => eventTypes.find((item) => item.value === type)?.label ?? type;

export const bookingsPerPage = 10;

// The signed-in person's bookings (the API returns their own, or all of them to an admin). Client components only.
export const fetchMyBookings = ({ status, page }: { status: BookingTab; page: number }) => {
  const params = new URLSearchParams({ status, page: String(page), limit: String(bookingsPerPage) });
  return authFetchWithMeta<BookingListItem[], BookingListMeta>(`/bookings?${params}`);
};

// ---------------------------------------------------------------------------
// Admin: search, filters and cancelling a booking
// ---------------------------------------------------------------------------
export const paymentFilterOptions: { value: PaymentStatus | "all"; label: string }[] = [
  { value: "all", label: "Any payment status" },
  { value: "unpaid", label: "Unpaid" },
  { value: "pending", label: "Payment pending" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Payment failed" },
  { value: "refunded", label: "Refunded" },
];
// Everything the admin's bookings page can filter by. Empty text means "no filter".
export type AdminBookingFilters = {
  status: BookingTab;
  search: string; // the customer's name
  manager: string; // a manager's user id
  paymentStatus: PaymentStatus | "all";
  customer?: string; // a customer's user id (their details page)
  issue: IssueStatus | "all";
  eventFrom: string; // "2026-12-31"
  eventTo: string;
  page: number;
};
export const fetchAdminBookings = ({ status, search, manager, customer, paymentStatus, issue, eventFrom, eventTo, page }: AdminBookingFilters) => {
  const params = new URLSearchParams({ status, page: String(page), limit: String(bookingsPerPage) });
  const optional = { search, manager, customer, eventFrom, eventTo, ...(paymentStatus !== "all" && { paymentStatus }), ...(issue !== "all" && { issue }) };
  for (const [name, value] of Object.entries(optional)) {
    if (value) {
      params.set(name, value);
    }
  }
  return authFetchWithMeta<BookingListItem[], BookingListMeta>(`/bookings?${params}`);
};
// Stops an inappropriate or fraudulent booking. The reason is kept in the booking's history.
export const adminCancelBooking = (id: string, reason: string) =>
  authFetch<BookingDetails>(`/bookings/${id}/admin-cancel`, { method: "PATCH", body: JSON.stringify({ reason }) });
// A booking can be stopped by the admin until the event is completed
export const adminCancellableStatuses: BookingStatus[] = ["pending", "confirmed", "preparation", "in_progress"];

export const cancelMyBooking = (id: string) => authFetch<BookingDetails>(`/bookings/${id}/cancel`, { method: "PATCH" });

// ---------------------------------------------------------------------------
// Manager actions (accept, reject, move to the next step)
// ---------------------------------------------------------------------------

// A manager works through requests first, so "Pending" comes first and "All" is last
export const managerBookingTabs = [...bookingTabs.slice(1), bookingTabs[0]];

export type ProgressStatus = "preparation" | "in_progress" | "completed";

// The one button a manager sees after accepting: what comes next, in order
export const nextSteps: Partial<Record<BookingStatus, { status: ProgressStatus; label: string }>> = {
  confirmed: { status: "preparation", label: "Start preparation" },
  preparation: { status: "in_progress", label: "Start event" },
  in_progress: { status: "completed", label: "Mark completed" },
};

export const acceptBooking = (id: string) =>
  authFetch<BookingDetails>(`/bookings/${id}/decision`, { method: "PATCH", body: JSON.stringify({ action: "accept" }) });

export const rejectBooking = (id: string, reason: string) =>
  authFetch<BookingDetails>(`/bookings/${id}/decision`, {
    method: "PATCH",
    body: JSON.stringify({ action: "reject", reason }),
  });

export const moveBooking = (id: string, status: ProgressStatus) =>
  authFetch<BookingDetails>(`/bookings/${id}/progress`, { method: "PATCH", body: JSON.stringify({ status }) });

// The customer reports a problem with a booking, the admin answers it
export const reportBookingIssue = (id: string, message: string) =>
  authFetch<BookingDetails>(`/bookings/${id}/issue`, { method: "POST", body: JSON.stringify({ message }) });

export const resolveBookingIssue = (id: string, reply: string) =>
  authFetch<BookingDetails>(`/bookings/${id}/issue/resolve`, { method: "PATCH", body: JSON.stringify({ reply }) });
