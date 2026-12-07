import { CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { cn } from "../../lib/cn";
import { isWriteOffEligible, writeOffCriteria } from "../../lib/domain";
import { formatMoney } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase, StakeholderRole } from "../../types/case";
import { Modal } from "../ui/Modal";
import { RadioGroup } from "../ui/RadioGroup";

interface DialogProps {
  /** Runs after the action is confirmed and the dialog has closed (e.g. to close a parent modal). */
  onDone?: () => void;
  open: boolean;
  c: ApCase;
  onClose: () => void;
}

function NoteField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  const id = useId();
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-body text-muted-foreground">
        {label}
      </label>
      <textarea id={id} rows={3} className="dgem-textarea" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function EscalateDialog({ open, c, onClose, onDone, defaultRole, roles }: DialogProps & { defaultRole: StakeholderRole; roles: StakeholderRole[] }) {
  const escalateCase = useCaseStore((s) => s.escalateCase);
  const [role, setRole] = useState<StakeholderRole>(defaultRole);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (open) {
      setRole(defaultRole);
      setNote("");
    }
  }, [open, defaultRole]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="confirm"
      title="Escalate case"
      subtitle={`${c.id} · ${c.invoiceNumber}`}
      footer={
        <>
          <button type="button" className="dgem-btn dgem-btn-md dgem-btn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            data-autofocus
            className="dgem-btn dgem-btn-md dgem-btn--filled"
            onClick={() => {
              escalateCase(c.id, role, note.trim());
              onClose();
              onDone?.();
            }}
          >
            Escalate to {role}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <RadioGroup
          label="Escalate to"
          value={role}
          onChange={setRole}
          options={roles.map((r) => ({
            value: r,
            label: r,
            hint: r === defaultRole ? "Suggested by the escalation matrix" : undefined,
          }))}
        />
        <NoteField label="Note for the recipient (optional)" value={note} onChange={setNote} placeholder="What should they look at first?" />
      </div>
    </Modal>
  );
}

export function WriteOffDialog({ open, c, onClose, onDone }: DialogProps) {
  const proposeWriteOff = useCaseStore((s) => s.proposeWriteOff);
  const [justification, setJustification] = useState("");
  const criteria = writeOffCriteria(c);
  const eligible = isWriteOffEligible(c);

  useEffect(() => {
    if (open) setJustification("");
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="confirm"
      title="Propose write-off"
      subtitle={`${c.id} · ${formatMoney(Math.abs(c.amount))} · routed to the Financial Controller`}
      footer={
        <>
          <button type="button" className="dgem-btn dgem-btn-md dgem-btn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            data-autofocus
            className="dgem-btn dgem-btn-md dgem-btn--filled"
            onClick={() => {
              proposeWriteOff(c.id, justification.trim());
              onClose();
              onDone?.();
            }}
          >
            {eligible ? "Submit proposal" : "Submit as exception"}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <ul className="flex flex-col gap-2" aria-label="Write-off criteria">
          {criteria.map((r) => (
            <li key={r.label} className="flex items-start gap-2 text-body">
              {r.met ? (
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success-foreground" aria-label="Met" />
              ) : (
                <XCircle size={16} className="mt-0.5 shrink-0 text-danger-foreground" aria-label="Not met" />
              )}
              <span>
                {r.label}
                <span className="block text-caption text-muted-foreground">{r.detail}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className={cn("text-body", eligible ? "text-success-foreground" : "text-warning-foreground")}>
          {eligible
            ? "All criteria met. The proposal goes to the Financial Controller with the evidence pack."
            : "Not all criteria are met. The proposal will be flagged as an exception for the Financial Controller."}
        </p>
        <NoteField
          label="Justification (optional)"
          value={justification}
          onChange={setJustification}
          placeholder="Recovery attempts, legal view, cost of recovery…"
        />
      </div>
    </Modal>
  );
}

export function DismissDialog({ open, c, onClose, onDone }: DialogProps) {
  const dismissCase = useCaseStore((s) => s.dismissCase);
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (open) setReason("");
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="confirm"
      title="Dismiss as false positive?"
      subtitle={`${c.id} · ${c.anomalyLabel}`}
      footer={
        <>
          <button type="button" className="dgem-btn dgem-btn-md dgem-btn--ghost" onClick={onClose}>
            Keep case
          </button>
          <button
            type="button"
            className="dgem-btn dgem-btn-md dgem-btn--filled"
            onClick={() => {
              dismissCase(c.id, reason.trim());
              onClose();
              onDone?.();
            }}
          >
            Dismiss case
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <p className="text-body2">
          The case closes without follow-up. Your reason is fed back to the agent and lowers the classification accuracy
          score.
        </p>
        <NoteField label="Why is this not an anomaly?" value={reason} onChange={setReason} placeholder="e.g. Expected per approved schedule" />
      </div>
    </Modal>
  );
}
