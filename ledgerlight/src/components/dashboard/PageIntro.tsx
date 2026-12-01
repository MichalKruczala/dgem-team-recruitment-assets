import { Bot, FastForward } from "lucide-react";
import { AGENT_RUN_AT, SCANNED_OPEN_ITEMS } from "../../lib/domain";
import { formatDateTime } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";

interface PageIntroProps {
  /** Overview shows the run summary; the queue keeps a one-line title so the work starts higher up the page. */
  variant: "overview" | "queue";
}

export function PageIntro({ variant }: PageIntroProps) {
  const demoNow = useCaseStore((s) => s.demoNow);
  const total = useCaseStore((s) => s.cases.length);
  const advanceClock = useCaseStore((s) => s.advanceClock);

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-h1 font-medium">{variant === "overview" ? "Month-end AP open-items review" : "Review queue"}</h1>
        <p className="mt-2 flex flex-wrap items-center gap-2 text-body text-muted-foreground">
          <Bot size={16} aria-hidden="true" className="text-foreground" />
          {variant === "overview"
            ? `Agent run ${formatDateTime(AGENT_RUN_AT)} · ${SCANNED_OPEN_ITEMS.toLocaleString("en-GB")} open items scanned across ERP, invoice workflow, ICC and IBI · ${total} anomalies flagged`
            : "Advisory only: the agent recommends, you decide. Nothing is posted to ERP."}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-caption text-muted-foreground">Demo clock</div>
          <div className="text-body font-medium tabular-nums">{formatDateTime(demoNow)}</div>
        </div>
        <button
          type="button"
          onClick={() => advanceClock(24)}
          className="dgem-btn dgem-btn-md dgem-btn--outlined gap-2"
          title="Move the demo clock forward one day and let the agent's SLA monitor run"
        >
          <FastForward size={16} aria-hidden="true" />
          Run SLA check +24h
        </button>
      </div>
    </div>
  );
}
