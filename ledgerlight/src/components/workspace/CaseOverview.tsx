import type { ApCase } from "../../types/case";
import { AgentFlow } from "./AgentFlow";
import { CaseSummary } from "./CaseSummary";
import { DecisionPanel } from "./DecisionPanel";

/** One top card for the selected case: summary on the left; process and decision stacked on the right. */
export function CaseOverview({ c }: { c: ApCase }) {
  return (
    // The card clips its content, so the floating Case ID badge is a sibling placed over its top edge.
    <div className="relative mt-4">
      <span className="absolute -top-4 left-4 z-10 rounded-full border border-dgem-light-blue-300 bg-dgem-light-blue-100 px-4 py-1.5 text-body font-bold text-dgem-dark-blue shadow-md">
        Case {c.id}
      </span>
      <section aria-label="Selected case" className="dgem-card">
        <div className="dgem-card-body grid gap-8 p-6 lg:grid-cols-[minmax(240px,1fr)_minmax(0,3fr)]">
          <CaseSummary c={c} />
          <div className="flex min-w-0 flex-col gap-4">
            <h3 className="text-h4 font-medium">Agent process</h3>
            <AgentFlow c={c} />
            <DecisionPanel c={c} />
          </div>
        </div>
      </section>
    </div>
  );
}
