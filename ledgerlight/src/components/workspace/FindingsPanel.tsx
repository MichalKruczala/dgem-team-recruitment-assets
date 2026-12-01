import { BookOpen, CheckCircle2, CircleAlert, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "../../lib/cn";
import type { ApCase } from "../../types/case";

/** What the agent found and what it proposes. Read-only by design. */
export function FindingsPanel({ c }: { c: ApCase }) {
  const rec = c.recommendation;

  return (
    <section aria-labelledby="findings-title" className="dgem-card h-full">
      <div className="dgem-card-body flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <h3 id="findings-title" className="flex items-center gap-2 text-h3 font-medium">
            <Sparkles size={16} className="text-dgem-light-blue" aria-hidden="true" />
            Agent findings
          </h3>
          <ul className="flex flex-wrap justify-end gap-2" aria-label="Data sources">
            {c.sources.map((s) => (
              <li
                key={s.system}
                title={s.note}
                className={cn(
                  "dgem-status",
                  s.status === "ok" ? "dgem-status-active" : s.status === "partial" ? "dgem-status-warning" : "dgem-status-error",
                )}
              >
                {s.status === "ok" ? <CheckCircle2 size={12} aria-hidden="true" /> : <CircleAlert size={12} aria-hidden="true" />}
                {s.system}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="text-h4 font-medium">Root cause</h4>
          <p className="max-w-[72ch] text-body text-pretty">{c.rootCause.summary}</p>
          <ul className="flex flex-col gap-1">
            {c.rootCause.evidence.map((e) => (
              <li key={e} className="flex items-start gap-2 text-body text-muted-foreground">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                {e}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-lg border border-border bg-background p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-caption text-muted-foreground">Recommended next step · for {rec.targetRole}</div>
              <h4 className="mt-1 text-h3 font-medium">{rec.title}</h4>
            </div>
            <div className="flex flex-col items-end gap-1" title="Classification confidence">
              <span className="text-h3 font-light tabular-nums">{rec.confidence}%</span>
              <div className="dgem-progress-bar w-20">
                <div className="dgem-progress-bar-fill" style={{ width: `${rec.confidence}%` }} />
              </div>
            </div>
          </div>
          <ol className="flex flex-col gap-2">
            {rec.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-body">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-caption font-medium">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <details className="group">
            <summary className="cursor-pointer text-body font-medium text-primary">Why the agent suggests this</summary>
            <ul className="mt-2 flex flex-col gap-1">
              {rec.reasoning.map((r) => (
                <li key={r} className="flex items-start gap-2 text-body text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                  {r}
                </li>
              ))}
            </ul>
          </details>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <BookOpen size={12} aria-hidden="true" />
              Policy {rec.policyRef}
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={12} aria-hidden="true" />
              Advisory only – the agent never posts or edits entries in ERP
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
