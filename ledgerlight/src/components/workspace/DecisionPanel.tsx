import { CheckCircle2 } from "lucide-react";
import { cn } from "../../lib/cn";
import { DECISION_LABEL } from "../../lib/domain";
import { formatDateTime } from "../../lib/format";
import { slaProgress, slaState } from "../../lib/sla";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase, SlaState } from "../../types/case";
import { SlaBadge } from "../ui/SlaBadge";
import { CaseActions } from "./CaseActions";
import { FieldCell, flaggedFields } from "./FieldGrid";
import { MiniInvoiceButton } from "./MiniInvoiceButton";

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
  const flagged = flaggedFields(c.fields);
  const suspected = flagged.filter((f) => f.isSuspected).length;
  const owner = c.assignedTo
    ? c.assignedTo === "Communicator Agent"
      ? `Communicator Agent → ${c.recommendation.targetRole}`
      : c.assignedTo
    : c.caseStatus === "resolved" || c.caseStatus === "dismissed"
      ? "Closed"
      : "You (AP Senior Accountant)";

  return (
    <div className="grid gap-6 border-t border-border pt-6 xl:grid-cols-[minmax(0,1fr)_1px_28rem]">
      <section aria-labelledby="decision-title" className="flex min-w-0 flex-col gap-4">
        <h3 id="decision-title" className="text-h4 font-medium">
          SLA &amp; Decision
        </h3>
        <div className="flex flex-col gap-6">
          <SlaMeter c={c} />
          <dl className="grid grid-cols-2 gap-4 text-body">
            <div>
              <dt className="text-caption text-muted-foreground">Current owner</dt>
              <dd className="mt-1 font-medium">{owner}</dd>
            </div>
            <div>
              <dt className="text-caption text-muted-foreground">Reviewer decision</dt>
              <dd className="mt-1 font-medium">{DECISION_LABEL[c.userDecision]}</dd>
            </div>
          </dl>
          <CaseActions c={c} />
        </div>
      </section>

      {/* Same 1px token colour as the divider above the audit trail; horizontal when stacked, vertical from xl. */}
      <div className="h-px bg-border xl:h-auto xl:w-px" role="separator" aria-orientation="vertical" />

      <section aria-labelledby="case-data-title" className="flex min-w-0 flex-col gap-4">
        <h3 id="case-data-title" className="text-h4 font-medium">
          Case Data
        </h3>
        <div className="flex gap-4">
          {/* Fixed A4-like tile: it never stretches with the number of flagged cards beside it. */}
          <MiniInvoiceButton onOpen={() => openInvoice(c.id)} className="h-[210px] w-[7.75rem] shrink-0 self-start" />

          {/* Flagged fields at a glance; the invoice view holds every field, verified ones included. */}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <h4 className="text-caption font-medium text-muted-foreground">
              Flagged fields · {suspected} suspected · {flagged.length - suspected} warning{flagged.length - suspected === 1 ? "" : "s"}
            </h4>
            {flagged.length > 0 ? (
              <ul className="dgem-scrollbar flex max-h-[26rem] flex-col gap-2 overflow-y-auto pr-1" aria-label="Flagged fields">
                {flagged.map((f) => (
                  <li key={f.key}>
                    <FieldCell f={f} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="flex items-center gap-2 text-body text-muted-foreground">
                <CheckCircle2 size={16} className="shrink-0 text-success-foreground" aria-hidden="true" />
                No flagged fields. Everything the agent checked is verified.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
