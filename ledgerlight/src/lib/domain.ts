import {
  Ban,
  CalendarClock,
  DatabaseZap,
  Eraser,
  FileClock,
  PackageX,
  Scale,
  type LucideIcon,
} from "lucide-react";
import type {
  AnomalyType,
  ApCase,
  CaseStatus,
  QueueFilter,
  StakeholderRole,
  UserDecision,
} from "../types/case";

export const CURRENT_USER = { name: "Jordan Ellis", role: "AP Senior Accountant" as StakeholderRole };

export const BUYER_ENTITY = "Veltrona Industries Ltd";

/** Demo clock start: the morning after the agent's month-end run. */
export const DEMO_START = "2026-11-30T09:00:00";
export const AGENT_RUN_AT = "2026-11-30T07:00:00";
export const SCANNED_OPEN_ITEMS = 1284;

export const WRITE_OFF_THRESHOLD = 5000;
export const WRITE_OFF_MIN_AGE_DAYS = 180;
export const WRITE_OFF_MIN_FOLLOW_UPS = 2;

interface AnomalyMeta {
  label: string;
  short: string;
  icon: LucideIcon;
  description: string;
  slaPolicy: string;
  slaHours: number;
  escalateTo: StakeholderRole;
}

export const ANOMALY_META: Record<AnomalyType, AnomalyMeta> = {
  blocked_invoice: {
    label: "Blocked invoice",
    short: "Blocked",
    icon: Ban,
    description: "Payment block set during invoice verification",
    slaPolicy: "Blocked invoice – 5 days",
    slaHours: 120,
    escalateTo: "Procurement Team Leader",
  },
  debit_balance: {
    label: "Debit balance",
    short: "Debit balance",
    icon: Scale,
    description: "Vendor account shows a debit (vendor owes us)",
    slaPolicy: "Debit balance – 10 days",
    slaHours: 240,
    escalateTo: "AP Team Leader",
  },
  future_dated: {
    label: "Future-dated item",
    short: "Future date",
    icon: CalendarClock,
    description: "Document or posting date lies after the close date",
    slaPolicy: "Date anomaly – 3 days",
    slaHours: 72,
    escalateTo: "AP Team Leader",
  },
  goods_receipt: {
    label: "Goods Receipt issue",
    short: "GR issue",
    icon: PackageX,
    description: "Goods Receipt missing, unposted or invalid",
    slaPolicy: "GR mismatch – 5 days",
    slaHours: 120,
    escalateTo: "Procurement Team Leader",
  },
  unposted_invoice: {
    label: "Unposted invoice",
    short: "Unposted",
    icon: FileClock,
    description: "Invoice parked or stuck in workflow, not posted",
    slaPolicy: "Unposted invoice – 3 days",
    slaHours: 72,
    escalateTo: "AP Team Leader",
  },
  write_off_candidate: {
    label: "Write-off candidate",
    short: "Write-off",
    icon: Eraser,
    description: "Aged item that may be unrecoverable",
    slaPolicy: "Write-off review – 15 days",
    slaHours: 360,
    escalateTo: "Financial Controller",
  },
  incomplete_data: {
    label: "Incomplete data",
    short: "Data gap",
    icon: DatabaseZap,
    description: "Source data missing – agent cannot complete analysis",
    slaPolicy: "Data gap – 1 day",
    slaHours: 24,
    escalateTo: "Human Operator",
  },
};

export const ANOMALY_ORDER: AnomalyType[] = [
  "blocked_invoice",
  "debit_balance",
  "future_dated",
  "goods_receipt",
  "unposted_invoice",
  "write_off_candidate",
  "incomplete_data",
];

/** Chart fill per anomaly type. Hues are spread apart (no two blues or greens side by side); blocked is a
 *  pastel red mixed from the red token, and data gaps stay neutral grey. All values stay token-based. */
export const ANOMALY_COLOR: Record<AnomalyType, string> = {
  blocked_invoice: "color-mix(in srgb, var(--color-red) 60%, white)",
  debit_balance: "var(--chart-8)",
  future_dated: "var(--chart-3)",
  goods_receipt: "var(--chart-4)",
  unposted_invoice: "var(--chart-2)",
  write_off_candidate: "var(--chart-7)",
  incomplete_data: "var(--grey-500)",
};

