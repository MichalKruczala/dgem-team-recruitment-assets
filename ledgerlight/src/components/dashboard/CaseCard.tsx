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
  /** Width / sizing utilities for the outer wrapper (the badge floats over its top edge). */
  className?: string;
}

/** `new` and `in review` get a solid edge badge; every other status keeps its AGEM status pill. */
function EdgeBadge({ c }: { c: ApCase }) {
  const base = "absolute -top-3 right-3 z-10 shadow-sm";
  if (c.caseStatus === "new") {
    return <span className={cn(base, "rounded-full bg-dgem-green px-3 py-0.5 text-small font-medium text-dgem-dark-blue")}>New</span>;
  }
  if (c.caseStatus === "in_review") {
    return <span className={cn(base, "rounded-full bg-dgem-orange px-3 py-0.5 text-small font-medium text-dgem-dark-blue")}>In review</span>;
  }
  return <StatusPill status={c.caseStatus} className={base} />;
}

export function CaseCard({ c, selected, onSelect, className }: CaseCardProps) {
  const suspected = c.fields.filter((f) => f.isSuspected).length;
  const debit = c.amount < 0;

  return (
    // The card clips its content (overflow: hidden), so the badge is a sibling placed over the card's top edge.
    <div className={cn("relative shrink-0", className)}>
      <EdgeBadge c={c} />
      <button
        type="button"
        onClick={() => onSelect(c.id)}
        aria-pressed={selected}
        aria-label={`${c.id}, invoice ${c.invoiceNumber}, ${c.vendor}`}
        className={cn(
          "dgem-card h-full w-full gap-2 p-3 pt-4 text-left transition-shadow duration-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          selected && "bg-background shadow-md ring-2 ring-primary",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <AnomalyBadge type={c.anomalyType} short />
          <SlaBadge c={c} />
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-h4 font-medium">{c.invoiceNumber}</span>
          <span className="shrink-0 text-h4 font-medium tabular-nums" title={debit ? "Debit balance" : "Gross amount"}>
            {debit && "−"}
            {formatMoney(Math.abs(c.amount), c.currency)}
          </span>
        </div>

        <div className="truncate text-caption text-muted-foreground">
          {c.id} · {c.vendor}
        </div>

        <div className="flex items-center justify-between gap-2 text-caption">
          <span className="min-w-0 flex-1 truncate">{c.anomalyLabel}</span>
          {suspected > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1 text-danger-foreground">
              <AlertCircle size={12} aria-hidden="true" />
              {suspected}
            </span>
          )}
        </div>
      </button>
    </div>
  );
}

export function CaseCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("dgem-card shrink-0 gap-2 p-3 pt-4", className)} aria-hidden="true">
      <div className="dgem-skeleton h-5 w-24 rounded-full" />
      <div className="dgem-skeleton h-4 w-40 rounded" />
      <div className="dgem-skeleton h-3 w-32 rounded" />
      <div className="dgem-skeleton h-3 w-44 rounded" />
    </div>
  );
}
