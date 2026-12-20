import { type TransactionStatus, transactionStatusLabels } from "@/lib/payments";
import { cn } from "@/lib/utils";

const styles: Record<TransactionStatus, string> = {
  pending: "bg-saffron/30 text-copper-dark",
  paid: "bg-mint text-emerald-deep",
  failed: "bg-danger/10 text-danger",
  refunded: "bg-sand text-ink-soft",
};

// A coloured pill with the payment's status
export const TransactionStatusBadge = ({ status }: { status: TransactionStatus }) => (
  <span className={cn("inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold", styles[status])}>
    {transactionStatusLabels[status]}
  </span>
);
