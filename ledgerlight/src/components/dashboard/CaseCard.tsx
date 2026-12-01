import { AlertCircle } from "lucide-react";
import { cn } from "../../lib/cn";
import { formatMoney } from "../../lib/format";
import type { ApCase } from "../../types/case";
import { AnomalyBadge } from "../ui/AnomalyBadge";
import { SlaBadge } from "../ui/SlaBadge";
import { StatusPill } from "../ui/StatusPill";

interface CaseCardProps {
  c: ApCase;
  selected: boolean;
  onSelect: (id: string) => void;
  className?: string;
}

export function CaseCard({ c, selected, onSelect, className }: CaseCardProps) {
  const suspected = c.fields.filter((f) => f.isSuspected).length;
  const debit = c.amount < 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(c.id)}
      aria-pressed={selected}
      aria-label={`${c.id}, invoice ${c.invoiceNumber}, ${c.vendor}`}
      className={cn(
        "dgem-card flex shrink-0 flex-col gap-3 p-4 text-left transition-shadow duration-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        selected && "bg-background shadow-md ring-2 ring-primary",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <AnomalyBadge type={c.anomalyType} short />
        <StatusPill status={c.caseStatus} />
      </div>

      <div className="min-w-0">
        <div className="truncate text-h4 font-medium">{c.invoiceNumber}</div>
        <div className="mt-1 truncate text-caption text-muted-foreground">
          {c.id} · {c.vendor}
        </div>
      </div>

      <div className="text-caption text-foreground line-clamp-2 min-h-[2.8em]">{c.anomalyLabel}</div>

      <div className="mt-auto flex items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="text-h3 font-medium tabular-nums">{formatMoney(Math.abs(c.amount), c.currency)}</div>
          <div className="text-caption text-muted-foreground">{debit ? "Debit balance" : "Gross amount"}</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <SlaBadge c={c} />
          {suspected > 0 && (
            <span className="inline-flex items-center gap-1 text-caption text-danger-foreground">
              <AlertCircle size={12} aria-hidden="true" />
              {suspected} suspected
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function CaseCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("dgem-card flex shrink-0 flex-col gap-3 p-4", className)} aria-hidden="true">
      <div className="dgem-skeleton h-5 w-24 rounded-full" />
      <div className="dgem-skeleton h-4 w-40 rounded" />
      <div className="dgem-skeleton h-3 w-32 rounded" />
      <div className="dgem-skeleton mt-auto h-6 w-28 rounded" />
    </div>
  );
}
