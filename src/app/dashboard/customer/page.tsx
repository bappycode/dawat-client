import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder";
import { MeCard } from "@/components/dashboard/me-card";

const CustomerDashboardPage = () => (
  <DashboardPlaceholder
    title="Customer dashboard"
    message="Your bookings, payments and profile will appear here soon."
  >
    <MeCard />
  </DashboardPlaceholder>
);

export default CustomerDashboardPage;
