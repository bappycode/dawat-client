import type { BookingDetails } from "@/lib/bookings";
import { formatDateTime } from "@/lib/format";

// The problem the customer reported, and the admin's answer once there is one
export const BookingIssue = ({ issue }: { issue: NonNullable<BookingDetails["issue"]> }) => (
  <div role="status" className="space-y-2 rounded-card bg-sand p-4 text-sm text-ink">
    <p className="font-semibold">{issue.status === "open" ? "Issue reported" : "Issue resolved"}</p>
    <p className="break-words">{issue.message}</p>
    <p className="text-xs text-ink-soft">{formatDateTime(issue.reportedAt)}</p>
    {issue.reply && (
      <p className="border-t border-line pt-2 break-words">
        <span className="font-semibold">Admin reply:</span> {issue.reply}
      </p>
    )}
  </div>
);
