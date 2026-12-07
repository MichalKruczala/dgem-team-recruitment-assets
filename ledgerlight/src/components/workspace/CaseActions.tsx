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
  /** "stack" for the narrow decision panel and modal sidebar, "bar" for the compact floating bar. */
  layout?: "row" | "stack" | "bar";
  /** Called after an action that hands the case off or closes it (not after Reopen), so a host such as the
   *  invoice modal can close and let the user see the toast on the workspace beneath. */
  onActionDone?: () => void;
}

/** Reviewer decisions. Every action updates the store, appends history and raises a toast. */
export function CaseActions({ c, layout = "row", onActionDone }: CaseActionsProps) {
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
  const compact = layout === "bar";
  /** Dashboard: buttons fill the column (one per line, two per line from 1380px) so they align with the SLA bar above. */
  const row = layout === "row";
  const iconSize = 16;
  // The floating bar is a primary decision surface: 36px tall (up from 24px) with a 14px label, so it is easy to spot.
  const btn = compact ? "dgem-btn dgem-btn-md h-9 gap-2 px-3 text-body" : cn("dgem-btn dgem-btn-md gap-2", (stack || row) && "w-full justify-start");
  /** Compact buttons use a short visible label; the full one stays as the accessible name and tooltip. */
  const text = (full: string, short: string) => (compact ? { label: short, full } : { label: full, full });

  let hint: string | null = null;
  if (!c.dataComplete && open) hint = "Data is incomplete, so the agent allows only escalation to a Human Operator.";
  else if (c.caseStatus === "handed_off") hint = "With the Communicator Agent. You can still escalate or close it.";
  else if (c.caseStatus === "escalated") hint = `Escalated to ${c.assignedTo ?? "the escalation owner"}. Close it once they confirm the outcome.`;
  else if (c.caseStatus === "write_off_proposed") hint = "Waiting for Financial Controller approval of the write-off.";
  else if (closed) hint = "Case closed. Reopen it if the issue comes back.";

  const WIDE = row ? "min-[1380px]:col-span-2" : "";
  // Secondary buttons pair up two per line; if one is left over it takes the full width instead of leaving a gap.
  const secondary = [canEscalate, canWriteOff, canResolve, open].filter(Boolean).length;
  const lastSecondary = open ? "dismiss" : canResolve ? "resolve" : canWriteOff ? "writeOff" : "escalate";
  const spanIfLast = (key: string) => (row && secondary % 2 === 1 && lastSecondary === key ? "min-[1380px]:col-span-2" : "");

  const reopen = text("Reopen case", "Reopen");
  if (closed) {
    return (
      <div className="flex flex-col gap-3">
        {hint && !compact && <ActionHint text={hint} />}
        <button
          type="button"
          className={cn(btn, "dgem-btn--outlined self-start")}
          aria-label={reopen.full}
          onClick={() => reopenCase(c.id)}
        >
          <Undo2 size={iconSize} aria-hidden="true" />
          {reopen.label}
        </button>
      </div>
    );
  }

  const send = text("Send to Communicator Agent", "Send");
  const escalate = text("Escalate…", "Escalate…");
  const writeOff = text("Propose write-off…", "Write-off…");
  const resolve = text("Mark resolved", "Resolve");
  const dismiss = text("Dismiss as false positive", "Dismiss");

  return (
    <div className="flex flex-col gap-3">
      <div className={cn("gap-2", row ? "grid grid-cols-1 min-[1380px]:grid-cols-2" : "flex", stack && "flex-col", compact && "flex-wrap")}>
        {canSend && (
          <button type="button" className={cn(btn, variant("send_to_communicator"), WIDE)} aria-label={send.full} title={send.full} onClick={() => {
              sendToCommunicator(c.id);
              onActionDone?.();
            }}
          >
            <Send size={iconSize} aria-hidden="true" />
            {send.label}
          </button>
        )}
        {canEscalate && (
          <button type="button" className={cn(btn, variant("escalate"), spanIfLast("escalate"))} aria-label={escalate.full} title={escalate.full} onClick={() => setDialog("escalate")}>
            <ShieldAlert size={iconSize} aria-hidden="true" />
            {escalate.label}
          </button>
        )}
        {canWriteOff && (
          <button type="button" className={cn(btn, variant("propose_write_off"), spanIfLast("writeOff"))} aria-label={writeOff.full} title={writeOff.full} onClick={() => setDialog("write_off")}>
            <Eraser size={iconSize} aria-hidden="true" />
            {writeOff.label}
          </button>
        )}
        {canResolve && (
          <button type="button" className={cn(btn, "dgem-btn--outlined", spanIfLast("resolve"))} aria-label={resolve.full} title={resolve.full} onClick={() => {
              markResolved(c.id);
              onActionDone?.();
            }}
          >
            <CheckCircle2 size={iconSize} aria-hidden="true" />
            {resolve.label}
          </button>
        )}
        {open && (
          <button type="button" className={cn(btn, "dgem-btn--outlined", spanIfLast("dismiss"))} aria-label={dismiss.full} title={dismiss.full} onClick={() => setDialog("dismiss")}>
            <CircleSlash size={iconSize} aria-hidden="true" />
            {dismiss.label}
          </button>
        )}
      </div>
      {hint && !compact && <ActionHint text={hint} />}

      <EscalateDialog
        open={dialog === "escalate"}
        onDone={onActionDone}
        c={c}
        defaultRole={escalationRoleFor(c)}
        roles={ESCALATION_ROLES}
        onClose={() => setDialog(null)}
      />
      <WriteOffDialog open={dialog === "write_off"} c={c} onClose={() => setDialog(null)} onDone={onActionDone} />
      <DismissDialog open={dialog === "dismiss"} c={c} onClose={() => setDialog(null)} onDone={onActionDone} />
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
