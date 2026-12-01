import { useMemo } from "react";
import { ANOMALY_META, ANOMALY_ORDER, QUEUE_META, QUEUE_ORDER, STATUS_ORDER } from "../lib/domain";
import { isClosed, slaRemainingMs, slaState } from "../lib/sla";
import type { AnomalyType, ApCase, CaseFilters, CaseStatus, QueueFilter } from "../types/case";
import { useCaseStore } from "./useCaseStore";

const SEVERITY_RANK = { high: 0, medium: 1, low: 2 } as const;

export function matchesFilters(c: ApCase, f: CaseFilters, ignoreQueue = false): boolean {
  const statuses = QUEUE_META[f.queue].statuses;
  if (!ignoreQueue && statuses && !statuses.includes(c.caseStatus)) return false;
  if (!ignoreQueue && f.status !== "all" && c.caseStatus !== f.status) return false;
  if (f.anomalyTypes.length > 0 && !f.anomalyTypes.includes(c.anomalyType)) return false;
  const q = f.search.trim().toLowerCase();
  if (!q) return true;
  return [c.id, c.invoiceNumber, c.vendor, c.vendorId, c.anomalyLabel, ANOMALY_META[c.anomalyType].label]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

/** Most urgent first: open before closed, then least SLA time left, then severity. */
export function sortByUrgency(cases: ApCase[], now: string): ApCase[] {
  return [...cases].sort((a, b) => {
    const closedDiff = Number(isClosed(a)) - Number(isClosed(b));
    if (closedDiff !== 0) return closedDiff;
    const slaDiff = slaRemainingMs(a, now) - slaRemainingMs(b, now);
    if (Math.abs(slaDiff) > 3_600_000) return slaDiff;
    return SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity];
  });
}

export function useFilteredCases(): ApCase[] {
  const cases = useCaseStore((s) => s.cases);
  const filters = useCaseStore((s) => s.filters);
  const now = useCaseStore((s) => s.demoNow);
  return useMemo(() => sortByUrgency(cases.filter((c) => matchesFilters(c, filters)), now), [cases, filters, now]);
}

export function useQueueCounts(): Record<QueueFilter, number> {
  const cases = useCaseStore((s) => s.cases);
  const filters = useCaseStore((s) => s.filters);
  return useMemo(() => {
    const pool = cases.filter((c) => matchesFilters(c, filters, true));
    const counts = {} as Record<QueueFilter, number>;
    for (const q of QUEUE_ORDER) {
      const statuses = QUEUE_META[q].statuses;
      counts[q] = statuses ? pool.filter((c) => statuses.includes(c.caseStatus)).length : pool.length;
    }
    return counts;
  }, [cases, filters]);
}

export function useSelectedCase(): ApCase | undefined {
  const cases = useCaseStore((s) => s.cases);
  const id = useCaseStore((s) => s.selectedCaseId);
  return useMemo(() => cases.find((c) => c.id === id), [cases, id]);
}

export interface Kpis {
  needsAction: number;
  openExposure: number;
  atRisk: number;
  breached: number;
  handedOff: number;
  closedWithinSla: number;
  closedTotal: number;
  classificationAccuracy: number;
  byType: Array<{ type: AnomalyType; label: string; open: number; closed: number }>;
  byStatus: Array<{ status: CaseStatus; count: number }>;
  total: number;
}

export function computeKpis(cases: ApCase[], now: string): Kpis {
  const open = cases.filter((c) => !isClosed(c));
  const closed = cases.filter(isClosed);
  const states = open.map((c) => slaState(c, now));
  const reviewed = cases.filter((c) => c.userDecision !== "pending");
  const falsePositives = cases.filter((c) => c.userDecision === "dismissed_false_positive").length;

  return {
    needsAction: open.filter((c) => c.caseStatus === "new" || c.caseStatus === "in_review").length,
    openExposure: open.reduce((sum, c) => sum + Math.abs(c.amount), 0),
    atRisk: states.filter((s) => s === "at_risk").length,
    breached: states.filter((s) => s === "breached").length,
    handedOff: open.filter((c) => c.caseStatus !== "new" && c.caseStatus !== "in_review").length,
    closedWithinSla: closed.filter((c) => slaState(c, now) === "met").length,
    closedTotal: closed.length,
    classificationAccuracy: reviewed.length ? ((reviewed.length - falsePositives) / reviewed.length) * 100 : 100,
    total: cases.length,
    byStatus: STATUS_ORDER.map((status) => ({ status, count: cases.filter((c) => c.caseStatus === status).length })),
    byType: ANOMALY_ORDER.map((type) => ({
      type,
      label: ANOMALY_META[type].short,
      open: open.filter((c) => c.anomalyType === type).length,
      closed: closed.filter((c) => c.anomalyType === type).length,
    })),
  };
}

export function useKpis(): Kpis {
  const cases = useCaseStore((s) => s.cases);
  const now = useCaseStore((s) => s.demoNow);
  return useMemo(() => computeKpis(cases, now), [cases, now]);
}

