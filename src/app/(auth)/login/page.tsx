import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { SocialLogin } from "@/components/auth/social-login";
import { loginErrorMessage } from "@/lib/auth-errors";
import { dashboardPathFor } from "@/lib/roles";
import { safeRedirectPath } from "@/lib/safe-redirect";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Sign in | Dawat Co" };

type LoginPageProps = { searchParams: Promise<{ next?: string; error?: string }> };

const LoginPage = async ({ searchParams }: LoginPageProps) => {
  // Someone who is already signed in has no need for this page
  const session = await getSession();
  if (session) {
    redirect(dashboardPathFor(session.user.role));
  }

  const { next, error } = await searchParams;
  const errorMessage = loginErrorMessage(error);
  const nextPath = safeRedirectPath(next);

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
      {errorMessage && (
        <p role="alert" className="mb-5 rounded-lg bg-danger/10 px-4 py-3 text-sm text-danger">
          {errorMessage}
        </p>
      )}
      <LoginForm next={nextPath} />
      <SocialLogin next={nextPath} />
    </AuthCard>
  );
};

export default LoginPage;
