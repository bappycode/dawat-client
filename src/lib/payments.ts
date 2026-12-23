import { authFetch, authFetchWithMeta } from "@/lib/auth-fetch";
import type { BookingStatus, PaymentStatus } from "@/lib/bookings";

export type TransactionStatus = "pending" | "paid" | "failed" | "refunded";

export type PaymentListMeta = { total: number; page: number; limit: number; totalPages: number };

// One row of the payments history. A customer also gets businessName, a manager gets customerName, an admin both.
export type PaymentListItem = {
  id: string;
  transactionId: string;
  bookingId: string;
  packageName: string;
  eventDate: string | null;
  guestCount: number | null;
  amount: number;
  currency: "BDT";
  method: string | null;
  status: TransactionStatus;
  paidAt: string | null;
  createdAt: string;
  businessName?: string;
  customerName?: string;
};

// One transaction with everything, for the admin's details page
export type PaymentDetails = PaymentListItem & {
  customerEmail: string | null;
  bookingStatus: BookingStatus | null;
  bookingPaymentStatus: PaymentStatus | null;
  gatewayRef: string | null;
  paymentIntent: string | null;
  updatedAt: string;
};

export const transactionStatusLabels: Record<TransactionStatus, string> = {
  pending: "Pending",
  paid: "Paid",
  failed: "Failed",
  refunded: "Refunded",
};

// The tabs above the payments list. "all" is not a real status: it means "no filter".
export const paymentTabs = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
] as const;

export type PaymentTab = (typeof paymentTabs)[number]["value"];

export const paymentsPerPage = 10;

// The customer clicks Pay: the API makes a Stripe Checkout page and sends back its address
export const startPayment = (bookingId: string) =>
  authFetch<{ url: string; transactionId: string }>("/payments/checkout", {
    method: "POST",
    body: JSON.stringify({ bookingId }),
  });

// "I am back from Stripe": the API asks Stripe whether this session was paid
export const confirmPayment = (sessionId: string) =>
  authFetch<{ transactionStatus: TransactionStatus; paymentStatus: PaymentStatus }>("/payments/confirm", {
    method: "POST",
    body: JSON.stringify({ sessionId }),
  });

// The signed-in person's payments (the API returns their own, or all of them to an admin). Client components only.
export const fetchMyPayments = ({ status, page }: { status: PaymentTab; page: number }) => {
  const params = new URLSearchParams({ status, page: String(page), limit: String(paymentsPerPage) });
  return authFetchWithMeta<PaymentListItem[], PaymentListMeta>(`/payments?${params}`);
};
