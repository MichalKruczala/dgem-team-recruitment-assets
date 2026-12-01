import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { formatCompactMoney } from "../../lib/format";
import { useKpis } from "../../store/selectors";
import { useCaseStore } from "../../store/useCaseStore";
import { StatusPill } from "../ui/StatusPill";
import { AnomalyMixChart } from "./AnomalyMixChart";
import { PageIntro } from "./PageIntro";

function Metric({ label, value, note }: { label: string; value: ReactNode; note: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-caption text-muted-foreground">{label}</dt>
      <dd className="text-h1 font-light tabular-nums">{value}</dd>
      <dd className="text-caption text-muted-foreground">{note}</dd>
    </div>
  );
}

/** Executive landing view: a single band of key figures, the anomaly mix and where cases stand. */
export function StatisticsOverview() {
  const k = useKpis();
  const setActiveView = useCaseStore((s) => s.setActiveView);
  const slaPct = k.closedTotal ? Math.round((k.closedWithinSla / k.closedTotal) * 100) : 100;
  const maxCount = Math.max(1, ...k.byStatus.map((s) => s.count));

  return (
    <div className="flex flex-col gap-6">
      <PageIntro variant="overview" />

      <section aria-label="Key figures" className="dgem-card">
        <dl className="dgem-card-body grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 xl:grid-cols-5">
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
          <Metric label="Classification accuracy" value={`${k.classificationAccuracy.toFixed(1)}%`} note="Confirmed by reviewers" />
        </dl>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-label="Anomalies by type" className="dgem-card">
          <div className="dgem-card-body h-80">
            <AnomalyMixChart data={k.byType} />
          </div>
        </section>

        <section aria-labelledby="progress-title" className="dgem-card">
          <div className="dgem-card-body flex h-full flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 id="progress-title" className="text-h4 font-medium">
                Case progress
              </h2>
              <span className="text-caption text-muted-foreground">
                {k.closedTotal} of {k.total} closed
              </span>
            </div>
            <ul className="flex flex-col gap-2">
              {k.byStatus.map(({ status, count }) => (
                <li key={status} className="grid grid-cols-[9rem_minmax(0,1fr)_1.5rem] items-center gap-3">
                  <span>
                    <StatusPill status={status} />
                  </span>
                  <div className="dgem-progress-bar w-full" aria-hidden="true">
                    <div className="dgem-progress-bar-fill" style={{ width: `${(count / maxCount) * 100}%` }} />
                  </div>
                  <span className="text-right text-body tabular-nums">{count}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setActiveView("queue")}
              className="dgem-btn dgem-btn-md dgem-btn--filled mt-auto gap-2 self-start"
            >
              Open review queue
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
