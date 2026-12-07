import { CircleAlert } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase } from "../../types/case";
import { AnomalyBadge } from "../ui/AnomalyBadge";
import { StatusPill } from "../ui/StatusPill";
import { CaseActions } from "../workspace/CaseActions";
import { SlaMeter } from "../workspace/DecisionPanel";
import { FieldGrid } from "../workspace/FieldGrid";

/** The floating bar appears once the reader has scrolled past the top, where the flagged fields sit. */
const SHOW_AFTER_PX = 40;
/** The inline "Decide" section counts as reachable once its top edge is this far inside the visible area. */
const INLINE_REACHED_PX = 16;

/** Right-hand pane of the invoice modal: case facts, system vs. extracted data and the decision. */
export function DecisionPane({ c }: { c: ApCase }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const decideRef = useRef<HTMLDivElement>(null);
  const [barVisible, setBarVisible] = useState(false);
  const closeInvoice = useCaseStore((s) => s.closeInvoice);

  const evaluate = useCallback(() => {
    const scroller = scrollRef.current;
    const decide = decideRef.current;
    if (!scroller || !decide) return;
    const scrolled = scroller.scrollTop > SHOW_AFTER_PX;
    // Once the inline controls scroll into view the bar steps aside, so the actions never appear twice.
    const inlineReached = decide.offsetTop < scroller.scrollTop + scroller.clientHeight - INLINE_REACHED_PX;
    setBarVisible(scrolled && !inlineReached);
  }, []);

  useEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    evaluate();
    scroller.addEventListener("scroll", evaluate, { passive: true });
    // Toggling "Show flagged only" or a status change resizes the content without a scroll event.
    const observer = new ResizeObserver(evaluate);
    observer.observe(scroller);
    if (scroller.firstElementChild) observer.observe(scroller.firstElementChild);
    return () => {
      scroller.removeEventListener("scroll", evaluate);
      observer.disconnect();
    };
  }, [evaluate]);

  return (
    <div className="relative min-h-0 rounded-lg border border-border bg-background p-4 shadow-sm">
      <div ref={scrollRef} className="dgem-scrollbar relative max-h-[calc(72vh-2rem-2px)] overflow-y-auto pr-2">
        <div className="flex flex-col gap-6">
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
            <FieldGrid fields={c.fields} />
          </div>

          <div ref={decideRef} className="flex flex-col gap-2">
            <h4 className="text-h4 font-medium">Decide</h4>
            <CaseActions c={c} layout="stack" onActionDone={closeInvoice} />
          </div>
        </div>
      </div>

      <div
        role="region"
        aria-label="Quick decision"
        inert={!barVisible}
        className={cn(
          "absolute bottom-4 left-4 right-6 z-10 rounded-lg border border-border bg-background p-4 shadow-lg transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
          barVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <CaseActions c={c} layout="bar" onActionDone={closeInvoice} />
      </div>
    </div>
  );
}
