"use client";

import { CircleCheckIcon, InfoIcon, Loader2Icon, OctagonXIcon, TriangleAlertIcon } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const icons = {
  success: <CircleCheckIcon className="size-5" />,
  info: <InfoIcon className="size-5" />,
  warning: <TriangleAlertIcon className="size-5" />,
  error: <OctagonXIcon className="size-5" />,
  loading: <Loader2Icon className="size-5 animate-spin" />,
};

// The pop-up messages, at the top right of every page. "unstyled" drops Sonner's own look,
// so these classes are the whole design: a white card with a colour for each kind of message.
export const Toaster = (props: ToasterProps) => (
  <Sonner
    position="top-right"
    offset={{ top: 20, right: 20 }}
    mobileOffset={{ top: 12, right: 12, left: 12 }}
    icons={icons}
    toastOptions={{
      unstyled: true,
      classNames: {
        toast: "flex w-full items-center gap-3 rounded-2xl border border-l-4 border-line bg-white p-4 font-sans shadow-lg",
        icon: "flex size-9 shrink-0 items-center justify-center rounded-full bg-sand text-copper-dark",
        title: "text-sm font-semibold text-ink",
        description: "text-sm text-ink-soft",
        success: "border-l-success! [&_[data-icon]]:bg-mint! [&_[data-icon]]:text-emerald!",
        error: "border-l-danger! [&_[data-icon]]:bg-danger/10! [&_[data-icon]]:text-danger!",
        warning: "border-l-saffron-deep!",
        info: "border-l-emerald-light!",
      },
    }}
    {...props}
  />
);
