import Link from "next/link";
import { Button } from "@/components/ui/button";
import { dashboardPathFor } from "@/lib/roles";
import { getSession } from "@/lib/session";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";
import { UserMenu } from "./user-menu";

// What visitors see when nobody is signed in
const AuthButtons = () => (
  <div className="flex gap-2.5">
    <Button asChild variant="outline">
      <Link href="/login">Login</Link>
    </Button>
    {/* No room for both on a phone, so Register is in the menu there */}
    <Button asChild className="hidden sm:inline-flex">
      <Link href="/register">Register</Link>
    </Button>
  </div>
);

// Reads the session on the server, so the right buttons are in the page from the first byte
export const Navbar = async () => {
  const session = await getSession();

  return (
    <header className="sticky top-5 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white bg-white/80 py-2.5 pr-2.5 pl-5 shadow-[0_10px_30px_rgb(11_93_71/0.10)] backdrop-blur-md">
        <Logo />
        <NavLinks />

        <div className="flex items-center gap-2">
          {session ? (
            <UserMenu
              name={session.user.name}
              email={session.user.email}
              image={session.user.image}
              dashboardHref={dashboardPathFor(session.user.role)}
            />
          ) : (
            <AuthButtons />
          )}
          <MobileNav signedIn={Boolean(session)} />
        </div>
      </div>
    </header>
  );
};
