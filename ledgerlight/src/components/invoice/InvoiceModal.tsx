import { CircleAlert } from "lucide-react";
import { useMemo, useRef } from "react";
import { formatMoney } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";
import { AnomalyBadge } from "../ui/AnomalyBadge";
import { Modal } from "../ui/Modal";
import { StatusPill } from "../ui/StatusPill";
import { CaseActions } from "../workspace/CaseActions";
import { SlaMeter } from "../workspace/DecisionPanel";
import { FieldGrid } from "../workspace/FieldGrid";
import { InvoiceDocument } from "./InvoiceDocument";

/** Split view: document preview left, system/extracted data and decisions right. */
export function InvoiceModal() {
  const caseId = useCaseStore((s) => s.invoiceCaseId);
  const cases = useCaseStore((s) => s.cases);
  const closeInvoice = useCaseStore((s) => s.closeInvoice);
  const current = useMemo(() => cases.find((x) => x.id === caseId), [cases, caseId]);
  // Keep the last case on screen while the exit animation plays.
  const lastRef = useRef(current);
  if (current) lastRef.current = current;
  const c = current ?? lastRef.current;

  return (
    <Modal
      open={Boolean(current)}
      onClose={closeInvoice}
      variant="wide"
      title={c ? `${c.invoice.documentType} ${c.invoiceNumber}` : ""}
      subtitle={c ? `${c.vendor} · ${c.id} · ${formatMoney(Math.abs(c.amount), c.currency)}` : undefined}
      bodyClassName="overflow-hidden"
    >
      {c && (
        <div className="grid min-h-0 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="dgem-scrollbar max-h-[72vh] overflow-y-auto rounded-lg bg-muted p-4">
            <InvoiceDocument c={c} />
          </div>

          <div className="dgem-scrollbar flex max-h-[72vh] flex-col gap-6 overflow-y-auto pr-2">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <AnomalyBadge type={c.anomalyType} />
                <StatusPill status={c.caseStatus} />
              </div>
              <h3 className="text-h3 font-medium">{c.anomalyLabel}</h3>
              <p className="text-body text-muted-foreground">{c.rootCause.summary}</p>
              <p className="flex items-start gap-2 text-body">
                <CircleAlert size={16} className="mt-0.5 shrink-0 text-danger-foreground" aria-hidden="true" />
                <span>
                  <span className="font-medium">Agent recommends:</span> {c.recommendation.title}
                </span>
              </p>
            </div>

            <SlaMeter c={c} />

            <div className="flex flex-col gap-2">
              <h4 className="text-h4 font-medium">System vs. extracted data</h4>
              <FieldGrid fields={c.fields} compact />
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-h4 font-medium">Decide</h4>
              <CaseActions c={c} layout="stack" />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
