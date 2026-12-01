import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { formatCompactMoney } from "../../lib/format";
import { useKpis } from "../../store/selectors";
import { AnomalyMixChart } from "./AnomalyMixChart";

interface MetricProps {
  label: string;
  value: ReactNode;
  note: ReactNode;
}

function Metric({ label, value, note }: MetricProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-caption text-muted-foreground">{label}</dt>
      <dd className="text-h1 font-light tabular-nums">{value}</dd>
      <dd className="text-caption text-muted-foreground">{note}</dd>
    </div>
  );
}

/** One band of operational numbers plus the anomaly mix – not a row of hero cards. */
export function KpiStrip() {
  const k = useKpis();
  const slaPct = k.closedTotal ? Math.round((k.closedWithinSla / k.closedTotal) * 100) : 100;

  return (
    <section aria-label="Overview" className="dgem-card">
      <div className="dgem-card-body grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 xl:grid-cols-5">
          <Metric label="Needs my action" value={k.needsAction} note={`${k.handedOff} with others`} />
          <Metric label="Open exposure" value={formatCompactMoney(k.openExposure)} note="Gross, absolute" />
          <Metric
            label="SLA status"
            value={
              <span className={cn(k.breached > 0 && "text-danger-foreground")}>
                {k.breached}
                <span className="text-body text-muted-foreground"> breached</span>
              </span>
            }
            note={<span className={cn(k.atRisk > 0 && "text-warning-foreground")}>{k.atRisk} at risk (under 24h)</span>}
          />
          <Metric label="Closed within SLA" value={`${slaPct}%`} note={`${k.closedWithinSla} of ${k.closedTotal} closed`} />
          <Metric
            label="Classification accuracy"
            value={`${k.classificationAccuracy.toFixed(1)}%`}
            note="Confirmed by reviewers"
          />
        </dl>
        <AnomalyMixChart data={k.byType} />
      </div>
    </section>
  );
}
