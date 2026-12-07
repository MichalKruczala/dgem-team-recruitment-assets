import { create } from "zustand";
import { createMockCases } from "../data/mockCases";
import {
  ANOMALY_META,
  CURRENT_USER,
  DEMO_START,
  escalationRoleFor,
  isWriteOffEligible,
  queueOf,
} from "../lib/domain";
import { addHours, formatMoney } from "../lib/format";
import { slaState } from "../lib/sla";
import type {
  AnomalyType,
  ApCase,
  AppNotification,
  AppView,
  CaseFilters,
  CaseStatus,
  HistoryEvent,
  PanelMode,
  QueueFilter,
  StakeholderRole,
  ToastKind,
  ToastType,
} from "../types/case";

export const TOAST_DURATION_MS = 5000;
/** Long enough for the confirmation toast to fade, so the user can browse other cases while the reply is pending. */
const COMMUNICATOR_REPLY_MS = 8000;
/** A reply toast carries a "View case" action, so it stays up a little longer. */
const REPLY_TOAST_DURATION_MS = 8000;

const DEFAULT_FILTERS: CaseFilters = { queue: "needs_action", anomalyTypes: [], status: "all", search: "" };

interface CaseState {
  cases: ApCase[];
  demoNow: string;
  selectedCaseId: string | null;
  filters: CaseFilters;
  /** Which top-level view is showing: the statistics landing page or the working queue. */
  activeView: AppView;
  panelMode: PanelMode;
  drawerOpen: boolean;
  invoiceCaseId: string | null;
  /** True while the dashboard is scrolled far enough that the header tucks away. */
  barsHidden: boolean;
  toastMessage: string | null;
  toastType: ToastType;
  toastKind: ToastKind;
  toastId: number;
  /** Set while the toast offers "View case": the notification it belongs to. */
  toastNotificationId: string | null;
  notifications: AppNotification[];
  /** Bumped on every arrival; the avatar replays its attention animation when it changes. */
  notificationPulse: number;

  selectCase: (id: string) => void;
  setQueue: (queue: QueueFilter) => void;
  toggleAnomalyType: (type: AnomalyType) => void;
  clearAnomalyTypes: () => void;
  setStatusFilter: (status: CaseStatus | "all") => void;
  setSearch: (search: string) => void;
  resetFilters: () => void;

  setActiveView: (view: AppView) => void;
  setPanelMode: (mode: PanelMode) => void;
  setDrawerOpen: (open: boolean) => void;
  openInvoice: (id: string) => void;
  closeInvoice: () => void;
  setBarsHidden: (hidden: boolean) => void;

  showToast: (message: string, type?: ToastType, kind?: ToastKind, notificationId?: string) => void;
  clearToast: () => void;
  markNotificationsRead: () => void;
  /** Marks the notification read, dismisses its toast and opens the case in the Review Queue. */
  openNotification: (id: string) => void;

  sendToCommunicator: (id: string, note?: string) => void;
  escalateCase: (id: string, role: StakeholderRole, note?: string) => void;
  proposeWriteOff: (id: string, justification?: string) => void;
  markResolved: (id: string, note?: string) => void;
  dismissCase: (id: string, reason?: string) => void;
  reopenCase: (id: string) => void;
  advanceClock: (hours: number) => void;
  resetDemo: () => void;
}

/* Timers live outside the store: they are side effects, not state. The epoch
   invalidates callbacks scheduled before a demo reset. */
let toastTimer: ReturnType<typeof setTimeout> | undefined;
let demoEpoch = 0;
let eventSeq = 0;
let notificationSeq = 0;

function event(at: string, e: Omit<HistoryEvent, "id" | "at">): HistoryEvent {
  eventSeq += 1;
  return { ...e, id: `evt-${Date.now()}-${eventSeq}`, at };
}

function initialSelection(cases: ApCase[]): string | null {
  return cases.find((c) => c.id === "AP-26-0412")?.id ?? cases[0]?.id ?? null;
}

const initialCases = createMockCases();

