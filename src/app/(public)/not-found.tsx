import type { Metadata } from "next";
import { StatusMessage } from "@/components/layout/status-page";

export const metadata: Metadata = {
  title: "Page not found | Dawat Co",
};

// The 404 for pages inside the (public) group, for example a package that does not exist.
// The (public) layout already adds the navbar and footer, so this shows only the message.
// (The app's main not-found.tsx adds its own navbar and footer, which would show twice here.)
const PublicNotFound = () => (
  <StatusMessage
    code="404"
    title="This page is not on the menu"
    message="The page you are looking for does not exist or has moved."
    actionHref="/"
    actionLabel="Back to home"
  />
);

export default PublicNotFound;
