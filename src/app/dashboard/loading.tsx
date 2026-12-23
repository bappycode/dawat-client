import { PageSpinner } from "@/components/ui/spinner";

// Shown while a dashboard page is being prepared on the server, also right after signing in
const DashboardLoading = () => <PageSpinner />;

export default DashboardLoading;
