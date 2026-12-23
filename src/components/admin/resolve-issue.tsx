"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ReasonDialog, resolveIssueCopy } from "@/components/bookings/reason-dialog";
import { Button } from "@/components/ui/button";
import { resolveBookingIssue } from "@/lib/bookings";

// The admin's button on a booking page that has an open issue
export const ResolveIssue = ({ id }: { id: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: (reply: string) => resolveBookingIssue(id, reply),
    onSuccess: () => {
      toast.success("Issue resolved. The customer was told.");
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
    },
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
    onSettled: () => router.refresh(),
  });

  return (
    <>
      <Button variant="action" className="max-md:h-11" onClick={() => setOpen(true)}>
        Resolve issue
      </Button>
      <ReasonDialog copy={resolveIssueCopy} open={open} onOpenChange={setOpen} busy={mutation.isPending} onSubmit={mutation.mutate} />
    </>
  );
};
