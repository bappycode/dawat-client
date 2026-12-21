// Shown while a dashboard page is being prepared on the server
const DashboardLoading = () => (
  <div aria-label="Loading" role="status" className="grid gap-4 sm:grid-cols-3">
    {[1, 2, 3].map((card) => (
      <div key={card} className="h-32 animate-pulse rounded-card bg-sand" />
    ))}
  </div>
);

export default DashboardLoading;
