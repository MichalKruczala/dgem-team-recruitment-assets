import { MousePointerClick } from "lucide-react";
import { useSelectedCase } from "../../store/selectors";
import { CaseOverview } from "./CaseOverview";

/** Everything about the selected case: overview card (summary and audit trail, process, findings, decision). */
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
    <div key={c.id} className="animate-in fade-in duration-300 motion-reduce:animate-none">
      <CaseOverview c={c} />
    </div>
  );
}
