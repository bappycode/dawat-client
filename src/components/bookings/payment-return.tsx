"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { confirmPayment } from "@/lib/payments";

// Shown when Stripe sends the customer back with ?payment=success. Landing here proves nothing,
// so we ask the API to check with Stripe. Only then does the booking change.
export const PaymentReturn = ({ sessionId }: { sessionId: string }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [attempt, setAttempt] = useState(1); // "Check again" starts the next attempt
  const [answeredAttempt, setAnsweredAttempt] = useState(0); // the last attempt that ended without a paid answer

  useEffect(() => {
    let stale = false; // true once this attempt is replaced, so an old answer is ignored

    confirmPayment(sessionId)
      .then((result) => {
        if (stale) return;
        if (result.paymentStatus === "paid") {
          toast.success("Payment received. Thank you!");
          router.replace(pathname); // removes ?payment=... and shows the fresh, paid booking
        } else {
          setAnsweredAttempt(attempt);
        }
      })
      .catch(() => !stale && setAnsweredAttempt(attempt));

    return () => {
      stale = true;
    };
  }, [attempt, sessionId, router, pathname]);

  // No answer yet for the current attempt: still asking Stripe
  if (answeredAttempt !== attempt) {
    return (
      <p role="status" className="rounded-card bg-mint p-4 text-sm text-emerald-deep">
        Confirming your payment with Stripe...
      </p>
    );
  }

  return (
    <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-saffron/30 p-4 text-sm text-copper-dark">
      <p>Stripe has not confirmed your payment yet. If you just paid, this can take a moment.</p>
      <Button variant="outline" size="sm" onClick={() => setAttempt(attempt + 1)} className="max-md:h-11">
        Check again
      </Button>
    </div>
  );
};
