import Link from "next/link";
import { formatDateTime, formatTaka } from "@/lib/format";
import type { PaymentListItem } from "@/lib/payments";
import { TransactionStatusBadge } from "./transaction-status-badge";

type PaymentRowProps = { item: PaymentListItem; href: string };

// One payment in the history. The whole card links to the booking it belongs to.
export const PaymentRow = ({ item, href }: PaymentRowProps) => (
  <li>
    <Link
      href={href}
      className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-card border border-line bg-white p-4 outline-none transition-colors hover:bg-cream focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      <div className="min-w-0 flex-1 basis-48">
        <p className="truncate font-bold text-ink">{item.packageName}</p>
        {/* a customer sees the business, a manager sees the customer */}
        <p className="truncate text-sm text-ink-soft">{item.businessName ?? item.customerName}</p>
        <p className="truncate text-sm text-ink-soft">
          {item.paidAt ? `Paid ${formatDateTime(item.paidAt)}${item.method ? ` by ${item.method}` : ""}` : `Started ${formatDateTime(item.createdAt)}`}
        </p>
        <p className="truncate font-mono text-xs text-muted-foreground">{item.transactionId}</p>
      </div>

      <p className="text-sm font-bold text-ink">{formatTaka(item.amount)}</p>
      <TransactionStatusBadge status={item.status} />
    </Link>
  </li>
);
