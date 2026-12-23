"use client";

import { type FormEvent, useState } from "react";
import { Dialog } from "radix-ui";
import { FormTextarea } from "@/components/forms/form-textarea";
import { Button } from "@/components/ui/button";

const minLength = 3; // the same limits the API checks
const maxLength = 500;

// The words of the window, so the same box can be used to reject and to cancel
export type ReasonCopy = {
  title: string;
  description: string;
  hint: string; // under the box: who reads the reason
  keep: string; // the button that closes the window
  submit: string;
  busy: string; // the submit button while it is saving
  label?: string; // above the box, "Reason" when not given
  tone?: "action"; // the submit button is red unless this says otherwise
};

export const rejectCopy: ReasonCopy = {
  title: "Reject this booking?",
  description: "Tell the customer why you cannot take this event. This cannot be undone.",
  hint: "The customer will read this.",
  keep: "Keep booking",
  submit: "Reject booking",
  busy: "Rejecting...",
};

export const adminCancelCopy: ReasonCopy = {
  title: "Cancel this booking?",
  description: "Use this for an inappropriate or fraudulent booking. The booking stops here and cannot be undone.",
  hint: "The customer and the caterer can read this in the booking history.",
  keep: "Keep booking",
  submit: "Cancel booking",
  busy: "Cancelling...",
};

export const reportIssueCopy: ReasonCopy = {
  title: "Report an issue",
  description: "Tell the admin what went wrong with this booking.",
  hint: "Only the admin reads this.",
  keep: "Close",
  submit: "Send report",
  busy: "Sending...",
  label: "What happened?",
  tone: "action",
};

export const resolveIssueCopy: ReasonCopy = {
  title: "Resolve this issue",
  description: "Answer the customer. The issue is then marked as resolved.",
  hint: "The customer will read this.",
  keep: "Close",
  submit: "Mark resolved",
  busy: "Saving...",
  label: "Reply",
  tone: "action",
};

type ReasonFormProps = { copy: ReasonCopy; busy: boolean; onSubmit: (reason: string) => void };

// The reason box. It lives in its own component so it starts empty every time the dialog opens.
const ReasonForm = ({ copy, busy, onSubmit }: ReasonFormProps) => {
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const clean = reason.trim();
    if (clean.length < minLength) {
      setError(`Please write at least ${minLength} characters.`);
      return;
    }
    setError(undefined);
    onSubmit(clean);
  };

  return (
    <form onSubmit={submit} className="mt-5 space-y-5">
      <FormTextarea
        id="booking-reason"
        label={copy.label ?? "Reason"}
        hint={copy.hint}
        rows={4}
        maxLength={maxLength}
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        error={error}
      />
      <div className="flex flex-wrap justify-end gap-3">
        <Dialog.Close asChild>
          <Button type="button" variant="outline">
            {copy.keep}
          </Button>
        </Dialog.Close>
        <Button type="submit" variant={copy.tone ?? "destructive"} disabled={busy}>
          {busy ? copy.busy : copy.submit}
        </Button>
      </div>
    </form>
  );
};

type ReasonDialogProps = {
  copy: ReasonCopy;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  busy: boolean;
  onSubmit: (reason: string) => void;
};

// A small window that asks for a reason before a booking is rejected (manager) or cancelled (admin).
// A reason is required, because the other people on the booking read it.
export const ReasonDialog = ({ copy, open, onOpenChange, busy, onSubmit }: ReasonDialogProps) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
      <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-panel bg-white p-6 shadow-lg outline-none sm:p-8">
        <Dialog.Title className="heading-sans text-xl">{copy.title}</Dialog.Title>
        <Dialog.Description className="mt-2 text-sm text-ink-soft">{copy.description}</Dialog.Description>
        <ReasonForm copy={copy} busy={busy} onSubmit={onSubmit} />
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);
