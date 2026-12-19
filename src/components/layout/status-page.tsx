import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";

type StatusMessageProps = {
  code: string; // the big number, e.g. "404"
  title: string;
  message: string;
  actionHref: string;
  actionLabel: string;
};

// Just the message, with no navbar or footer.
// Use this inside pages that already have the site shell around them (the (public) pages).
export const StatusMessage = ({ code, title, message, actionHref, actionLabel }: StatusMessageProps) => (
  <section className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center">
    <p className="heading-serif text-8xl">{code}</p>
    <h1 className="heading-sans text-4xl">{title}</h1>
    <p className="text-muted-foreground">{message}</p>
    <Button asChild size="lg" variant="action">
      <Link href={actionHref}>{actionLabel}</Link>
    </Button>
  </section>
);

// One page layout for "something went wrong" screens (404 and 403), so they look alike.
// It adds the navbar and footer, for pages that are not inside another layout with them.
export const StatusPage = (props: StatusMessageProps) => (
  <SiteShell>
    <StatusMessage {...props} />
  </SiteShell>
);
