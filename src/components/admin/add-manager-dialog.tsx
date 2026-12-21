"use client";

import { type FormEvent, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog } from "radix-ui";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { addManager } from "@/lib/admin-users";

// The form is its own component so it starts empty every time the dialog opens
const AddManagerForm = ({ onDone }: { onDone: () => void }) => {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");

  const mutation = useMutation({
    mutationFn: addManager,
    onSuccess: (manager) => {
      toast.success(`${manager.name} is now a catering manager`);
      onDone();
      return queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    mutation.mutate(email.trim());
  };

  return (
    <form onSubmit={submit} className="mt-5 space-y-5">
      {/* The browser checks the email shape, the API says why it refuses (unknown, already a manager ...) */}
      <FormField
        id="manager-email"
        label="Email"
        type="email"
        required
        autoComplete="off"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={mutation.error?.message}
      />
      <div className="flex flex-wrap justify-end gap-3">
        <Dialog.Close asChild>
          <Button type="button" variant="outline">
            Cancel
          </Button>
        </Dialog.Close>
        <Button type="submit" variant="action" disabled={mutation.isPending}>
          {mutation.isPending ? "Adding..." : "Add manager"}
        </Button>
      </div>
    </form>
  );
};

export const AddManagerDialog = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="action">Add a manager</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-panel bg-white p-6 shadow-lg outline-none sm:p-8">
          <Dialog.Title className="heading-sans text-xl">Add a catering manager</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-ink-soft">
            The person needs a customer account first. Enter the email they registered with.
          </Dialog.Description>
          <AddManagerForm onDone={() => setOpen(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
