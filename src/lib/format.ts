// 1250 -> "৳1,250". "en-US" gives plain thousands commas, which is what the design shows.
export const formatTaka = (amount: number) => `৳${amount.toLocaleString("en-US")}`;

// The day of an event: "28 Dec 2026". The API stores it as that day at 00:00 UTC, so we read it in UTC
// (reading it in the viewer's time zone could show the day before).
export const formatEventDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// A moment in time, shown in Bangladesh time: "20 Dec 2026, 3:45 pm"
export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  });

// Who a booking or payment is between. A customer gets only the business, a manager only the customer,
// an admin gets both.
export const partiesLine = ({ businessName, customerName }: { businessName?: string; customerName?: string }) =>
  businessName && customerName ? `${businessName} · for ${customerName}` : (businessName ?? customerName);
