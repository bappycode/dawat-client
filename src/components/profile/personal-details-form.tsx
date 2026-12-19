"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { personalDetailsSchema, type PersonalDetailsValues } from "@/lib/profile-schemas";

type PersonalDetailsFormProps = {
  user: { name: string; email: string; phone?: string | null };
};

// Name and phone of the signed-in person. It works for every role, so the customer profile can reuse it later.
// Better Auth saves the change itself, so there is no call to our own API here.
export const PersonalDetailsForm = ({ user }: PersonalDetailsFormProps) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<PersonalDetailsValues>({
    resolver: zodResolver(personalDetailsSchema),
    defaultValues: { name: user.name, phone: user.phone ?? "" },
  });

  const onSubmit = async (values: PersonalDetailsValues) => {
    const { error } = await authClient.updateUser(values);

    if (error) {
      toast.error(error.message ?? "Could not save your details. Please try again.");
      return;
    }

    toast.success("Your details were saved");
    reset(values);
    router.refresh(); // the greeting and the menu read the name from the session on the server
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="name"
          label="Full name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <FormField
          id="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="+8801700000000"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <FormField id="email" label="Email" value={user.email} readOnly disabled hint="Your email cannot be changed here." />
      <Button type="submit" variant="action" disabled={isSubmitting || !isDirty}>
        {isSubmitting ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
};
