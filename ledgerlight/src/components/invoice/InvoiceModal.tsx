import { ArrowLeftRight } from "lucide-react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { formatMoney } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";
import { Modal } from "../ui/Modal";
import { DecisionPane } from "./DecisionPane";
import { InvoiceDocument } from "./InvoiceDocument";

const SWAP_MS = 720;
const SWAP_EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
/** Pane columns are 3fr (invoice) and 2fr (data) with a 1.5rem gap, inside the modal body. */
const GAP_REM = 1.5;

/** Where the divider between the panes sits, as a fraction of the pane area (the invoice pane is 3 of 5 parts). */
function splitAt(swapped: boolean): number {
  return swapped ? 0.4 : 0.6;
}

/** Split view: document preview and system/extracted data side by side, with a toggle that swaps their sides. */
export function InvoiceModal() {
  const caseId = useCaseStore((s) => s.invoiceCaseId);
  const cases = useCaseStore((s) => s.cases);
  const closeInvoice = useCaseStore((s) => s.closeInvoice);
  const current = useMemo(() => cases.find((x) => x.id === caseId), [cases, caseId]);
  // Keep the last case on screen while the exit animation plays.
  const lastRef = useRef(current);
  if (current) lastRef.current = current;
  const c = current ?? lastRef.current;

  const [swapped, setSwapped] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);
  const dataRef = useRef<HTMLDivElement>(null);
  const before = useRef<{ invoice: number; data: number } | null>(null);

  const swap = () => {
    if (!invoiceRef.current || !dataRef.current) return;
    before.current = { invoice: invoiceRef.current.getBoundingClientRect().left, data: dataRef.current.getBoundingClientRect().left };
    setSwapped((s) => !s);
  };

  /* FLIP: the panes reorder instantly, then each is animated from its old position back to identity. Only
     transforms run, and the elements are never remounted, so scroll positions and the floating decision bar are
     untouched. The wider invoice sheet glides in front while the data sheet dips and passes behind it. */
  useLayoutEffect(() => {
    const start = before.current;
    before.current = null;
    const invoice = invoiceRef.current;
    const data = dataRef.current;
    if (!start || !invoice || !data) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const run = (el: HTMLElement, from: number, front: boolean) => {
      const dx = from - el.getBoundingClientRect().left;
      if (Math.abs(dx) < 1) return;
      el.style.zIndex = front ? "20" : "10";
      const dip = front ? 1 : 0.93;
      const animation = el.animate(
        [
          { transform: `translateX(${dx}px) scale(1)`, opacity: 1 },
          { transform: `translateX(${dx / 2}px) scale(${dip})`, opacity: front ? 1 : 0.88, offset: 0.5 },
          { transform: "translateX(0) scale(1)", opacity: 1 },
        ],
        { duration: SWAP_MS, easing: SWAP_EASE },
      );
      const done = () => {
        el.style.zIndex = "";
      };
      animation.onfinish = done;
      animation.oncancel = done;
    };

    run(invoice, start.invoice, true);
    run(data, start.data, false);
  }, [swapped]);

  // The toggle sits on the divider, which moves with the panes; the title is kept clear of it.
  const split = splitAt(swapped);
  const dividerLeft = `calc(${GAP_REM}rem + (100% - ${GAP_REM * 3}rem) * ${split} + ${GAP_REM / 2}rem)`;
  const titleMax = `calc((100% - ${GAP_REM}rem) * ${split} + ${GAP_REM / 2}rem - 2rem)`;

  return (
    <Modal
      open={Boolean(current)}
      onClose={closeInvoice}
      variant="wide"
      title={c ? `${c.invoice.documentType} ${c.invoiceNumber}` : ""}
      subtitle={c ? `${c.vendor} · ${c.id} · ${formatMoney(Math.abs(c.amount), c.currency)}` : undefined}
      bodyClassName="overflow-hidden"
      titleStyle={{ maxWidth: titleMax }}
      headerAccessory={
        <button
          type="button"
          onClick={swap}
          aria-label="Swap invoice & data sides"
          title="Swap invoice & data sides"
          style={{ left: dividerLeft, transition: `left ${SWAP_MS}ms ${SWAP_EASE}` }}
          className="dgem-btn dgem-btn-md dgem-btn--icon dgem-btn--outlined absolute top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:inline-flex motion-reduce:!transition-none"
        >
          <ArrowLeftRight
            size={16}
            aria-hidden="true"
            className={cn("transition-transform ease-out motion-reduce:transition-none", swapped && "rotate-180")}
            style={{ transitionDuration: `${SWAP_MS}ms` }}
          />
        </button>
      }
    >
      {c && (
        <div
          className={cn(
            "grid min-h-0 gap-6",
            swapped ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]",
          )}
        >
          <div ref={invoiceRef} className={cn("relative min-h-0", swapped && "lg:order-2")}>
            <div className="dgem-scrollbar max-h-[72vh] overflow-y-auto rounded-lg bg-muted p-4">
              <InvoiceDocument c={c} />
            </div>
          </div>

          <div ref={dataRef} className={cn("relative min-h-0", swapped && "lg:order-1")}>
            <DecisionPane c={c} />
          </div>
        </div>
      )}
    </Modal>
  );
}
