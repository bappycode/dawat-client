"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { adminCancelCopy, ReasonDialog } from "@/components/bookings/reason-dialog";
import { Button } from "@/components/ui/button";
import { adminCancelBooking } from "@/lib/bookings";

// The admin's button on a booking page: stops an inappropriate or fraudulent booking, with a reason.
export const AdminCancelBooking = ({ id }: { id: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: (reason: string) => adminCancelBooking(id, reason),
    onSuccess: () => {
      toast.success("Booking cancelled. The customer and the caterer were told.");
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] }); // the list shows the new status when you go back
    },
    // For example the caterer completed the event a moment ago: the page below shows the real status
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
    onSettled: () => router.refresh(),
  });

  return (
    <>
      <Button variant="destructive" className="max-md:h-11" onClick={() => setOpen(true)}>
        Cancel booking
      </Button>
      <ReasonDialog copy={adminCancelCopy} open={open} onOpenChange={setOpen} busy={mutation.isPending} onSubmit={mutation.mutate} />
    </>
  );
};
