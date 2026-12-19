"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { FormTextarea } from "@/components/forms/form-textarea";
import { Button } from "@/components/ui/button";
import { authFetch } from "@/lib/auth-fetch";
import { showApiError } from "@/lib/form-errors";
import type { ManagerProfile } from "@/lib/manager-profile";
import { businessProfileSchema, type BusinessProfileValues } from "@/lib/profile-schemas";

// `profile` is null while the manager has not set up the business yet (the form starts empty)
export const BusinessProfileForm = ({ profile }: { profile: ManagerProfile | null }) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<BusinessProfileValues>({
    resolver: zodResolver(businessProfileSchema),
    defaultValues: {
      businessName: profile?.businessName ?? "",
      description: profile?.description ?? "",
      phone: profile?.phone ?? "",
      address: profile?.address ?? "",
    },
  });

  const onSubmit = async (values: BusinessProfileValues) => {
    try {
      // The API replaces the whole profile, so the saved photo must be sent back or it would be removed.
      // (The photo itself is changed in the next step, when the upload button arrives.)
      await authFetch("/manager-profile", {
        method: "PATCH",
        body: JSON.stringify({ ...values, image: profile?.image }),
      });
    } catch (error) {
      showApiError(error, setError, "Could not save the business profile. Please try again.");
      return;
    }

    toast.success(profile ? "Business profile saved" : "Business profile created");
    reset(values); // the saved values become the new starting point, so "unsaved changes" is false again
    router.refresh(); // the server part of the page reads the profile again
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormField
        id="businessName"
        label="Business name"
        autoComplete="organization"
        placeholder="e.g. Royal Spice Catering"
        error={errors.businessName?.message}
        {...register("businessName")}
      />
      <FormTextarea
        id="description"
        label="About your business"
        placeholder="Tell customers what you cook and what makes you different"
        hint="Optional. Up to 1000 characters."
        error={errors.description?.message}
        {...register("description")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="businessPhone"
          label="Business phone"
          type="tel"
          autoComplete="tel"
          placeholder="+8801700000000"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <FormField
          id="address"
          label="Address"
          autoComplete="street-address"
          placeholder="Street, area, city"
          error={errors.address?.message}
          {...register("address")}
        />
      </div>
      <Button type="submit" variant="action" disabled={isSubmitting || (!!profile && !isDirty)}>
        {isSubmitting ? "Saving..." : profile ? "Save changes" : "Create business profile"}
      </Button>
    </form>
  );
};
