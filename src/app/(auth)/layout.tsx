import type { ReactNode } from "react";
import { Logo } from "@/components/layout/logo";

// Login and register have no navbar or footer, just the logo and the card
const AuthLayout = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4 py-10">
    <Logo />
    {children}
  </div>
);

export default AuthLayout;
