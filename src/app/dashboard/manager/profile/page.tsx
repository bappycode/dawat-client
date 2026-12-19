import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { BusinessProfileForm } from "@/components/profile/business-profile-form";
import { PersonalDetailsForm } from "@/components/profile/personal-details-form";
import { ProfileSection } from "@/components/profile/profile-section";
import { getMyBusinessProfile } from "@/lib/manager-profile";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Profile | Dawat Co" };

// A server page: it loads the data, the two small forms below are the only client parts.
const ManagerProfilePage = async () => {
  const [{ user }, profile] = await Promise.all([requireRole("manager"), getMyBusinessProfile()]);

  return (
    <>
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
