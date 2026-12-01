import { useMemo, useRef } from "react";
import { formatMoney } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";
import { Modal } from "../ui/Modal";
import { DecisionPane } from "./DecisionPane";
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

          <DecisionPane c={c} />
        </div>
      )}
    </Modal>
  );
}
