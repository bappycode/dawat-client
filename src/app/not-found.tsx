import type { Metadata } from "next";
import { StatusPage } from "@/components/layout/status-page";

export const metadata: Metadata = {
  title: "Page not found | Dawat Co",
};

const NotFound = () => (
  <StatusPage
    code="404"
    title="This page is not on the menu"
    message="The page you are looking for does not exist or has moved."
    actionHref="/"
    actionLabel="Back to home"
  />
);

export default NotFound;
