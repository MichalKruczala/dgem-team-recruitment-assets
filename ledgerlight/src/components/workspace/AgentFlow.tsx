import { AlertTriangle, Check, X } from "lucide-react";
import { cn } from "../../lib/cn";
import { agentFlow, type StepState } from "../../lib/flow";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase } from "../../types/case";

const STEP_CLASS: Record<StepState, string> = {
  complete: "dgem-progress-step-complete",
  active: "dgem-progress-step-active",
  error: "dgem-progress-step-error",
  warning: "dgem-progress-step-warning",
  pending: "dgem-progress-step-pending",
  disabled: "dgem-progress-step-disabled",
};

function StepIcon({ state, index }: { state: StepState; index: number }) {
  if (state === "complete") return <Check size={14} aria-hidden="true" />;
  if (state === "error") return <X size={14} aria-hidden="true" />;
  if (state === "warning") return <AlertTriangle size={14} aria-hidden="true" />;
  return <span aria-hidden="true">{index + 1}</span>;
}

/** The agent's process for one case. Six columns from xl; a vertical list below, so no step is ever cramped.
 *
 *  The connectors are real 2px flex items that share a rail with the circle ([line][circle][line]), not absolutely
 *  positioned hairlines. A 1px line at a fractional offset inside an animated (composited) ancestor can drop out
 *  while scrolling; a 2px box laid out in the same row as the circle always snaps with it. */
export function AgentFlow({ c }: { c: ApCase }) {
  const now = useCaseStore((s) => s.demoNow);
  const steps = agentFlow(c, now);
  const last = steps.length - 1;

  return (
    <ol aria-label="Agent process" className="grid xl:grid-cols-6">
      {steps.map((step, i) => (
        <li
          key={step.key}
          className="flex gap-3 xl:flex-col xl:items-center xl:gap-2 xl:text-center"
          aria-current={step.current ? "step" : undefined}
        >
          <div className="flex shrink-0 flex-col items-center self-stretch xl:w-full xl:flex-row xl:self-auto" aria-hidden="true">
            {/* Leading half-line: only exists in the horizontal layout, and not before the first step. */}
            <span className={cn("hidden xl:block xl:h-0.5 xl:flex-1", i === 0 ? "xl:bg-transparent" : "xl:bg-border-strong")} />
            {/* Every circle sits in the same 56px slot, so the line stays centred whatever the circle size. */}
            <span className="flex h-14 w-14 shrink-0 items-center justify-center">
              <span
                className={cn(
                  "dgem-progress-step",
                  STEP_CLASS[step.state],
                  step.current && "h-12 w-12 min-h-12 min-w-12 text-xl font-bold ring-4 shadow-md",
                  step.current && !step.slaBreached && "ring-primary/25",
                  step.slaBreached && "animate-pulse ring-red motion-reduce:animate-none",
                )}
              >
                <StepIcon state={step.state} index={i} />
              </span>
            </span>
            {/* Trailing half-line: runs down in the list layout and across in the horizontal one. */}
            <span className={cn("w-0.5 flex-1 xl:h-0.5 xl:w-auto", i === last ? "bg-transparent" : "bg-border-strong")} />
          </div>
          <span className={cn("flex min-w-0 flex-col xl:items-center", i < last && "pb-4 xl:pb-0")}>
            <span className={step.current ? "text-body font-bold" : "text-caption font-medium"}>{step.label}</span>
            <span
              className={cn(
                step.current ? "text-body font-medium" : "text-caption",
                step.captionTone === "accent"
                  ? "font-medium text-chart-6"
                  : step.state === "error"
                    ? "text-danger-foreground"
                    : step.state === "warning"
                      ? "text-warning-foreground"
                      : step.current
                        ? "text-foreground"
                        : "text-muted-foreground",
              )}
            >
              {step.caption}
            </span>
            {step.slaNote && (
              <span
                className={cn(
                  step.current ? "text-body font-bold" : "text-caption font-medium",
                  step.slaNote.tone === "danger" ? "text-danger-foreground" : "text-warning-foreground",
                )}
              >
                {step.slaNote.label}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
