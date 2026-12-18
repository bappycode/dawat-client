import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";

export const Navbar = () => {
  return (
    <header className="sticky top-5 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white bg-white/80 py-2.5 pr-2.5 pl-5 shadow-[0_10px_30px_rgb(11_93_71/0.10)] backdrop-blur-md">
        <Logo />
        <NavLinks />

        <div className="flex gap-2.5">
          <Button asChild variant="outline">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
