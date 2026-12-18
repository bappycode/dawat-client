import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";

type StatusPageProps = {
  code: string; // the big number, e.g. "404"
  title: string;
  message: string;
  actionHref: string;
  actionLabel: string;
};

// One page layout for "something went wrong" screens (404 and 403), so they look alike
export const StatusPage = ({ code, title, message, actionHref, actionLabel }: StatusPageProps) => (
  <SiteShell>
    <section className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center">
      <p className="heading-serif text-8xl">{code}</p>
      <h1 className="heading-sans text-4xl">{title}</h1>
      <p className="text-muted-foreground">{message}</p>
      <Button asChild size="lg" variant="action">
        <Link href={actionHref}>{actionLabel}</Link>
      </Button>
    </section>
  </SiteShell>
);
