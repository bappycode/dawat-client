import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { dashboardPathFor } from "@/lib/roles";
import { safeRedirectPath } from "@/lib/safe-redirect";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in | Dawat Co" };

const LoginPage = async ({ searchParams }: { searchParams: Promise<{ next?: string }> }) => {
  // Someone who is already signed in has no need for this page
  const session = await getSession();
  if (session) {
    redirect(dashboardPathFor(session.user.role));
  }

  const { next } = await searchParams;

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to book catering, track your events and pay."
      footer={
        <>
          New to Dawat Co?{" "}
          <Link href="/register" className="font-semibold text-emerald hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm next={safeRedirectPath(next)} />
    </AuthCard>
  );
};

export default LoginPage;
