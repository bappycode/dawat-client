"use client";

import type { ReactNode } from "react";
import { AlertDialog } from "radix-ui";
import { Button } from "@/components/ui/button";

type ConfirmDialogProps = {
  trigger: ReactNode; // the button that opens the dialog
  title: string;
  description: string; // say what will happen
  confirmLabel: string;
  confirmVariant?: "destructive" | "default"; // red by default; "default" for a safe, forward action
  cancelLabel?: string; // the button that closes the box without doing anything (default "Cancel")
  onConfirm: () => void;
};

// "Are you sure?" box for actions that cannot be undone. Radix handles the focus and the keyboard
// (Escape cancels, Tab stays inside the box), so it is accessible without extra code.
export const ConfirmDialog = ({ trigger, title, description, confirmLabel, confirmVariant = "destructive", cancelLabel = "Cancel", onConfirm }: ConfirmDialogProps) => (
  <AlertDialog.Root>
    <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
    <AlertDialog.Portal>
      <AlertDialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
      <AlertDialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-panel bg-white p-6 shadow-lg outline-none sm:p-8">
        <AlertDialog.Title className="heading-sans text-xl">{title}</AlertDialog.Title>
        <AlertDialog.Description className="mt-2 text-sm text-ink-soft">{description}</AlertDialog.Description>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <AlertDialog.Cancel asChild>
            <Button variant="outline">{cancelLabel}</Button>
          </AlertDialog.Cancel>
          <AlertDialog.Action asChild>
            <Button variant={confirmVariant} onClick={onConfirm}>
              {confirmLabel}
            </Button>
          </AlertDialog.Action>
        </div>
      </AlertDialog.Content>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);
