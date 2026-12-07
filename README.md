# Ledgerlight — AP Anomaly & Resolution Agent

Ledgerlight is an AI-first workspace where an AP Senior Accountant reviews month-end open-item anomalies, sees the agent's root cause and recommendation, and decides what happens next. The agent is advisory only: it never posts or edits anything in ERP.

> **All data is mocked.** Every vendor, case, invoice and figure is fictional, and there is no backend, login or ERP connection. This is an experience preview, not a production system.

The story behind the demo (use case, problem, users, value and future state) is on one page: [`Ledgerlight-One-Page-Overview.pptx`](./Ledgerlight-One-Page-Overview.pptx).

## Tech stack

React · TypeScript · Vite · Tailwind CSS · Recharts · Lucide React (plus Zustand for state)

## Quick start

```bash
cd ledgerlight
npm install
npm run dev
```

Then open http://localhost:5173. Use `npm run build` for a type-checked production build.

### Design system (not included)

The UI is styled with the proprietary DGEM design system (`@dgem/design-system`). It is licensed for Capgemini use only, so it is **not part of this repository**. The app expects it, as supplied with the task, at this path next to `ledgerlight/`:

```
0000-design-system-master/0000-design-system-master/
```

Place it there before `npm install`; `package.json` installs it through a local `file:` dependency.

## Data flow

```mermaid
flowchart LR
    SRC["ERP · Invoice Workflow · ICC · IBI<br/>(read-only, mocked)"] --> AGENT["AP Anomaly Agent<br/>+ Policy Rules"]
    AGENT -->|"root cause + recommendation"| UI["Ledgerlight UI<br/>AP Senior Accountant"]
    AGENT -.->|"incomplete data: analysis paused"| ESC["Escalation to<br/>Human Operator"]
    UI -->|"escalate"| ESC
    UI <-->|"hand-off / reply"| COMM["Communicator Agent"]
    COMM --> SLA["SLA Monitor<br/>& Audit Trail"]
    UI --> SLA
```

The accountant stays in control: the agent recommends, the accountant decides, and nothing is written back to the source systems.
