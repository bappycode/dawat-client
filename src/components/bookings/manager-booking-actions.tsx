"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ApiError } from "@/lib/api-client";
import { acceptBooking, type BookingStatus, moveBooking, nextSteps, rejectBooking } from "@/lib/bookings";
import { ReasonDialog, rejectCopy } from "./reason-dialog";

type ManagerBookingActionsProps = { id: string; status: BookingStatus };

// The manager's buttons on a booking: Accept or Reject while pending, then one button for the next step.
export const ManagerBookingActions = ({ id, status }: ManagerBookingActionsProps) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);

  // Runs one change. Returns true when it is settled (done, or the booking had already changed),
  // false when the manager should try again.
  const run = async (change: () => Promise<unknown>, successMessage: string) => {
    setBusy(true);
    try {
      await change();
      toast.success(successMessage);
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.statusCode === 409) {
        // For example the customer cancelled a moment ago
        toast.error("This booking was just changed (the customer may have cancelled it). The page now shows the latest status.");
        return true;
      }
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      return false;
    } finally {
      setBusy(false);
      router.refresh(); // show the real, current status either way
    }
  };

  const reject = async (reason: string) => {
    if (await run(() => rejectBooking(id, reason), "Booking rejected")) {
      setRejectOpen(false);
    }
  };

  if (status === "pending") {
    return (
      <>
        <Button disabled={busy} onClick={() => run(() => acceptBooking(id), "Booking accepted")} className="max-md:h-11">
          Accept
        </Button>
        <Button variant="destructive" disabled={busy} onClick={() => setRejectOpen(true)} className="max-md:h-11">
          Reject
        </Button>
        <ReasonDialog copy={rejectCopy} open={rejectOpen} onOpenChange={setRejectOpen} busy={busy} onSubmit={reject} />
      </>
    );
  }

  const next = nextSteps[status];
  if (!next) return null;

  const button = (
    <Button disabled={busy} className="max-md:h-11" onClick={next.status === "completed" ? undefined : () => run(() => moveBooking(id, next.status), "Status updated")}>
      {next.label}
    </Button>
  );

  // Completing is the last step and it opens the payment, so it asks once
  return next.status === "completed" ? (
    <ConfirmDialog
      trigger={button}
      title="Mark this event as completed?"
      description="Only do this after the event is finished. The customer will then be asked to pay."
      confirmLabel="Mark completed"
      confirmVariant="default"
      cancelLabel="Not yet"
      onConfirm={() => run(() => moveBooking(id, "completed"), "Booking completed")}
    />
  ) : (
    button
  );
};
