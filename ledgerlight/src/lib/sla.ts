import type { ApCase, SlaState } from "../types/case";

const AT_RISK_WINDOW_MS = 24 * 3_600_000;

export function isClosed(c: ApCase): boolean {
  return c.caseStatus === "resolved" || c.caseStatus === "dismissed";
}

export function slaRemainingMs(c: ApCase, now: string): number {
  return new Date(c.sla.dueAt).getTime() - new Date(now).getTime();
}

export function slaState(c: ApCase, now: string): SlaState {
  if (isClosed(c)) {
    const closedAt = c.sla.resolvedAt ?? now;
    return new Date(closedAt).getTime() <= new Date(c.sla.dueAt).getTime() ? "met" : "breached";
  }
  const remaining = slaRemainingMs(c, now);
  if (remaining < 0) return "breached";
  if (remaining <= AT_RISK_WINDOW_MS) return "at_risk";
  return "on_track";
}

/** Share of the SLA window already consumed (0–1, capped). */
export function slaProgress(c: ApCase, now: string): number {
  const start = new Date(c.sla.openedAt).getTime();
  const end = new Date(c.sla.dueAt).getTime();
  const at = new Date(isClosed(c) ? c.sla.resolvedAt ?? now : now).getTime();
  if (end <= start) return 1;
  return Math.min(1, Math.max(0, (at - start) / (end - start)));
}
