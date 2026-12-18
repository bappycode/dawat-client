import type { Metadata } from "next";
import { StatusPage } from "@/components/layout/status-page";

export const metadata: Metadata = {
  title: "No access | Dawat Co",
};

// People land here when they are signed in but their role (or account status) does not allow the page
const UnauthorizedPage = () => (
  <StatusPage
    code="403"
    title="This table is reserved"
    message="Your account does not have access to this page. If you think this is a mistake, please contact us."
    actionHref="/"
    actionLabel="Back to home"
  />
);

export default UnauthorizedPage;
