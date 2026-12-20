"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { PaymentStatus } from "@/lib/bookings";
import { formatTaka } from "@/lib/format";
import { startPayment } from "@/lib/payments";

type PayButtonProps = { bookingId: string; amount: number; paymentStatus: PaymentStatus };

// The customer's Pay button. The API makes a Stripe Checkout page, then the browser goes there.
// We never send an amount: the API takes it from the booking.
export const PayButton = ({ bookingId, amount, paymentStatus }: PayButtonProps) => {
  const [busy, setBusy] = useState(false);

  const pay = async () => {
    setBusy(true);
    try {
      const { url } = await startPayment(bookingId);
      window.location.assign(url); // leaves our site, so the button stays busy
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not start the payment. Please try again.");
      setBusy(false);
    }
  };

  return (
    <Button variant="action" disabled={busy} onClick={pay} className="max-md:h-11">
      {busy ? "Opening Stripe..." : `${paymentStatus === "pending" ? "Continue to payment" : "Pay"} ${formatTaka(amount)}`}
    </Button>
  );
};
