"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ApiError } from "@/lib/api-client";
import { cancelMyBooking } from "@/lib/bookings";

// The customer's "Cancel booking" button. Only shown while the booking is pending.
export const CancelBookingButton = ({ id }: { id: string }) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const cancel = async () => {
    setBusy(true);
    try {
      await cancelMyBooking(id);
      toast.success("Booking cancelled");
    } catch (error) {
      // 409 means the caterer answered a moment ago, so it can no longer be cancelled
      toast.error(
        error instanceof ApiError && error.statusCode === 409
          ? "The caterer has already answered this booking, so it can no longer be cancelled."
          : "Could not cancel the booking. Please try again.",
      );
    } finally {
      setBusy(false);
      router.refresh(); // show the real, current status either way
    }
  };

  return (
    <ConfirmDialog
      trigger={
        <Button variant="outline" disabled={busy} className="max-md:h-11">
          {busy ? "Cancelling..." : "Cancel booking"}
        </Button>
      }
      title="Cancel this booking?"
      description="The caterer will not be asked to confirm it. You can book again any time."
      confirmLabel="Cancel booking"
      cancelLabel="Keep booking"
      onConfirm={cancel}
    />
  );
};
