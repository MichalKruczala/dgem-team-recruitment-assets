import { ScanSearch } from "lucide-react";
import { cn } from "../../lib/cn";
import { DECISION_LABEL } from "../../lib/domain";
import { formatDateTime } from "../../lib/format";
import { slaProgress, slaState } from "../../lib/sla";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase, SlaState } from "../../types/case";
import { SlaBadge } from "../ui/SlaBadge";
import { CaseActions } from "./CaseActions";

const SLA_FILL: Record<SlaState, string> = {
  on_track: "",
  at_risk: "!bg-yellow",
  breached: "!bg-red",
  met: "!bg-green",
};

export function SlaMeter({ c }: { c: ApCase }) {
  const now = useCaseStore((s) => s.demoNow);
  const state = slaState(c, now);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-caption text-muted-foreground">{c.sla.policy}</span>
        <SlaBadge c={c} />
      </div>
      <div className="dgem-progress-bar w-full" role="progressbar" aria-label="SLA time used" aria-valuenow={Math.round(slaProgress(c, now) * 100)} aria-valuemin={0} aria-valuemax={100}>
        <div className={cn("dgem-progress-bar-fill", SLA_FILL[state])} style={{ width: `${slaProgress(c, now) * 100}%` }} />
      </div>
      <div className="flex justify-between text-caption text-muted-foreground">
        <span>Opened {formatDateTime(c.sla.openedAt)}</span>
        <span>Due {formatDateTime(c.sla.dueAt)}</span>
      </div>
    </div>
  );
}

export function DecisionPanel({ c }: { c: ApCase }) {
  const openInvoice = useCaseStore((s) => s.openInvoice);
  const owner = c.assignedTo
    ? c.assignedTo === "Communicator Agent"
      ? `Communicator Agent → ${c.recommendation.targetRole}`
      : c.assignedTo
    : c.caseStatus === "resolved" || c.caseStatus === "dismissed"
      ? "Closed"
      : "You (AP Senior Accountant)";

  return (
    <section aria-labelledby="decision-title" className="flex flex-col gap-6 border-t border-border pt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="decision-title" className="text-h4 font-medium">
          Decision &amp; SLA
        </h3>
        <button type="button" className="dgem-btn dgem-btn-md dgem-btn--outlined gap-2" onClick={() => openInvoice(c.id)}>
          <ScanSearch size={16} aria-hidden="true" />
          View invoice &amp; decide
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <SlaMeter c={c} />
        <dl className="flex flex-col gap-3 text-body">
          <div>
            <dt className="text-caption text-muted-foreground">Current owner</dt>
            <dd className="mt-1 font-medium">{owner}</dd>
          </div>
          <div>
            <dt className="text-caption text-muted-foreground">Reviewer decision</dt>
            <dd className="mt-1 font-medium">{DECISION_LABEL[c.userDecision]}</dd>
          </div>
        </dl>
      </div>

      <CaseActions c={c} />
    </section>
  );
}