export const useCaseStore = create<CaseState>()((set, get) => {
  const updateCase = (id: string, fn: (c: ApCase) => ApCase) =>
    set((s) => ({ cases: s.cases.map((c) => (c.id === id ? fn(c) : c)) }));

  const findCase = (id: string) => get().cases.find((c) => c.id === id);

  /** Adds an unread notification (the avatar reacts to it) and raises the reply toast linking to the case. */
  const notify = (caseId: string, title: string, summary: string, type: ToastType) => {
    const notification: AppNotification = {
      id: `ntf-${Date.now()}-${++notificationSeq}`,
      caseId,
      title,
      summary,
      timestamp: get().demoNow,
      read: false,
    };
    set((s) => ({ notifications: [notification, ...s.notifications], notificationPulse: s.notificationPulse + 1 }));
    get().showToast(`${caseId}: ${title}. ${summary}`, type, "reply", notification.id);
  };

  const scheduleCommunicatorReply = (id: string) => {
    const epoch = demoEpoch;
    setTimeout(() => {
      if (epoch !== demoEpoch) return;
      const c = findCase(id);
      if (!c || c.caseStatus !== "handed_off") return;
      const now = get().demoNow;
      const target = c.recommendation.targetRole;

      if (c.simulatedOutcome === "resolves") {
        const late = new Date(now) > new Date(c.sla.dueAt);
        updateCase(id, (x) => ({
          ...x,
          caseStatus: "resolved",
          assignedTo: undefined,
          sla: { ...x.sla, resolvedAt: now },
          history: [
            ...x.history,
            event(now, {
              actor: "Communicator Agent",
              actorType: "communicator",
              title: `Feedback received from ${target}`,
              detail: "Fix confirmed in the source system. Agent re-checked the item: no open anomaly.",
              tone: "success",
            }),
            event(now, {
              actor: "AP Anomaly Agent",
              actorType: "agent",
              title: late ? "Case closed after SLA" : "Case closed within SLA",
              detail: "Outcome documented for audit.",
              tone: late ? "warning" : "success",
            }),
          ],
        }));
        notify(id, `${target} confirmed the fix`, `Case closed ${late ? "after" : "within"} SLA.`, "success");
      } else {
        updateCase(id, (x) => ({
          ...x,
          history: [
            ...x.history,
            event(now, {
              actor: "Communicator Agent",
              actorType: "communicator",
              title: `Delivered to ${target} – no response yet`,
              detail: "SLA monitor will escalate automatically if the deadline passes.",
              tone: "warning",
            }),
          ],
        }));
        notify(id, `No response from ${target} yet`, "SLA monitor is watching the deadline.", "info");
      }
    }, COMMUNICATOR_REPLY_MS);
  };

  return {
    cases: initialCases,
    demoNow: DEMO_START,
    selectedCaseId: initialSelection(initialCases),
    filters: DEFAULT_FILTERS,
    activeView: "overview",
    panelMode: "inline",
    drawerOpen: false,
    invoiceCaseId: null,
    barsHidden: false,
    toastMessage: null,
    toastType: "info",
    toastKind: "standard",
    toastId: 0,
    toastNotificationId: null,
    notifications: [],
    notificationPulse: 0,

    selectCase: (id) => set({ selectedCaseId: id }),

    setQueue: (queue) => set((s) => ({ filters: { ...s.filters, queue, status: "all" } })),
    toggleAnomalyType: (type) =>
      set((s) => {
        const has = s.filters.anomalyTypes.includes(type);
        const anomalyTypes = has ? s.filters.anomalyTypes.filter((t) => t !== type) : [...s.filters.anomalyTypes, type];
        return { filters: { ...s.filters, anomalyTypes } };
      }),
    clearAnomalyTypes: () => set((s) => ({ filters: { ...s.filters, anomalyTypes: [] } })),
    setStatusFilter: (status) => set((s) => ({ filters: { ...s.filters, status } })),
    setSearch: (search) => set((s) => ({ filters: { ...s.filters, search } })),
    resetFilters: () => set({ filters: DEFAULT_FILTERS }),

    setActiveView: (activeView) => set({ activeView, drawerOpen: false }),
    setPanelMode: (panelMode) => set({ panelMode, drawerOpen: false }),
    setDrawerOpen: (drawerOpen) => set({ drawerOpen }),
    openInvoice: (id) => set({ invoiceCaseId: id }),
    closeInvoice: () => set({ invoiceCaseId: null }),
    setBarsHidden: (barsHidden) => set((s) => (s.barsHidden === barsHidden ? s : { barsHidden })),

    showToast: (message, type = "info", kind = "standard", notificationId) => {
      clearTimeout(toastTimer);
      const toastId = get().toastId + 1;
      set({ toastMessage: message, toastType: type, toastKind: kind, toastId, toastNotificationId: notificationId ?? null });
      toastTimer = setTimeout(
        () => {
          if (get().toastId === toastId) set({ toastMessage: null, toastNotificationId: null });
        },
        notificationId ? REPLY_TOAST_DURATION_MS : TOAST_DURATION_MS,
      );
    },
    clearToast: () => {
      clearTimeout(toastTimer);
      set({ toastMessage: null, toastNotificationId: null });
    },

    markNotificationsRead: () =>
      set((s) => (s.notifications.some((n) => !n.read) ? { notifications: s.notifications.map((n) => (n.read ? n : { ...n, read: true })) } : s)),
    openNotification: (id) => {
      const n = get().notifications.find((x) => x.id === id);
      if (!n) return;
      const c = findCase(n.caseId);
      get().clearToast();
      set((s) => ({
        notifications: s.notifications.map((x) => (x.id === id ? { ...x, read: true } : x)),
        activeView: "queue",
        drawerOpen: false,
        selectedCaseId: n.caseId,
        // Show the case in the list too: land on the queue it now belongs to, with no other filter hiding it.
        filters: c ? { queue: queueOf(c.caseStatus), anomalyTypes: [], status: "all", search: "" } : s.filters,
      }));
    },

    sendToCommunicator: (id, note) => {
      const c = findCase(id);
      if (!c) return;
      if (!c.dataComplete) {
        get().showToast(`Data is incomplete. Escalate to a Human Operator instead.`, "warning");
        return;
      }
      const now = get().demoNow;
      const target = c.recommendation.targetRole;
      const accepted = c.recommendation.action === "send_to_communicator";
      updateCase(id, (x) => ({
        ...x,
        caseStatus: "handed_off",
        userDecision: accepted ? "accepted_recommendation" : x.userDecision,
        assignedTo: "Communicator Agent",
        history: [
          ...x.history,
          event(now, {
            actor: CURRENT_USER.name,
            actorType: "human",
            title: accepted ? "Recommendation accepted" : "Sent for follow-up",
            detail: note || x.recommendation.title,
            tone: "neutral",
          }),
          event(now, {
            actor: "AP Anomaly Agent",
            actorType: "agent",
            title: "Proposed actions shared with Communicator Agent",
            detail: "Resolution steps, evidence and source extracts attached. No ERP changes made.",
            target: `Communicator Agent → ${target}`,
            tone: "info",
          }),
        ],
      }));
      get().showToast(`Sent to the Communicator Agent. You'll be notified when ${target} replies.`, "info");
      scheduleCommunicatorReply(id);
    },

    escalateCase: (id, role, note) => {
      const c = findCase(id);
      if (!c) return;
      const now = get().demoNow;
      const accepted = c.recommendation.action === "escalate" && c.recommendation.targetRole === role;
      updateCase(id, (x) => ({
        ...x,
        caseStatus: "escalated",
        userDecision: accepted ? "accepted_recommendation" : "escalated_manually",
        assignedTo: role,
        history: [
          ...x.history,
          event(now, {
            actor: CURRENT_USER.name,
            actorType: "human",
            title: `Escalated to ${role}`,
            detail: note || (x.dataComplete ? "Escalation matrix applied." : "Data gap – the agent cannot complete the analysis."),
            target: role,
            tone: "error",
          }),
        ],
      }));
      get().showToast(`Escalated to ${role}.`, "warning");
    },

    proposeWriteOff: (id, justification) => {
      const c = findCase(id);
      if (!c) return;
      const now = get().demoNow;
      const eligible = isWriteOffEligible(c);
      updateCase(id, (x) => ({
        ...x,
        caseStatus: "write_off_proposed",
        userDecision: x.recommendation.action === "propose_write_off" ? "accepted_recommendation" : "write_off_requested",
        assignedTo: "Financial Controller",
        history: [
          ...x.history,
          event(now, {
            actor: CURRENT_USER.name,
            actorType: "human",
            title: eligible ? "Formal write-off proposal submitted" : "Write-off proposal submitted as exception",
            detail: justification || `Proposal for ${formatMoney(Math.abs(x.amount))} with the evidence pack attached.`,
            target: "Financial Controller",
            tone: "warning",
          }),
        ],
      }));
      get().showToast(
        `Write-off proposal sent to the Financial Controller${eligible ? "" : " as an exception"}.`,
        eligible ? "info" : "warning",
      );
    },

    markResolved: (id, note) => {
      const now = get().demoNow;
      const c = findCase(id);
      if (!c) return;
      const late = new Date(now) > new Date(c.sla.dueAt);
      updateCase(id, (x) => ({
        ...x,
        caseStatus: "resolved",
        userDecision: "marked_resolved",
        assignedTo: undefined,
        sla: { ...x.sla, resolvedAt: now },
        history: [
          ...x.history,
          event(now, {
            actor: CURRENT_USER.name,
            actorType: "human",
            title: late ? "Marked resolved – after SLA" : "Marked resolved within SLA",
            detail: note || "Outcome documented for audit.",
            tone: late ? "warning" : "success",
          }),
        ],
      }));
      get().showToast(`Marked resolved${late ? " (after SLA)" : " within SLA"}.`, late ? "warning" : "success");
    },

    dismissCase: (id, reason) => {
      const now = get().demoNow;
      updateCase(id, (x) => ({
        ...x,
        caseStatus: "dismissed",
        userDecision: "dismissed_false_positive",
        assignedTo: undefined,
        sla: { ...x.sla, resolvedAt: now },
        history: [
          ...x.history,
          event(now, {
            actor: CURRENT_USER.name,
            actorType: "human",
            title: "Dismissed as false positive",
            detail: reason || "Feedback logged to improve agent classification.",
            tone: "neutral",
          }),
        ],
      }));
      get().showToast(`Dismissed as a false positive. Feedback logged for the agent.`, "info");
    },

    reopenCase: (id) => {
      const now = get().demoNow;
      updateCase(id, (x) => ({
        ...x,
        caseStatus: "in_review",
        userDecision: "pending",
        assignedTo: undefined,
        sla: { ...x.sla, resolvedAt: undefined },
        history: [
          ...x.history,
          event(now, { actor: CURRENT_USER.name, actorType: "human", title: "Case reopened", tone: "info" }),
        ],
      }));
      get().showToast(`Case reopened and back in your queue.`, "info");
    },

    advanceClock: (hours) => {
      const before = get().demoNow;
      const now = addHours(before, hours);
      let resolved = 0;
      let escalated = 0;
      let writeOffs = 0;
      let breached = 0;

      const cases = get().cases.map((c): ApCase => {
        const wasBreached = slaState(c, before) === "breached";
        if (c.caseStatus === "handed_off" && c.simulatedOutcome === "resolves") {
          resolved += 1;
          const late = new Date(now) > new Date(c.sla.dueAt);
          return {
            ...c,
            caseStatus: "resolved",
            assignedTo: undefined,
            sla: { ...c.sla, resolvedAt: now },
            history: [
              ...c.history,
              event(now, {
                actor: "Communicator Agent",
                actorType: "communicator",
                title: `Feedback received from ${c.recommendation.targetRole}`,
                detail: "Fix confirmed in the source system.",
                tone: "success",
              }),
              event(now, {
                actor: "AP Anomaly Agent",
                actorType: "agent",
                title: late ? "Case closed after SLA" : "Case closed within SLA",
                tone: late ? "warning" : "success",
              }),
            ],
          };
        }
        if (slaState(c, now) !== "breached" || wasBreached) return c;

        breached += 1;
        const breachEvent = event(now, {
          actor: "SLA monitor",
          actorType: "system",
          title: "SLA breached",
          detail: `${c.sla.policy} deadline passed.`,
          tone: "error",
        });
        if (c.caseStatus === "handed_off") {
          if (isWriteOffEligible(c)) {
            writeOffs += 1;
            return {
              ...c,
              caseStatus: "write_off_proposed",
              assignedTo: "Financial Controller",
              history: [
                ...c.history,
                breachEvent,
                event(now, {
                  actor: "AP Anomaly Agent",
                  actorType: "agent",
                  title: "Write-off proposal prepared",
                  detail: "All write-off criteria met. Proposal routed for approval.",
                  target: "Financial Controller",
                  tone: "warning",
                }),
              ],
            };
          }
          escalated += 1;
          const role = escalationRoleFor(c);
          return {
            ...c,
            caseStatus: "escalated",
            assignedTo: role,
            history: [
              ...c.history,
              breachEvent,
              event(now, {
                actor: "AP Anomaly Agent",
                actorType: "agent",
                title: `Escalated to ${role}`,
                detail: `Escalation matrix: ${ANOMALY_META[c.anomalyType].label} unresolved after SLA.`,
                target: role,
                tone: "error",
              }),
            ],
          };
        }
        return { ...c, history: [...c.history, breachEvent] };
      });

      set({ cases, demoNow: now });
      const parts = [
        resolved && `${resolved} resolved`,
        escalated && `${escalated} auto-escalated`,
        writeOffs && `${writeOffs} write-off proposed`,
        breached - escalated - writeOffs > 0 && `${breached - escalated - writeOffs} newly breached in your queue`,
      ].filter(Boolean);
      get().showToast(
        `SLA monitor +${hours}h: ${parts.length ? parts.join(", ") : "no changes"}.`,
        escalated || writeOffs || breached ? "warning" : "success",
      );
    },

    resetDemo: () => {
      demoEpoch += 1;
      const cases = createMockCases();
      set({
        cases,
        demoNow: DEMO_START,
        selectedCaseId: initialSelection(cases),
        filters: DEFAULT_FILTERS,
        invoiceCaseId: null,
        drawerOpen: false,
        notifications: [],
        notificationPulse: 0,
      });
      get().showToast(`Demo reset: ${cases.length} mocked cases restored and the clock rewound.`, "info");
    },
  };
});