interface StatusMeta {
  label: string;
  /** dgem-status modifier from the design system. */
  className: string;
}

export const STATUS_META: Record<CaseStatus, StatusMeta> = {
  new: { label: "New", className: "dgem-status-scheduled" },
  in_review: { label: "In review", className: "dgem-status-draft" },
  handed_off: { label: "Handed off", className: "dgem-status-on-hold" },
  escalated: { label: "Escalated", className: "dgem-status-error" },
  write_off_proposed: { label: "Write-off proposed", className: "dgem-status-warning" },
  resolved: { label: "Resolved", className: "dgem-status-active" },
  dismissed: { label: "Dismissed", className: "dgem-status-completed" },
};

export const STATUS_ORDER: CaseStatus[] = [
  "new",
  "in_review",
  "handed_off",
  "escalated",
  "write_off_proposed",
  "resolved",
  "dismissed",
];

export const DECISION_LABEL: Record<UserDecision, string> = {
  pending: "Awaiting decision",
  accepted_recommendation: "Accepted agent recommendation",
  escalated_manually: "Escalated by reviewer",
  write_off_requested: "Write-off requested",
  marked_resolved: "Marked resolved",
  dismissed_false_positive: "Dismissed as false positive",
};

export const QUEUE_META: Record<QueueFilter, { label: string; statuses: CaseStatus[] | null }> = {
  needs_action: { label: "Needs my action", statuses: ["new", "in_review"] },
  handed_off: { label: "Handed off / Escalated", statuses: ["handed_off", "escalated", "write_off_proposed"] },
  closed: { label: "Closed", statuses: ["resolved", "dismissed"] },
  all: { label: "All", statuses: null },
};

export const QUEUE_ORDER: QueueFilter[] = ["needs_action", "handed_off", "closed", "all"];

export function queueOf(status: CaseStatus): Exclude<QueueFilter, "all"> {
  if (status === "new" || status === "in_review") return "needs_action";
  if (status === "resolved" || status === "dismissed") return "closed";
  return "handed_off";
}

export const ESCALATION_ROLES: StakeholderRole[] = [
  "Human Operator",
  "AP Team Leader",
  "Procurement Team Leader",
  "Financial Controller",
];

/** Escalation matrix: anomaly owner by default, Financial Controller above €50k exposure. */
export function escalationRoleFor(c: ApCase): StakeholderRole {
  if (!c.dataComplete) return "Human Operator";
  if (Math.abs(c.amount) >= 50_000) return "Financial Controller";
  return ANOMALY_META[c.anomalyType].escalateTo;
}

export interface CriterionResult {
  label: string;
  met: boolean;
  detail: string;
}

export function writeOffCriteria(c: ApCase): CriterionResult[] {
  const amount = Math.abs(c.amount);
  return [
    {
      label: `Amount at or below ${WRITE_OFF_THRESHOLD.toLocaleString("en-GB")} EUR`,
      met: amount <= WRITE_OFF_THRESHOLD,
      detail: amount <= WRITE_OFF_THRESHOLD ? "Within delegated limit" : "Above limit – Financial Controller sign-off",
    },
    {
      label: `Open for ${WRITE_OFF_MIN_AGE_DAYS}+ days`,
      met: c.writeOff.ageDays >= WRITE_OFF_MIN_AGE_DAYS,
      detail: `${c.writeOff.ageDays} days open`,
    },
    {
      label: `${WRITE_OFF_MIN_FOLLOW_UPS}+ recovery follow-ups`,
      met: c.writeOff.followUps >= WRITE_OFF_MIN_FOLLOW_UPS,
      detail: `${c.writeOff.followUps} follow-ups logged`,
    },
    {
      label: "Vendor inactive or insolvent",
      met: !c.writeOff.vendorActive,
      detail: c.writeOff.vendorActive ? "Vendor still trading – offset first" : "Vendor blocked in master data",
    },
  ];
}

export function isWriteOffEligible(c: ApCase): boolean {
  return writeOffCriteria(c).every((r) => r.met);
}
