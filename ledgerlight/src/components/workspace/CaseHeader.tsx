import { ArrowRight, FileText } from "lucide-react";
import { QUEUE_META, queueOf } from "../../lib/domain";
import { formatMoney } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase } from "../../types/case";
import { AnomalyBadge } from "../ui/AnomalyBadge";
import { StatusPill } from "../ui/StatusPill";

const SEVERITY_LABEL = { high: "High severity", medium: "Medium severity", low: "Low severity" } as const;

export function CaseHeader({ c }: { c: ApCase }) {
  const openInvoice = useCaseStore((s) => s.openInvoice);
  const queue = useCaseStore((s) => s.filters.queue);
  const setQueue = useCaseStore((s) => s.setQueue);
  const caseQueue = queueOf(c.caseStatus);
  const movedOut = queue !== "all" && queue !== caseQueue;

  return (
    <section aria-label="Selected case" className="dgem-card">
      <div className="dgem-card-body flex flex-wrap items-start justify-between gap-6">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <AnomalyBadge type={c.anomalyType} />
            <StatusPill status={c.caseStatus} />
            <span className="text-caption text-muted-foreground">{SEVERITY_LABEL[c.severity]}</span>
            {c.scenario === "unhappy" && <span className="dgem-tag dgem-tag-grey">Un-happy path</span>}
          </div>
          <h2 className="text-h2 font-medium">
            {c.anomalyLabel}
          </h2>
          <p className="text-body text-muted-foreground">
            {c.invoice.documentType} <span className="font-medium text-foreground">{c.invoiceNumber}</span> · {c.vendor} ({c.vendorId}) ·
            Case {c.id} · Company code {c.companyCode}
          </p>
          {movedOut && (
            <p className="flex flex-wrap items-center gap-2 text-caption text-muted-foreground">
              This case is no longer in your current view. It now sits under “{QUEUE_META[caseQueue].label}”.
              <button type="button" className="dgem-btn dgem-btn-xs dgem-btn--ghost gap-1" onClick={() => setQueue(caseQueue)}>
                Show it <ArrowRight size={12} aria-hidden="true" />
              </button>
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="text-display-light tabular-nums">{formatMoney(Math.abs(c.amount), c.currency)}</div>
          <div className="text-caption text-muted-foreground">{c.amount < 0 ? "Debit balance – vendor owes us" : "Gross invoice amount"}</div>
          <button type="button" className="dgem-btn dgem-btn-md dgem-btn--filled gap-2" onClick={() => openInvoice(c.id)}>
            <FileText size={16} aria-hidden="true" />
            View invoice
          </button>
        </div>
      </div>
    </section>
  );
}
