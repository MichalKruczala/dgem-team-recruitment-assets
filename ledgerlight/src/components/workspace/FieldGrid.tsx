import { AlertTriangle, CheckCircle2, CircleAlert } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/cn";
import type { CaseField } from "../../types/case";

/** Suspected fields first, then warnings. Verified fields are not included. */
export function flaggedFields(fields: CaseField[]): CaseField[] {
  const suspected = fields.filter((f) => f.isSuspected);
  const warnings = fields.filter((f) => !f.isSuspected && f.status === "warning");
  return [...suspected, ...warnings];
}

/** A verified field as a compact outlined tile (green border, no fill) reading `Label: Value`, source tag on the
 *  right. If label and value do not fit together, the value wraps onto the line directly underneath the label. */
export function FieldRow({ f }: { f: CaseField }) {
  return (
    <div className="flex items-baseline justify-between gap-x-3 rounded-md border border-green/50 px-3 py-1.5">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
        <span className="text-caption text-muted-foreground">{f.label}:</span>
        <span className="min-w-0 break-words text-body font-medium">{f.value}</span>
      </div>
      <span className="shrink-0 text-caption text-muted-foreground">{f.source}</span>
    </div>
  );
}

/** One field as a card: red for suspected, amber for warnings, plain for verified. */
export function FieldCell({ f }: { f: CaseField }) {
  const flagged = f.isSuspected;
  const warn = !flagged && f.status === "warning";
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded border p-3",
        flagged && "border-red-100 bg-red-50 text-grey-900",
        warn && "border-yellow-100 bg-yellow-50 text-grey-900",
        !flagged && !warn && "border-transparent",
      )}
      data-suspected={f.isSuspected || undefined}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn("text-caption", flagged || warn ? "text-grey-700" : "text-muted-foreground")}>{f.label}</span>
        <span className={cn("text-caption", flagged || warn ? "text-grey-700" : "text-muted-foreground")}>{f.source}</span>
      </div>
      <div className="flex items-center gap-2 text-body font-medium">
        {flagged && <CircleAlert size={14} className="shrink-0 text-red-700" aria-label="Suspected" />}
        {warn && <AlertTriangle size={14} className="shrink-0 text-yellow-700" aria-label="Warning" />}
        <span className="min-w-0 break-words">{f.value}</span>
      </div>
      {f.compareValue && (
        <div className={cn("text-caption", flagged || warn ? "text-grey-700" : "text-muted-foreground")}>
          {f.compareLabel ?? "Expected"}: <span className="font-medium">{f.compareValue}</span>
        </div>
      )}
      {f.reason && (flagged || warn) && (
        <p className={cn("text-caption", flagged ? "text-red-700" : "text-yellow-700")}>{f.reason}</p>
      )}
    </div>
  );
}

/** All case fields: flagged ones as red/amber cards first, then the verified ones as compact outlined tiles. */
export function FieldGrid({ fields }: { fields: CaseField[] }) {
  const flagged = flaggedFields(fields);
  const verified = fields.filter((f) => !f.isSuspected && f.status !== "warning");
  const [onlyFlagged, setOnlyFlagged] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 text-caption">
        <span className="inline-flex items-center gap-1 text-danger-foreground">
          <CircleAlert size={14} aria-hidden="true" />
          {fields.filter((f) => f.isSuspected).length} suspected
        </span>
        <span className="inline-flex items-center gap-1 text-warning-foreground">
          <AlertTriangle size={14} aria-hidden="true" />
          {flagged.length - fields.filter((f) => f.isSuspected).length} warning
          {flagged.length - fields.filter((f) => f.isSuspected).length === 1 ? "" : "s"}
        </span>
        <span className="inline-flex items-center gap-1 text-success-foreground">
          <CheckCircle2 size={14} aria-hidden="true" />
          {verified.length} verified
        </span>
        <button
          type="button"
          className="dgem-btn dgem-btn-sm dgem-btn--ghost ml-auto"
          aria-pressed={onlyFlagged}
          onClick={() => setOnlyFlagged((v) => !v)}
        >
          {onlyFlagged ? "Show all fields" : "Show flagged only"}
        </button>
      </div>

      {flagged.length > 0 && (
        <div className="flex flex-col gap-2">
          {flagged.map((f) => (
            <FieldCell key={f.key} f={f} />
          ))}
        </div>
      )}

      {!onlyFlagged && (
        <div className="flex flex-col gap-1.5">
          {verified.map((f) => (
            <FieldRow key={f.key} f={f} />
          ))}
        </div>
      )}
    </div>
  );
}
