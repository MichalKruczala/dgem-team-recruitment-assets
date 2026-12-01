import { CheckCircle2, CircleSlash, Eraser, Info, Send, ShieldAlert, Undo2 } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/cn";
import { ESCALATION_ROLES, escalationRoleFor } from "../../lib/domain";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase } from "../../types/case";
import { DismissDialog, EscalateDialog, WriteOffDialog } from "./DecisionDialogs";

type DialogKind = "escalate" | "write_off" | "dismiss" | null;

interface CaseActionsProps {
  c: ApCase;
  /** "stack" for the narrow decision panel and modal sidebar. */
  layout?: "row" | "stack";
}

/** Reviewer decisions. Every action updates the store, appends history and raises a toast. */
export function CaseActions({ c, layout = "row" }: CaseActionsProps) {
  const sendToCommunicator = useCaseStore((s) => s.sendToCommunicator);
  const markResolved = useCaseStore((s) => s.markResolved);
  const reopenCase = useCaseStore((s) => s.reopenCase);
  const [dialog, setDialog] = useState<DialogKind>(null);

  const open = c.caseStatus === "new" || c.caseStatus === "in_review";
  const closed = c.caseStatus === "resolved" || c.caseStatus === "dismissed";
  const rec = c.recommendation.action;

  const canSend = open && c.dataComplete;
  const canEscalate = open || c.caseStatus === "handed_off";
  const canWriteOff = c.dataComplete && (open || c.caseStatus === "handed_off" || c.caseStatus === "escalated");
  const canResolve = !closed;

  const variant = (action: typeof rec) => (rec === action ? "dgem-btn--filled" : "dgem-btn--outlined");
  const stack = layout === "stack";
  const btn = cn("dgem-btn dgem-btn-md gap-2", stack && "w-full justify-start");

  let hint: string | null = null;
  if (!c.dataComplete && open) hint = "Data is incomplete, so the agent allows only escalation to a Human Operator.";
  else if (c.caseStatus === "handed_off") hint = "With the Communicator Agent. You can still escalate or close it.";
  else if (c.caseStatus === "escalated") hint = `Escalated to ${c.assignedTo ?? "the escalation owner"}. Close it once they confirm the outcome.`;
  else if (c.caseStatus === "write_off_proposed") hint = "Waiting for Financial Controller approval of the write-off.";
  else if (closed) hint = "Case closed. Reopen it if the issue comes back.";

  if (closed) {
    return (
      <div className="flex flex-col gap-3">
        {hint && <ActionHint text={hint} />}
        <button type="button" className={cn(btn, "dgem-btn--outlined self-start")} onClick={() => reopenCase(c.id)}>
          <Undo2 size={16} aria-hidden="true" />
          Reopen case
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className={cn("flex gap-2", stack ? "flex-col" : "flex-wrap")}>
        {canSend && (
          <button type="button" className={cn(btn, variant("send_to_communicator"))} onClick={() => sendToCommunicator(c.id)}>
            <Send size={16} aria-hidden="true" />
            Send to Communicator Agent
          </button>
        )}
        {canEscalate && (
          <button type="button" className={cn(btn, variant("escalate"))} onClick={() => setDialog("escalate")}>
            <ShieldAlert size={16} aria-hidden="true" />
            Escalate…
          </button>
        )}
        {canWriteOff && (
          <button type="button" className={cn(btn, variant("propose_write_off"))} onClick={() => setDialog("write_off")}>
            <Eraser size={16} aria-hidden="true" />
            Propose write-off…
          </button>
        )}
        {canResolve && (
          <button type="button" className={cn(btn, "dgem-btn--ghost")} onClick={() => markResolved(c.id)}>
            <CheckCircle2 size={16} aria-hidden="true" />
            Mark resolved
          </button>
        )}
        {open && (
          <button type="button" className={cn(btn, "dgem-btn--ghost")} onClick={() => setDialog("dismiss")}>
            <CircleSlash size={16} aria-hidden="true" />
            Dismiss as false positive
          </button>
        )}
      </div>
      {hint && <ActionHint text={hint} />}

      <EscalateDialog
        open={dialog === "escalate"}
        c={c}
        defaultRole={escalationRoleFor(c)}
        roles={ESCALATION_ROLES}
        onClose={() => setDialog(null)}
      />
      <WriteOffDialog open={dialog === "write_off"} c={c} onClose={() => setDialog(null)} />
      <DismissDialog open={dialog === "dismiss"} c={c} onClose={() => setDialog(null)} />
    </div>
  );
}

function ActionHint({ text }: { text: string }) {
  return (
    <p className="flex items-start gap-2 text-caption text-muted-foreground">
      <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
      {text}
    </p>
  );
}
