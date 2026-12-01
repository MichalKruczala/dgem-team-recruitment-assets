import { CheckCircle2, Clock, TimerOff, TriangleAlert } from "lucide-react";
import { cn } from "../../lib/cn";
import { formatDuration } from "../../lib/format";
import { slaRemainingMs, slaState } from "../../lib/sla";
import { useCaseStore } from "../../store/useCaseStore";
import type { ApCase, SlaState } from "../../types/case";

const STYLE: Record<SlaState, { className: string; icon: typeof Clock }> = {
  on_track: { className: "text-muted-foreground", icon: Clock },
  at_risk: { className: "text-warning-foreground", icon: TriangleAlert },
  breached: { className: "text-danger-foreground", icon: TimerOff },
  met: { className: "text-success-foreground", icon: CheckCircle2 },
};

export function slaText(c: ApCase, now: string): string {
  const state = slaState(c, now);
  const remaining = slaRemainingMs(c, now);
  if (state === "met") return "SLA met";
  if (state === "breached") return c.sla.resolvedAt ? "Closed after SLA" : `${formatDuration(remaining)} overdue`;
  return `${formatDuration(remaining)} left`;
}

export function SlaBadge({ c, className }: { c: ApCase; className?: string }) {
  const now = useCaseStore((s) => s.demoNow);
  const state = slaState(c, now);
  const { className: tone, icon: Icon } = STYLE[state];
  return (
    <span className={cn("inline-flex items-center gap-1 text-caption font-medium", tone, className)}>
      <Icon size={14} aria-hidden="true" />
      {slaText(c, now)}
    </span>
  );
}
