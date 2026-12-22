"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { type AdminUser, changeUserRole } from "@/lib/admin-users";

type NewRole = "manager" | "admin";

// What each button says and warns about
const choices: { role: NewRole; button: string; warning: string }[] = [
  {
    role: "manager",
    button: "Make manager",
    warning: "They get a catering manager dashboard and can publish packages. They can no longer book as a customer.",
  },
  {
    role: "admin",
    button: "Make admin",
    warning: "They get full control of the platform. An admin cannot be changed or removed from this list afterwards.",
  },
];

// Two buttons on a customer's row: promote them to a catering manager or to an admin.
// The API refuses if the customer still has an unfinished booking and says why, so we show that message.
export const PromoteButtons = ({ user }: { user: AdminUser }) => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (role: NewRole) => changeUserRole(user.id, role),
    onSuccess: (_row, role) => {
      toast.success(`${user.name} is now ${role === "admin" ? "an admin" : "a catering manager"}`);
      return queryClient.invalidateQueries({ queryKey: ["admin-users"] }); // they leave the customers list
    },
    onError: (error) => toast.error(error.message || "Something went wrong. Please try again."),
  });

  return (
    <>
      {choices.map((choice) => (
        <ConfirmDialog
          key={choice.role}
          trigger={
            <Button variant="outline" size="sm" className="max-md:h-11" disabled={mutation.isPending}>
              {choice.button}
            </Button>
          }
          title={`${choice.button}: ${user.name}?`}
          description={choice.warning}
          confirmLabel={choice.button}
          confirmVariant="default"
          onConfirm={() => mutation.mutate(choice.role)}
        />
      ))}
    </>
  );
};
