"use client";

import { type FormEvent, useState } from "react";
import { Dialog } from "radix-ui";
import { FormTextarea } from "@/components/forms/form-textarea";
import { Button } from "@/components/ui/button";

const minLength = 3; // the same limits the API checks
const maxLength = 500;

type ReasonFormProps = { busy: boolean; onSubmit: (reason: string) => void };

// The reason box. It lives in its own component so it starts empty every time the dialog opens.
const ReasonForm = ({ busy, onSubmit }: ReasonFormProps) => {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const clean = reason.trim();

    if (clean.length < minLength) {
      setError(`Please write a reason of at least ${minLength} characters.`);
      return;
    }
    setError(undefined);
    onSubmit(clean);
  };

  return (
    <form onSubmit={submit} className="mt-5 space-y-5">
      <FormTextarea
        id="reject-reason"
        label="Reason"
        hint="The customer will read this."
        rows={4}
        maxLength={maxLength}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        error={error}
      />
      <div className="flex flex-wrap justify-end gap-3">
        <Dialog.Close asChild>
          <Button type="button" variant="outline">
            Keep booking
          </Button>
        </Dialog.Close>
        <Button type="submit" variant="destructive" disabled={busy}>
          {busy ? "Rejecting..." : "Reject booking"}
        </Button>
      </div>
    </form>
  );
};

type RejectBookingDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  busy: boolean;
  onSubmit: (reason: string) => void;
};

// The small window a manager uses to reject a booking. A reason is required, because the customer sees it.
export const RejectBookingDialog = ({ open, onOpenChange, busy, onSubmit }: RejectBookingDialogProps) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
      <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-panel bg-white p-6 shadow-lg outline-none sm:p-8">
        <Dialog.Title className="heading-sans text-xl">Reject this booking?</Dialog.Title>
        <Dialog.Description className="mt-2 text-sm text-ink-soft">
          Tell the customer why you cannot take this event. This cannot be undone.
        </Dialog.Description>
        <ReasonForm busy={busy} onSubmit={onSubmit} />
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);
