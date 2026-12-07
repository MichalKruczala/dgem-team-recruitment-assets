import type { ApCase } from "../types/case";
import { slaState } from "./sla";

export type StepState = "complete" | "active" | "error" | "warning" | "pending" | "disabled";

export interface FlowStep {
  key: string;
  label: string;
  caption: string;
  /** "accent" highlights the caption (used for the agent's confidence figure). */
  captionTone?: "accent";
  state: StepState;
  /** The one stage the case currently sits in. */
  current: boolean;
  /** SLA status shown under the decision step. Omitted when there is nothing worth saying. */
  slaNote?: { label: string; tone: "danger" | "warning" };
  /** True while an open case has breached its SLA: the circle pulses red. */
  slaBreached?: boolean;
}

/** Maps a case onto the agent's process flow (retrieve → check → analyse → recommend → decision/hand-off → outcome); the SLA monitor reports on the decision step. */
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
    captionTone: c.dataComplete ? "accent" : undefined,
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

  // The SLA is reported on the decision step, which stays current until the case closes.
  if (!closed && sla === "breached") {
    handoff = { ...handoff, slaNote: { label: "SLA breached", tone: "danger" }, slaBreached: true };
  } else if (!closed && sla === "at_risk") {
    handoff = { ...handoff, slaNote: { label: "SLA at risk", tone: "warning" } };
  } else if (closed && sla === "breached") {
    handoff = { ...handoff, slaNote: { label: "Closed after SLA", tone: "warning" } };
  }

  const currentKey = closed ? "outcome" : "handoff";
  return [retrieve, completeness, analysis, recommend, handoff, outcome].map((step) => ({
    ...step,
    current: step.key === currentKey,
  }));
}
