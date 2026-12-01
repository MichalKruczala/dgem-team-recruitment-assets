import type {
  AnomalyType,
  ApCase,
  CaseField,
  CaseStatus,
  FieldGroup,
  FieldKey,
  HistoryEvent,
  HistoryTone,
  Recommendation,
  Scenario,
  Severity,
  SourceCheck,
  SourceSystem,
  UserDecision,
  WriteOffProfile,
} from "../types/case";
import { ANOMALY_META, CURRENT_USER, DEMO_START, escalationRoleFor } from "../lib/domain";
import { addHours, formatDate, formatMoney } from "../lib/format";
import { buildInvoice, invoiceTotals, VENDORS, type InvoiceOverrides, type VendorKey } from "./invoiceTemplate";

type FieldPatch = Partial<Omit<CaseField, "key" | "group" | "label">>;

export interface CaseSpec {
  id: string;
  vendor: VendorKey;
  type: AnomalyType;
  label: string;
  severity: Severity;
  status: CaseStatus;
  scenario: Scenario;
  outcome: ApCase["simulatedOutcome"];
  openedHoursAgo: number;
  slaHours?: number;
  /** For closed cases: how long before the demo clock the case was closed. */
  closedHoursAgo?: number;
  invoice: InvoiceOverrides;
  /** Signed exposure; negative = debit balance (vendor owes us). Defaults to invoice gross. */
  amount?: number;
  postingDate?: string;
  taxCode?: string;
  fields?: Partial<Record<FieldKey, FieldPatch>>;
  sources?: Partial<Record<SourceSystem, Omit<SourceCheck, "system">>>;
  rootCause: ApCase["rootCause"];
  recommendation: Omit<Recommendation, "policyRef"> & { policyRef?: string };
  writeOff?: Partial<WriteOffProfile>;
  assignedTo?: ApCase["assignedTo"];
  /** Detail line for the status event (handoff, escalation, dismissal…). */
  statusNote?: string;
  extraHistory?: Array<Omit<HistoryEvent, "id" | "at"> & { hoursAgo: number }>;
}

const FIELD_DEFS: Array<{ key: FieldKey; label: string; group: FieldGroup; source: SourceSystem }> = [
  { key: "vendorName", label: "Vendor", group: "Vendor", source: "ICC" },
  { key: "vendorId", label: "Vendor ID", group: "Vendor", source: "ERP" },
  { key: "bankAccount", label: "Bank account (IBAN)", group: "Vendor", source: "ICC" },
  { key: "vendorBalance", label: "Vendor balance", group: "Vendor", source: "IBI" },
  { key: "invoiceNumber", label: "Invoice number", group: "Document", source: "ICC" },
  { key: "invoiceDate", label: "Invoice date", group: "Document", source: "ICC" },
  { key: "postingDate", label: "Posting date", group: "Document", source: "ERP" },
  { key: "dueDate", label: "Net due date", group: "Document", source: "ERP" },
  { key: "poNumber", label: "Purchase order", group: "Matching", source: "ERP" },
  { key: "grNumber", label: "Goods Receipt", group: "Matching", source: "ERP" },
  { key: "quantity", label: "Invoiced quantity", group: "Matching", source: "ICC" },
  { key: "unitPrice", label: "Unit price", group: "Matching", source: "ICC" },
  { key: "netAmount", label: "Net amount", group: "Amounts", source: "ICC" },
  { key: "taxCode", label: "Tax code", group: "Amounts", source: "ERP" },
  { key: "grossAmount", label: "Gross amount", group: "Amounts", source: "ICC" },
  { key: "paymentBlock", label: "Payment block", group: "Workflow", source: "ERP" },
  { key: "workflowStatus", label: "Workflow status", group: "Workflow", source: "Invoice workflow" },
  { key: "approver", label: "Approver", group: "Workflow", source: "Invoice workflow" },
];

const SOURCE_DEFAULTS: Record<SourceSystem, string> = {
  ERP: "Open items, PO and GR history",
  "Invoice workflow": "Approval trail and parking reasons",
  ICC: "Captured invoice header and lines",
  IBI: "Vendor balance and payment analytics",
};

