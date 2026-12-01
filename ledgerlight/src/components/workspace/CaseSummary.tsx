import { ArrowRight } from "lucide-react";
import { QUEUE_META, queueOf } from "../../lib/domain";
import { formatMoney } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase } from "../../types/case";
import { AnomalyBadge } from "../ui/AnomalyBadge";
import { StatusPill } from "../ui/StatusPill";

const SEVERITY_LABEL = { high: "High severity", medium: "Medium severity", low: "Low severity" } as const;

/** Narrow, vertical case summary: problem, then money, then document, then vendor. */
export function CaseSummary({ c }: { c: ApCase }) {
  const queue = useCaseStore((s) => s.filters.queue);
  const setQueue = useCaseStore((s) => s.setQueue);
  const caseQueue = queueOf(c.caseStatus);
  const movedOut = queue !== "all" && queue !== caseQueue;
  const debit = c.amount < 0;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <AnomalyBadge type={c.anomalyType} />
          <StatusPill status={c.caseStatus} />
          <span className="text-caption text-muted-foreground">{SEVERITY_LABEL[c.severity]}</span>
          {c.scenario === "unhappy" && <span className="dgem-tag dgem-tag-grey">Un-happy path</span>}
        </div>
        <h2 className="text-h2 font-medium">{c.anomalyLabel}</h2>
      </div>

      <div>
        <div className="text-caption text-muted-foreground">{debit ? "Debit balance – vendor owes us" : "Gross invoice amount"}</div>
        <div className="text-display-light tabular-nums">{formatMoney(Math.abs(c.amount), c.currency)}</div>
      </div>

      <dl className="flex flex-col gap-3">
        <div>
          <dt className="text-caption text-muted-foreground">{c.invoice.documentType} number</dt>
          <dd className="break-words text-h4 font-medium">{c.invoiceNumber}</dd>
        </div>
        <div>
          <dt className="text-caption text-muted-foreground">Vendor</dt>
          <dd className="text-body font-medium">{c.vendor}</dd>
          <dd className="text-body text-muted-foreground">{c.vendorId}</dd>
          <dd className="text-body text-muted-foreground">Company code {c.companyCode}</dd>
        </div>
      </dl>

      {movedOut && (
        <p className="flex flex-wrap items-center gap-2 text-caption text-muted-foreground">
          This case is no longer in your current view. It now sits under “{QUEUE_META[caseQueue].label}”.
          <button type="button" className="dgem-btn dgem-btn-xs dgem-btn--ghost gap-1" onClick={() => setQueue(caseQueue)}>
            Show it <ArrowRight size={12} aria-hidden="true" />
          </button>
        </p>
      )}
    </div>
  );
}
