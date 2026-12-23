"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { clearApiToken } from "@/lib/auth-token";
import { dashboardPathFor } from "@/lib/roles";
import { loginSchema, type LoginValues } from "@/lib/auth-schemas";

// `next` is the page the user wanted before we sent them to log in (or null)
export const LoginForm = ({ next }: { next: string | null }) => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    const { data, error } = await authClient.signIn.email(values);

    if (error) {
      toast.error(error.message ?? "Could not sign in. Please try again.");
      return;
    }

    clearApiToken(); // forget any token from a previous user in this tab
    router.replace(next ?? dashboardPathFor(data.user.role));
    router.refresh(); // makes server components (like the navbar) read the new session
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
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
        autoComplete="current-password"
        placeholder="Your password"
        error={errors.password?.message}
        {...register("password")}
      />
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Spinner />}
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
};
