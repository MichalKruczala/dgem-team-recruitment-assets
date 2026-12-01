import type { ApCase } from "../types/case";
import { slaState } from "./sla";

export type StepState = "complete" | "active" | "error" | "warning" | "pending" | "disabled";

export interface FlowStep {
  key: string;
  label: string;
  caption: string;
  state: StepState;
  /** The one stage the case currently sits in. */
  current: boolean;
}

/** Maps a case onto the agent's process flow (retrieve → check → analyse → recommend → hand off → monitor → close). */
export function agentFlow(c: ApCase, now: string): FlowStep[] {
  const sla = slaState(c, now);
  const open = c.caseStatus === "new" || c.caseStatus === "in_review";
  const closed = c.caseStatus === "resolved" || c.caseStatus === "dismissed";
  const gapCount = c.sources.filter((s) => s.status !== "ok").length;

  const retrieve: Omit<FlowStep, "current"> = {
    key: "retrieve",
    label: "Retrieve",
    caption: `${c.sources.length - gapCount} of ${c.sources.length} sources`,
    state: "complete",
  };
  const completeness: Omit<FlowStep, "current"> = {
    key: "completeness",
    label: "Data check",
    caption: c.dataComplete ? "Complete" : `${gapCount} gap${gapCount > 1 ? "s" : ""} found`,
    state: c.dataComplete ? "complete" : "error",
  };
  const analysis: Omit<FlowStep, "current"> = {
    key: "analysis",
    label: "Anomaly & root cause",
    caption: c.dataComplete ? `${c.recommendation.confidence}% confidence` : "Paused on partial data",
    state: c.dataComplete ? "complete" : "disabled",
  };
  const recommend: Omit<FlowStep, "current"> = {
    key: "recommend",
    label: "Recommendation",
    caption: c.dataComplete ? "Plan ready" : "Escalate to human",
    state: c.dataComplete ? "complete" : "warning",
  };

  let handoff: Omit<FlowStep, "current">;
  if (open) handoff = { key: "handoff", label: "Your decision", caption: "Awaiting you", state: "active" };
  else if (c.caseStatus === "dismissed") handoff = { key: "handoff", label: "Your decision", caption: "False positive", state: "complete" };
  else
    handoff = {
      key: "handoff",
      label: "Handoff",
      caption: c.assignedTo ?? c.recommendation.targetRole,
      state: c.caseStatus === "escalated" ? "warning" : "complete",
    };

  let monitor: Omit<FlowStep, "current">;
  if (closed) monitor = { key: "monitor", label: "SLA monitor", caption: sla === "met" ? "Met" : "Missed", state: sla === "met" ? "complete" : "warning" };
  else if (sla === "breached") monitor = { key: "monitor", label: "SLA monitor", caption: "Breached", state: "error" };
  else if (open) monitor = { key: "monitor", label: "SLA monitor", caption: sla === "at_risk" ? "At risk" : "Running", state: sla === "at_risk" ? "warning" : "pending" };
  else monitor = { key: "monitor", label: "SLA monitor", caption: sla === "at_risk" ? "At risk" : "Tracking", state: sla === "at_risk" ? "warning" : "active" };

  let outcome: Omit<FlowStep, "current">;
  switch (c.caseStatus) {
    case "resolved":
      outcome = { key: "outcome", label: "Outcome", caption: "Resolved", state: "complete" };
      break;
    case "dismissed":
      outcome = { key: "outcome", label: "Outcome", caption: "Dismissed", state: "complete" };
      break;
    case "write_off_proposed":
      outcome = { key: "outcome", label: "Outcome", caption: "Write-off pending", state: "warning" };
      break;
    case "escalated":
      outcome = { key: "outcome", label: "Outcome", caption: "With escalation owner", state: "pending" };
      break;
    default:
      outcome = { key: "outcome", label: "Outcome", caption: "Not yet", state: "pending" };
  }

  // Waiting on the reviewer → decision; with someone else → SLA monitor; finished → outcome.
  const currentKey = open ? "handoff" : closed ? "outcome" : "monitor";
  return [retrieve, completeness, analysis, recommend, handoff, monitor, outcome].map((step) => ({
    ...step,
    current: step.key === currentKey,
  }));
}
