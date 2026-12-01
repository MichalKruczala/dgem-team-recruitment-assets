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

/** The agent's process for one case. Six columns from xl; a vertical list below, so no step is ever cramped. */
export function AgentFlow({ c }: { c: ApCase }) {
  const now = useCaseStore((s) => s.demoNow);
  const steps = agentFlow(c, now);

  return (
    <ol aria-label="Agent process" className="grid gap-4 xl:grid-cols-6 xl:gap-0">
      {steps.map((step, i) => (
        <li
          key={step.key}
          className="relative flex items-start gap-3 xl:flex-col xl:items-center xl:gap-2 xl:text-center"
          aria-current={step.current ? "step" : undefined}
        >
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -bottom-4 left-5 top-10 w-px bg-border-strong xl:bottom-auto xl:left-1/2 xl:top-5 xl:h-px xl:w-full"
            />
          )}
          {/* Every circle sits in the same 40px slot, so the connector stays centred whatever the circle size. */}
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center">
            <span
              className={cn(
                "dgem-progress-step",
                STEP_CLASS[step.state],
                step.current && "h-10 w-10 text-body font-medium ring-4 shadow-md",
                step.current && !step.slaBreached && "ring-primary/25",
                step.slaBreached && "animate-pulse ring-red motion-reduce:animate-none",
              )}
            >
              <StepIcon state={step.state} index={i} />
            </span>
          </span>
          <span className="flex min-w-0 flex-col xl:items-center">
            <span className={cn("text-caption", step.current ? "font-bold" : "font-medium")}>{step.label}</span>
            <span
              className={cn(
                "text-caption",
                step.state === "error" ? "text-danger-foreground" : step.state === "warning" ? "text-warning-foreground" : "text-muted-foreground",
              )}
            >
              {step.caption}
            </span>
            {step.slaNote && (
              <span className={cn("text-caption font-medium", step.slaNote.tone === "danger" ? "text-danger-foreground" : "text-warning-foreground")}>
                {step.slaNote.label}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}
