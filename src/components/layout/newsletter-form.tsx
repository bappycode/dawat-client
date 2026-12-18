"use client";

import type { FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// UI only for now: it shows a thank-you message and does not send the email anywhere
export const NewsletterForm = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Thanks for subscribing!");
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="flex max-w-[360px] gap-2">
      <Input type="email" name="email" required aria-label="Email address" placeholder="Your email" />
      <Button type="submit" className="px-5">
        Subscribe
      </Button>
    </form>
  );
};
