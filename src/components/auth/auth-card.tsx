import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode; // the form
  footer: ReactNode; // e.g. "New here? Create an account"
};

// The white card that holds the login and register forms
export const AuthCard = ({ title, subtitle, children, footer }: AuthCardProps) => (
  <div className="w-full max-w-md rounded-panel border border-line bg-white p-8 shadow-lg shadow-sand-line/40 sm:p-10">
    <h1 className="heading-sans text-3xl">{title}</h1>
    <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
    <div className="mt-8">{children}</div>
    <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>
  </div>
);
