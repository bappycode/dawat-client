import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { BusinessProfileForm } from "@/components/profile/business-profile-form";
import { PersonalDetailsForm } from "@/components/profile/personal-details-form";
import { ProfileSection } from "@/components/profile/profile-section";
import { getMyBusinessProfile } from "@/lib/manager-profile";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Profile | Dawat Co" };

// A server page: it loads the data, the two small forms below are the only client parts.
const ManagerProfilePage = async ({ searchParams }: PageProps<"/dashboard/manager/profile">) => {
  const [{ user }, profile, { setup }] = await Promise.all([requireRole("manager"), getMyBusinessProfile(), searchParams]);

  return (
    <>
      {/* The "Add a package" page sends managers here when the business is not set up yet */}
      {setup === "package" && !profile && (
        <p role="status" className="rounded-card border border-saffron bg-saffron/10 px-5 py-4 text-sm font-medium text-ink">
          Set up your business first. Customers see these details on every package, so you need them before adding one.
        </p>
      )}
      <PageHeading
        title="Your"
        accent="profile"
        description={
          profile
            ? "Customers see your business details on every package you publish."
            : "Set up your business first. You need it before you can add packages."
        }
      />
      <ProfileSection
        id="business"
        title="Business"
        description="The name, story and contact details customers see on your packages."
      >
        <BusinessProfileForm profile={profile} />
      </ProfileSection>
      <ProfileSection id="personal" title="Personal details" description="Your own name and phone number. Only you and the team see these.">
        <PersonalDetailsForm user={{ name: user.name, email: user.email, phone: user.phone, image: user.image }} />
      </ProfileSection>
    </>
  );
};

export default ManagerProfilePage;
