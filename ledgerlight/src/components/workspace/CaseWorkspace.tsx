import { MousePointerClick } from "lucide-react";
import { useSelectedCase } from "../../store/selectors";
import { AgentFlow } from "./AgentFlow";
import { AuditTrail } from "./AuditTrail";
import { CaseHeader } from "./CaseHeader";
import { DecisionPanel } from "./DecisionPanel";
import { FieldGrid } from "./FieldGrid";
import { FindingsPanel } from "./FindingsPanel";

/** Everything about the selected case: flow, findings, decision, data and trail. */
export function CaseWorkspace() {
  const c = useSelectedCase();

  if (!c) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center text-muted-foreground">
        <MousePointerClick size={24} aria-hidden="true" />
        <p className="text-body">Select a case to see the agent’s findings and decide what happens next.</p>
      </div>
    );
  }

  return (
    <div key={c.id} className="flex flex-col gap-6 animate-in fade-in duration-300 motion-reduce:animate-none">
      <CaseHeader c={c} />
      <AgentFlow c={c} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <FindingsPanel c={c} />
        <DecisionPanel c={c} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section aria-labelledby="fields-title" className="dgem-card">
          <div className="dgem-card-body flex flex-col gap-4">
            <h3 id="fields-title" className="text-h3 font-medium">
              Case data
            </h3>
            <FieldGrid fields={c.fields} />
          </div>
        </section>
        <AuditTrail history={c.history} />
      </div>
    </div>
  );
}
