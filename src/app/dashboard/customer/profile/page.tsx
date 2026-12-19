import type { Metadata } from "next";
import { PageHeading } from "@/components/dashboard/page-heading";
import { PersonalDetailsForm } from "@/components/profile/personal-details-form";
import { ProfileSection } from "@/components/profile/profile-section";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Profile | Dawat Co" };

const CustomerProfilePage = async () => {
  const { user } = await requireRole("customer");

  return (
    <>
      <PageHeading title="Your" accent="profile" description="Your photo and contact details." />
      <ProfileSection id="personal" title="Personal details" description="Your name, photo and phone number.">
        <PersonalDetailsForm user={{ name: user.name, email: user.email, phone: user.phone, image: user.image }} />
      </ProfileSection>
    </>
  );
};

export default CustomerProfilePage;
