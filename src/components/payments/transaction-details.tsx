import Link from "next/link";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { DetailRow, DetailSection } from "@/components/dashboard/detail-section";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatEventDate, formatTaka } from "@/lib/format";
import type { PaymentDetails } from "@/lib/payments";
import { TransactionStatusBadge } from "./transaction-status-badge";

// Everything about one payment attempt. The admin also sees the caterer and the Stripe references.
export const TransactionDetails = ({ payment, viewer }: { payment: PaymentDetails; viewer: "admin" | "manager" }) => (
  <div className="grid items-start gap-6 lg:grid-cols-2">
    <DetailSection title="Payment">
      <dl className="divide-y divide-line text-sm">
        <DetailRow label="Transaction ID">{payment.transactionId}</DetailRow>
        <DetailRow label="Status">
          <TransactionStatusBadge status={payment.status} />
        </DetailRow>
        <DetailRow label="Amount">
          <span className="heading-sans text-xl">{formatTaka(payment.amount)}</span>
        </DetailRow>
        <DetailRow label="Currency">{payment.currency}</DetailRow>
        <DetailRow label="Method">{payment.method ?? "Not paid yet"}</DetailRow>
        <DetailRow label="Started">{formatDateTime(payment.createdAt)}</DetailRow>
        <DetailRow label="Paid">{payment.paidAt ? formatDateTime(payment.paidAt) : "Not paid"}</DetailRow>
      </dl>
    </DetailSection>

    <DetailSection title="People">
      <dl className="divide-y divide-line text-sm">
        <DetailRow label="Customer">{payment.customerName}</DetailRow>
        {payment.customerEmail && <DetailRow label="Customer email">{payment.customerEmail}</DetailRow>}
        {payment.businessName && <DetailRow label="Caterer">{payment.businessName}</DetailRow>}
      </dl>
    </DetailSection>

    <DetailSection title="Booking">
      <dl className="divide-y divide-line text-sm">
        <DetailRow label="Package">{payment.packageName}</DetailRow>
        {payment.eventDate && <DetailRow label="Event date">{formatEventDate(payment.eventDate)}</DetailRow>}
        {payment.guestCount !== null && <DetailRow label="Guests">{payment.guestCount.toLocaleString("en-US")}</DetailRow>}
        {payment.bookingStatus && (
          <DetailRow label="Booking status">
            <BookingStatusBadge status={payment.bookingStatus} />
          </DetailRow>
        )}
      </dl>
      <Button asChild variant="outline" size="sm" className="mt-4 max-md:h-11">
        <Link href={`/dashboard/${viewer}/bookings/${payment.bookingId}`}>Open the booking</Link>
      </Button>
    </DetailSection>

    {viewer === "admin" && (
      <DetailSection title="Gateway (Stripe)">
        <dl className="divide-y divide-line text-sm">
          <DetailRow label="Checkout session">{payment.gatewayRef ?? "None"}</DetailRow>
          <DetailRow label="Payment intent">{payment.paymentIntent ?? "None"}</DetailRow>
          <DetailRow label="Last updated">{formatDateTime(payment.updatedAt)}</DetailRow>
        </dl>
      </DetailSection>
    )}
  </div>
);