export function makeCase(spec: CaseSpec): ApCase {
  const vendor = VENDORS[spec.vendor];
  const invoice = buildInvoice(vendor, spec.invoice);
  const totals = invoiceTotals(invoice);
  const meta = ANOMALY_META[spec.type];
  const openedAt = addHours(DEMO_START, -spec.openedHoursAgo);
  const dueAt = addHours(openedAt, spec.slaHours ?? meta.slaHours);
  const closed = spec.status === "resolved" || spec.status === "dismissed";
  const resolvedAt = closed ? addHours(DEMO_START, -(spec.closedHoursAgo ?? 2)) : undefined;
  const firstLine = invoice.lines[0];

  const sources: SourceCheck[] = (Object.keys(SOURCE_DEFAULTS) as SourceSystem[]).map((system) => ({
    system,
    status: spec.sources?.[system]?.status ?? "ok",
    note: spec.sources?.[system]?.note ?? SOURCE_DEFAULTS[system],
  }));
  const dataComplete = sources.every((s) => s.status === "ok");

  const defaults: Record<FieldKey, string> = {
    vendorName: vendor.name,
    vendorId: vendor.id,
    bankAccount: invoice.vendor.iban,
    vendorBalance: `Credit ${formatMoney(totals.gross)}`,
    invoiceNumber: invoice.invoiceNumber,
    invoiceDate: formatDate(invoice.invoiceDate),
    postingDate: formatDate(spec.postingDate ?? invoice.invoiceDate),
    dueDate: formatDate(invoice.dueDate),
    poNumber: invoice.poNumber,
    grNumber: invoice.grReference,
    quantity: firstLine ? `${firstLine.quantity} ${firstLine.uom}` : "–",
    unitPrice: firstLine ? formatMoney(firstLine.unitPrice) : "–",
    netAmount: formatMoney(totals.net),
    taxCode: spec.taxCode ?? `V2 – Input VAT ${Math.round(invoice.taxRate * 100)}%`,
    grossAmount: formatMoney(totals.gross),
    paymentBlock: "None",
    workflowStatus: "Approved",
    approver: "R. Novak",
  };

  const fields: CaseField[] = FIELD_DEFS.map((def) => {
    const patch = spec.fields?.[def.key] ?? {};
    const status = patch.status ?? "ok";
    return {
      ...def,
      value: defaults[def.key],
      ...patch,
      status,
      isSuspected: patch.isSuspected ?? (status === "suspected" || status === "error"),
    };
  });

  const recommendation: Recommendation = {
    ...spec.recommendation,
    policyRef: spec.recommendation.policyRef ?? `AP-POL-${spec.type.toUpperCase().replace(/_/g, "-")} v3.2`,
  };

  const draft: ApCase = {
    id: spec.id,
    invoiceNumber: invoice.invoiceNumber,
    vendor: vendor.name,
    vendorId: vendor.id,
    companyCode: "VL10",
    amount: spec.amount ?? totals.gross,
    currency: invoice.currency,
    anomalyType: spec.type,
    anomalyLabel: spec.label,
    severity: spec.severity,
    caseStatus: spec.status,
    userDecision: defaultDecision(spec),
    scenario: spec.scenario,
    sla: { policy: meta.slaPolicy, openedAt, dueAt, resolvedAt },
    dataComplete,
    sources,
    rootCause: spec.rootCause,
    recommendation,
    fields,
    invoice,
    history: [],
    assignedTo: spec.assignedTo,
    writeOff: { ageDays: 24, followUps: 0, vendorActive: true, ...spec.writeOff },
    simulatedOutcome: spec.outcome,
  };

  draft.assignedTo ??= defaultAssignee(draft);
  draft.history = buildHistory(draft, spec);
  return draft;
}

function defaultDecision(spec: CaseSpec): UserDecision {
  switch (spec.status) {
    case "new":
    case "in_review":
      return "pending";
    case "escalated":
      return spec.recommendation.action === "escalate" ? "accepted_recommendation" : "escalated_manually";
    case "write_off_proposed":
      return "write_off_requested";
    case "dismissed":
      return "dismissed_false_positive";
    default:
      return "accepted_recommendation";
  }
}

function defaultAssignee(c: ApCase): ApCase["assignedTo"] {
  if (c.caseStatus === "handed_off") return "Communicator Agent";
  if (c.caseStatus === "escalated") return escalationRoleFor(c);
  if (c.caseStatus === "write_off_proposed") return "Financial Controller";
  return undefined;
}

