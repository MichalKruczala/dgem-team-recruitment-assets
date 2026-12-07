import { formatMoney } from "../../lib/format";
import type { ApCase } from "../../types/case";

const SEVERITY_LABEL = { high: "High severity", medium: "Medium severity", low: "Low severity" } as const;

/** Narrow, vertical case summary: problem, then money, then document, then vendor. */
export function CaseSummary({ c }: { c: ApCase }) {
  const debit = c.amount < 0;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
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
    </div>
  );
}
