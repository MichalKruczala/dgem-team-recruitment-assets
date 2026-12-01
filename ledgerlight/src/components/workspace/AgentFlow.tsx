import { AlertTriangle, Check, X } from "lucide-react";
import { Fragment } from "react";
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

/** End-to-end agent process for the selected case, as a horizontal progress rail. */
export function AgentFlow({ c }: { c: ApCase }) {
  const now = useCaseStore((s) => s.demoNow);
  const steps = agentFlow(c, now);

  return (
    <section aria-label="Agent flow" className="dgem-card">
      <div className="dgem-card-body overflow-x-auto">
        <ol className="flex min-w-[720px] items-start">
          {steps.map((step, i) => (
            <Fragment key={step.key}>
              <li
                className="flex w-24 shrink-0 flex-col items-center gap-2 text-center"
                aria-current={step.state === "active" ? "step" : undefined}
              >
                <span className={cn("dgem-progress-step", STEP_CLASS[step.state])}>
                  <StepIcon state={step.state} index={i} />
                </span>
                <span className="text-caption font-medium">{step.label}</span>
                <span
                  className={cn(
                    "text-caption",
                    step.state === "error" ? "text-danger-foreground" : step.state === "warning" ? "text-warning-foreground" : "text-muted-foreground",
                  )}
                >
                  {step.caption}
                </span>
              </li>
              {i < steps.length - 1 && (
                <li aria-hidden="true" className="mt-4 h-px flex-1 bg-border-strong" />
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
