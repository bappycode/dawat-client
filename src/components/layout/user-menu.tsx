"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { DropdownMenu } from "radix-ui";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { clearApiToken } from "@/lib/auth-token";
import { UserAvatar } from "./user-avatar";

type UserMenuProps = {
  name: string;
  email: string;
  image?: string | null; // the profile photo, if the person added one
  dashboardHref: string;
  profileHref?: string; // only the dashboards pass this, so the public navbar menu stays as it was
};

const itemClass =
  "flex cursor-pointer items-center rounded-xl px-3 py-2 text-sm font-medium text-ink outline-none data-[highlighted]:bg-mint";

// The round avatar in the navbar. Click it to open the menu.
export const UserMenu = ({ name, email, image, dashboardHref, profileHref }: UserMenuProps) => {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Could not log out. Please try again.");
      return;
    }

    clearApiToken(); // forget the API token so the next user starts clean
    router.push("/");
    router.refresh(); // makes server components (like this navbar) read the new session
  };

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label="Open account menu"
          className="cursor-pointer rounded-full shadow-brand outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <UserAvatar
            name={name}
            image={image}
            className="size-11 bg-linear-135/srgb from-emerald to-emerald-light text-base text-white"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={10}
          className="z-50 min-w-56 rounded-card border border-line bg-white p-2 shadow-lg shadow-sand-line/40"
        >
          <DropdownMenu.Label className="px-3 py-2">
            <p className="truncate text-sm font-bold text-ink">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{email}</p>
          </DropdownMenu.Label>
          <DropdownMenu.Separator className="my-1 h-px bg-line" />

          <DropdownMenu.Item asChild className={itemClass}>
            <Link href={dashboardHref}>Dashboard</Link>
          </DropdownMenu.Item>
          {profileHref && (
            <DropdownMenu.Item asChild className={itemClass}>
              <Link href={profileHref}>Profile</Link>
            </DropdownMenu.Item>
          )}
          <DropdownMenu.Item className={itemClass} onSelect={handleLogout}>
            Logout
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
