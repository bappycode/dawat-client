import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type Role = "customer" | "manager" | "admin";

// Reads the session cookie from the incoming request. Returns null if nobody is signed in.
export const getSession = async () => {
  return auth.api.getSession({ headers: await headers() });
};

// Use at the top of a protected layout or page.
// Not signed in -> /login. Signed in but wrong role or suspended -> /unauthorized.
export const requireRole = async (...allowedRoles: Role[]) => {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }
  const { role, status } = session.user;

  // A missing role counts as "not allowed" (fail closed)
  if (status !== "active" || !role || !allowedRoles.includes(role)) {
    redirect("/unauthorized");
  }

  return session;
};
