import { GoogleButton } from "@/components/auth/google-button";

// The "or" line and the Google button, shown under the login and register forms.
// `next` is the page the person wanted before logging in (or null).
export const SocialLogin = ({ next }: { next: string | null }) => (
  <>
    <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-wide text-muted-foreground">
      <span className="h-px flex-1 bg-line" />
      or
      <span className="h-px flex-1 bg-line" />
    </div>
    {/* /dashboard sends each person to the dashboard for their role */}
    <GoogleButton callbackURL={next ?? "/dashboard"} />
  </>
);
