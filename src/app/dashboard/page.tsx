import { redirect } from "next/navigation";
import { dashboardPathFor } from "@/lib/roles";
import { getSession } from "@/lib/session";

// "/dashboard" has no page of its own: it sends each person to the dashboard for their role.
// Google sign-in lands here, because we do not know the role until the person is back.
const DashboardPage = async () => {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  redirect(dashboardPathFor(session.user.role));
};

export default DashboardPage;
