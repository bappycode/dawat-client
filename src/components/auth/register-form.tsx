"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { PhotoPicker } from "@/components/forms/photo-picker";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { clearApiToken } from "@/lib/auth-token";
import { dashboardPathFor } from "@/lib/roles";
import { uploadImage } from "@/lib/upload-image";
import { registerSchema, type RegisterValues } from "@/lib/auth-schemas";

export const RegisterForm = () => {
  const router = useRouter();
  const [photo, setPhoto] = useState<File | null>(null); // optional, nothing is uploaded until the account exists
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });
  const typedName = useWatch({ control, name: "name" }); // the avatar letter follows what is typed

  const onSubmit = async (values: RegisterValues) => {
    // Better Auth signs the new user in automatically (autoSignIn is on).
    // We only send name, email and password. The role is always set to "customer" on the server.
    const { data, error } = await authClient.signUp.email(values);

    if (error) {
      toast.error(error.message ?? "Could not create the account. Please try again.");
      return;
    }

    clearApiToken();
    toast.success("Welcome to Dawat Co!");

    // The photo comes last because uploading needs a signed-in user. If it fails, the account is
    // still fine: the person is told and can add the photo later on the profile page.
    if (photo) {
      try {
        const { error: saveError } = await authClient.updateUser({ image: await uploadImage(photo) });
        if (saveError) {
          throw saveError;
        }
      } catch {
        toast.warning("Your account is ready, but the photo could not be uploaded. You can add it on your profile page.");
      }
    }

    router.replace(dashboardPathFor(data.user.role));
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormField
        id="name"
        label="Full name"
        autoComplete="name"
        placeholder="Your name"
        error={errors.name?.message}
        {...register("name")}
      />
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="8+ characters, letters and numbers"
        error={errors.password?.message}
        {...register("password")}
      />
      <PhotoPicker
        label="Profile photo (optional)"
        name={typedName || "?"}
        previewChosen
        busy={isSubmitting}
        onSelect={setPhoto}
        onRemove={() => setPhoto(null)}
      />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Spinner />}
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
};
