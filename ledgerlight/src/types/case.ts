/* Domain model for the AP Anomaly & Resolution Agent.
 * "Enums" are `as const` objects + derived unions so they stay erasable TypeScript. */

export const AnomalyType = {
  BlockedInvoice: "blocked_invoice",
  DebitBalance: "debit_balance",
  FutureDated: "future_dated",
  GoodsReceipt: "goods_receipt",
  UnpostedInvoice: "unposted_invoice",
  WriteOffCandidate: "write_off_candidate",
  IncompleteData: "incomplete_data",
} as const;
export type AnomalyType = (typeof AnomalyType)[keyof typeof AnomalyType];

export const CaseStatus = {
  New: "new",
  InReview: "in_review",
  HandedOff: "handed_off",
  Escalated: "escalated",
  WriteOffProposed: "write_off_proposed",
  Resolved: "resolved",
  Dismissed: "dismissed",
} as const;
export type CaseStatus = (typeof CaseStatus)[keyof typeof CaseStatus];

export const UserDecision = {
  Pending: "pending",
  AcceptedRecommendation: "accepted_recommendation",
  EscalatedManually: "escalated_manually",
  WriteOffRequested: "write_off_requested",
  MarkedResolved: "marked_resolved",
  DismissedFalsePositive: "dismissed_false_positive",
} as const;
export type UserDecision = (typeof UserDecision)[keyof typeof UserDecision];

export const SourceSystem = {
  ERP: "ERP",
  Workflow: "Invoice workflow",
  ICC: "ICC",
  IBI: "IBI",
} as const;
export type SourceSystem = (typeof SourceSystem)[keyof typeof SourceSystem];

export type FieldStatus = "ok" | "warning" | "error" | "suspected";
export type Severity = "high" | "medium" | "low";
export type SlaState = "on_track" | "at_risk" | "breached" | "met";
export type Scenario = "happy" | "unhappy";

export type StakeholderRole =
  | "AP Senior Accountant"
  | "AP Team Leader"
  | "Procurement Specialist"
  | "Procurement Team Leader"
  | "Financial Controller"
  | "Human Operator"
  | "Vendor"
  | "Goods Receiving";

export type RecommendedAction = "send_to_communicator" | "escalate" | "propose_write_off";

export type FieldKey =
  | "vendorName"
  | "vendorId"
  | "invoiceNumber"
  | "invoiceDate"
  | "postingDate"
  | "dueDate"
  | "poNumber"
  | "grNumber"
  | "quantity"
  | "unitPrice"
  | "netAmount"
  | "taxCode"
  | "grossAmount"
  | "bankAccount"
  | "paymentBlock"
  | "vendorBalance"
  | "workflowStatus"
  | "approver";

export type FieldGroup = "Document" | "Matching" | "Amounts" | "Vendor" | "Workflow";

export interface CaseField {
  key: FieldKey;
  label: string;
  group: FieldGroup;
  value: string;
  /** Reference value the agent compared against (PO price, GR quantity, …). */
  compareValue?: string;
  compareLabel?: string;
  source: SourceSystem;
  status: FieldStatus;
  isSuspected: boolean;
  reason?: string;
}

export interface SourceCheck {
  system: SourceSystem;
  status: "ok" | "partial" | "missing";
  note: string;
}

export interface InvoiceLine {
  description: string;
  quantity: number;
  uom: string;
  unitPrice: number;
}

export interface Party {
  name: string;
  addressLines: string[];
  vatId: string;
}

export interface InvoicePreview {
  documentType: "Invoice" | "Credit note";
  vendor: Party & { iban: string; email: string };
  billTo: Party;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  poNumber: string;
  grReference: string;
  paymentTerms: string;
  currency: string;
  taxRate: number;
  lines: InvoiceLine[];
  notes?: string;
}

export type HistoryActorType = "agent" | "communicator" | "human" | "stakeholder" | "system";
export type HistoryTone = "neutral" | "success" | "warning" | "error" | "info";

export interface HistoryEvent {
  id: string;
  at: string;
  actor: string;
  actorType: HistoryActorType;
  title: string;
  detail?: string;
  /** Where the case went (handoff target), if this event is a handoff. */
  target?: string;
  tone: HistoryTone;
}

export interface SlaInfo {
  policy: string;
  openedAt: string;
  dueAt: string;
  resolvedAt?: string;
}

export interface WriteOffProfile {
  ageDays: number;
  followUps: number;
  vendorActive: boolean;
}

export interface Recommendation {
  title: string;
  action: RecommendedAction;
  targetRole: StakeholderRole;
  steps: string[];
  reasoning: string[];
  policyRef: string;
  confidence: number;
}

export interface ApCase {
  id: string;
  invoiceNumber: string;
  vendor: string;
  vendorId: string;
  companyCode: string;
  amount: number;
  currency: string;
  anomalyType: AnomalyType;
  anomalyLabel: string;
  severity: Severity;
  caseStatus: CaseStatus;
  userDecision: UserDecision;
  scenario: Scenario;
  sla: SlaInfo;
  dataComplete: boolean;
  sources: SourceCheck[];
  rootCause: { summary: string; evidence: string[] };
  recommendation: Recommendation;
  fields: CaseField[];
  invoice: InvoicePreview;
  history: HistoryEvent[];
  /** Current owner once the case has left the AP reviewer's queue. */
  assignedTo?: StakeholderRole | "Communicator Agent";
  writeOff: WriteOffProfile;
  /** How the mocked Communicator Agent responds after a handoff. */
  simulatedOutcome: "resolves" | "no_response";
}

export type QueueFilter = "needs_action" | "handed_off" | "closed" | "all";

export interface CaseFilters {
  queue: QueueFilter;
  anomalyTypes: AnomalyType[];
  status: CaseStatus | "all";
  search: string;
}

export type ToastType = "success" | "info" | "warning";
/** "reply" is a simulated Communicator reply arriving: larger, and it links to the case. */
export type ToastKind = "standard" | "reply";

/** An asynchronous reply waiting in the avatar menu. `timestamp` is demo time, like the audit trail. */
export interface AppNotification {
  id: string;
  caseId: string;
  title: string;
  summary: string;
  timestamp: string;
  read: boolean;
}
export type PanelMode = "inline" | "drawer";
export type AppView = "overview" | "queue";
