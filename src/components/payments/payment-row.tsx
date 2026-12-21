import { ListCard } from "@/components/dashboard/list-card";
import { formatDateTime, formatTaka, partiesLine } from "@/lib/format";
import type { PaymentListItem } from "@/lib/payments";
import { TransactionStatusBadge } from "./transaction-status-badge";

type PaymentRowProps = { item: PaymentListItem; href?: string };

// One payment in the history. The card links to the booking it belongs to, when there is a page for it.
export const PaymentRow = ({ item, href }: PaymentRowProps) => (
  <ListCard href={href}>
    <div className="min-w-0 flex-1 basis-48">
      <p className="truncate font-bold text-ink">{item.packageName}</p>
      <p className="truncate text-sm text-ink-soft">{partiesLine(item)}</p>
      <p className="truncate text-sm text-ink-soft">
        {item.paidAt ? `Paid ${formatDateTime(item.paidAt)}${item.method ? ` by ${item.method}` : ""}` : `Started ${formatDateTime(item.createdAt)}`}
      </p>
      <p className="truncate font-mono text-xs text-muted-foreground">{item.transactionId}</p>
    </div>

    <p className="text-sm font-bold text-ink">{formatTaka(item.amount)}</p>
    <TransactionStatusBadge status={item.status} />
  </ListCard>
);
