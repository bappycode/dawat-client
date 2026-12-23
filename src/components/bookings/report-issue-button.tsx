"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QueryProvider } from "@/components/providers/query-provider";
import { reportBookingIssue } from "@/lib/bookings";
import { ReasonDialog, reportIssueCopy } from "./reason-dialog";

const ReportForm = ({ id }: { id: string }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: (message: string) => reportBookingIssue(id, message),
    onSuccess: () => {
      toast.success("Issue reported. An admin will look at it.");
      setOpen(false);
      router.refresh(); // the page shows the issue
    },
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
  });

  return (
    <>
      <Button type="button" variant="outline" className="max-md:h-11" onClick={() => setOpen(true)}>
        Report an issue
      </Button>
      <ReasonDialog copy={reportIssueCopy} open={open} onOpenChange={setOpen} busy={mutation.isPending} onSubmit={mutation.mutate} />
    </>
  );
};

// The customer tells the admin that something is wrong with this booking
export const ReportIssueButton = ({ id }: { id: string }) => (
  <QueryProvider>
    <ReportForm id={id} />
  </QueryProvider>
);
