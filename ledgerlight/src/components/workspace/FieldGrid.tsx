import { AlertTriangle, CheckCircle2, CircleAlert } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/cn";
import type { CaseField, FieldGroup } from "../../types/case";

const GROUPS: FieldGroup[] = ["Document", "Matching", "Amounts", "Vendor", "Workflow"];

function FieldCell({ f }: { f: CaseField }) {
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

interface FieldGridProps {
  fields: CaseField[];
  /** Compact = single column list (modal sidebar). */
  compact?: boolean;
}

/** All case fields; anything with `isSuspected: true` renders red, warnings amber. */
export function FieldGrid({ fields, compact = false }: FieldGridProps) {
  const flaggedCount = fields.filter((f) => f.isSuspected).length;
  const warnCount = fields.filter((f) => !f.isSuspected && f.status === "warning").length;
  const [onlyFlagged, setOnlyFlagged] = useState(false);
  const shown = onlyFlagged ? fields.filter((f) => f.isSuspected || f.status === "warning") : fields;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 text-caption">
        <span className="inline-flex items-center gap-1 text-danger-foreground">
          <CircleAlert size={14} aria-hidden="true" />
          {flaggedCount} suspected
        </span>
        <span className="inline-flex items-center gap-1 text-warning-foreground">
          <AlertTriangle size={14} aria-hidden="true" />
          {warnCount} warning{warnCount === 1 ? "" : "s"}
        </span>
        <span className="inline-flex items-center gap-1 text-success-foreground">
          <CheckCircle2 size={14} aria-hidden="true" />
          {fields.length - flaggedCount - warnCount} verified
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

      {compact ? (
        <div className="flex flex-col gap-2">
          {[...shown]
            .sort((a, b) => Number(b.isSuspected) - Number(a.isSuspected))
            .map((f) => (
              <FieldCell key={f.key} f={f} />
            ))}
        </div>
      ) : (
        GROUPS.map((g) => {
          const groupFields = shown.filter((f) => f.group === g);
          if (groupFields.length === 0) return null;
          return (
            <div key={g} className="flex flex-col gap-2">
              <h4 className="text-caption font-medium text-muted-foreground">{g}</h4>
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {groupFields.map((f) => (
                  <FieldCell key={f.key} f={f} />
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