function buildHistory(c: ApCase, spec: CaseSpec): HistoryEvent[] {
  const events: HistoryEvent[] = [];
  const opened = c.sla.openedAt;
  const push = (
    at: string,
    actor: string,
    actorType: HistoryEvent["actorType"],
    title: string,
    tone: HistoryTone,
    detail?: string,
    target?: string,
  ) => events.push({ id: `${c.id}-e${events.length + 1}`, at, actor, actorType, title, tone, detail, target });

  const agent = "AP Anomaly Agent";
  push(addHours(opened, -0.5), agent, "agent", "Retrieved open-item data", "neutral",
    `Read-only pull from ERP, invoice workflow, ICC and IBI for ${c.vendor}.`);

  if (c.dataComplete) {
    push(addHours(opened, -0.4), agent, "agent", "Data completeness check passed", "success", "4 of 4 sources available and consistent.");
    push(addHours(opened, -0.3), agent, "agent", `Anomaly classified: ${c.anomalyLabel}`, "warning",
      `Confidence ${c.recommendation.confidence}% · ${c.severity} severity`);
    push(addHours(opened, -0.2), agent, "agent", "Root cause identified", "info", c.rootCause.summary);
    push(opened, agent, "agent", "Resolution plan drafted", "info", c.recommendation.title);
  } else {
    const gaps = c.sources.filter((s) => s.status !== "ok").map((s) => `${s.system}: ${s.note}`).join(" · ");
    push(addHours(opened, -0.4), agent, "agent", "Data completeness check failed", "error", gaps);
    push(opened, agent, "agent", "Analysis paused – escalation required", "warning",
      "The agent does not classify on partial data. Recommends escalation to a Human Operator.");
  }

  const target = c.recommendation.targetRole;
  const reviewer = CURRENT_USER.name;
  const handoff = (at: string) => {
    push(at, reviewer, "human", "Recommendation accepted", "neutral", c.recommendation.title);
    push(addHours(at, 0.1), agent, "agent", "Proposed actions shared with Communicator Agent", "info",
      spec.statusNote ?? "Resolution steps and evidence pack attached.", `Communicator Agent → ${target}`);
    push(addHours(at, 0.3), "Communicator Agent", "communicator", `Follow-up sent to ${target}`, "neutral",
      "Awaiting confirmation. Status updates sync back to this dashboard.", target);
  };

  switch (c.caseStatus) {
    case "in_review":
      push(addHours(opened, 1), reviewer, "human", "Review started", "neutral", `${CURRENT_USER.role} opened the case.`);
      break;
    case "handed_off":
      handoff(addHours(opened, 2));
      break;
    case "escalated": {
      const role = c.assignedTo ?? escalationRoleFor(c);
      if (c.dataComplete && spec.recommendation.action !== "escalate") handoff(addHours(opened, 2));
      push(addHours(opened, c.dataComplete ? 6 : 1), c.dataComplete ? agent : reviewer, c.dataComplete ? "agent" : "human",
        `Escalated to ${role}`, "error", spec.statusNote ?? "Escalation matrix applied.", role);
      break;
    }
    case "write_off_proposed":
      push(addHours(opened, 4), reviewer, "human", "Formal write-off proposal prepared", "warning",
        spec.statusNote ?? "Eligibility criteria and recovery history attached.", "Financial Controller");
      break;
    case "resolved":
      handoff(addHours(opened, 2));
      push(c.sla.resolvedAt ?? opened, "Communicator Agent", "communicator", `Feedback received from ${target}`, "success",
        spec.statusNote ?? "Issue confirmed fixed in source system.");
      push(c.sla.resolvedAt ?? opened, agent, "agent", "Case closed within SLA", "success", "Outcome documented for audit.");
      break;
    case "dismissed":
      push(c.sla.resolvedAt ?? opened, reviewer, "human", "Dismissed as false positive", "neutral",
        spec.statusNote ?? "Reviewer confirmed the item is expected.");
      break;
    default:
      break;
  }

  for (const extra of spec.extraHistory ?? []) {
    const { hoursAgo, ...rest } = extra;
    events.push({ ...rest, id: `${c.id}-x${events.length + 1}`, at: addHours(DEMO_START, -hoursAgo) });
  }

  return events.sort((a, b) => a.at.localeCompare(b.at));
}

