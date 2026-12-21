"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/forms/form-field";
import { FormTextarea } from "@/components/forms/form-textarea";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api-client";
import { contactSchema, type ContactValues } from "@/lib/contact";
import { showApiError } from "@/lib/form-errors";

export const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: { name: "", email: "", message: "" } });

  const onSubmit = async (values: ContactValues) => {
    try {
      await apiFetch("/contact", { method: "POST", body: JSON.stringify(values) });
    } catch (error) {
      showApiError(error, setError, "Could not send your message. Please try again.");
      return;
    }
    toast.success("Thank you. Your message has been sent.");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-panel border border-line bg-white p-6 sm:p-8">
      <FormField id="name" label="Your name" autoComplete="name" error={errors.name?.message} {...register("name")} />
      <FormField id="email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <FormTextarea id="message" label="Message" rows={5} error={errors.message?.message} {...register("message")} />
      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
};
