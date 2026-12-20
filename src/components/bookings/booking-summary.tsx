import type { ReactNode } from "react";
import { PackageMenu } from "@/components/packages/package-menu";
import { type BookingDetails, eventTypeLabel } from "@/lib/bookings";
import { formatEventDate, formatTaka } from "@/lib/format";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="rounded-panel border border-line bg-white p-6">
    <h2 className="heading-sans mb-4 text-lg">{title}</h2>
    {children}
  </section>
);

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2 first:pt-0 last:pb-0">
    <dt className="text-ink-soft">{label}</dt>
    <dd className="text-right font-medium text-ink">{children}</dd>
  </div>
);

// The details of a booking, the same for customers and managers. Only the "who" block differs:
// a customer sees the business, a manager sees the customer.
export const BookingSummary = ({ booking }: { booking: BookingDetails }) => (
  <div className="space-y-6">
    <Section title="Event">
      <dl className="divide-y divide-line text-sm">
        <Row label="Event type">{eventTypeLabel(booking.eventType)}</Row>
        <Row label="Date">{formatEventDate(booking.eventDate)}</Row>
        <Row label="Guests">{booking.guestCount.toLocaleString("en-US")}</Row>
        <Row label="Address">{booking.location.address}</Row>
        <Row label="City">{booking.location.city}</Row>
        {booking.specialRequirements && <Row label="Special requirements">{booking.specialRequirements}</Row>}
      </dl>
    </Section>

    {booking.business && (
      <Section title="Caterer">
        <dl className="divide-y divide-line text-sm">
          <Row label="Business">{booking.business.name}</Row>
          {booking.business.phone && <Row label="Phone">{booking.business.phone}</Row>}
          {booking.business.address && <Row label="Address">{booking.business.address}</Row>}
        </dl>
      </Section>
    )}

    {booking.customer && (
      <Section title="Customer">
        <dl className="divide-y divide-line text-sm">
          <Row label="Name">{booking.customer.name}</Row>
          <Row label="Phone">{booking.customer.phone}</Row>
        </dl>
      </Section>
    )}

    <Section title="Price">
      <dl className="divide-y divide-line text-sm">
        <Row label="Price per person">{formatTaka(booking.pricePerPerson)}</Row>
        <Row label="Guests">{booking.guestCount.toLocaleString("en-US")}</Row>
        <Row label="Total">
          <span className="heading-sans text-xl">{formatTaka(booking.totalAmount)}</span>
        </Row>
      </dl>
      <p className="mt-3 text-xs text-muted-foreground">
        The price was fixed when the booking was made. Later changes to the package do not change it.
      </p>
    </Section>

    <section>
      <h2 className="heading-sans mb-4 text-lg">What is included: {booking.snapshot.name}</h2>
      {booking.snapshot.menuItems.length > 0 ? (
        <PackageMenu items={booking.snapshot.menuItems} />
      ) : (
        <p className="text-sm text-ink-soft">This package had no menu listed when it was booked.</p>
      )}
    </section>
  </div>
);
