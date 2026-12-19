import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";
import { SocialLogin } from "@/components/auth/social-login";
import { dashboardPathFor } from "@/lib/roles";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Create account | Dawat Co" };

const RegisterPage = async () => {
  const session = await getSession();
  if (session) {
    redirect(dashboardPathFor(session.user.role));
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="It takes a minute. Then find a package and book your event."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-emerald hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
      <SocialLogin next={null} />
    </AuthCard>
  );
};

export default RegisterPage;
