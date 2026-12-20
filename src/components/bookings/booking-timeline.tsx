import { type BookingDetails, statusLabels } from "@/lib/bookings";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

// What happened to the booking and when, oldest first. The last line is the current status.
export const BookingTimeline = ({ history }: { history: BookingDetails["statusHistory"] }) => (
  <ol className="space-y-5">
    {history.map((change, index) => {
      const isCurrent = index === history.length - 1;

      return (
        <li key={`${change.status}-${change.at}`} className="relative flex gap-4">
          {/* the dot, and a line down to the next one */}
          <span
            aria-hidden="true"
            className={cn(
              "relative z-10 mt-1.5 size-3 shrink-0 rounded-full border-2",
              isCurrent ? "border-emerald bg-emerald" : "border-emerald-light bg-white",
            )}
          />
          {!isCurrent && <span aria-hidden="true" className="absolute top-5 bottom-[-1.25rem] left-[5px] w-0.5 bg-line" />}
          <div>
            <p className={cn("font-semibold", isCurrent ? "text-ink" : "text-ink-soft")}>{statusLabels[change.status]}</p>
            <p className="text-sm text-muted-foreground">{formatDateTime(change.at)}</p>
            {change.note && <p className="mt-1 text-sm text-ink-soft">{change.note}</p>}
          </div>
        </li>
      );
    })}
  </ol>
);
