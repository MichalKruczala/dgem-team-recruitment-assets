import { ArrowDown } from "lucide-react";
import type { ApCase } from "../../types/case";
import { AgentFlow } from "./AgentFlow";
import { AuditTrail } from "./AuditTrail";
import { CaseSummary } from "./CaseSummary";
import { CaseTopBadges } from "./CaseTopBadges";
import { DecisionPanel } from "./DecisionPanel";
import { FindingsPanel } from "./FindingsPanel";

/** Leads from step 4 (the fourth of six equal timeline columns, so 7/12 across) into the findings panel.
 *  Only drawn where the timeline is horizontal; the stacked layout has no single column to point from. */
function FlowToFindings() {
  return (
    <div className="relative -my-2 hidden h-8 xl:block" aria-hidden="true">
      <ArrowDown
        size={28}
        strokeWidth={2}
        className="absolute left-[58.3333%] top-0 -translate-x-1/2 text-dgem-light-blue"
      />
    </div>
  );
}

/** One top card for the selected case: summary and audit trail on the left; process, findings and decision stacked on the right. */
export function CaseOverview({ c }: { c: ApCase }) {
  return (
    // The card clips its content, so the floating top-edge badges are siblings placed over its top edge.
    <div className="relative mt-4">
      <CaseTopBadges c={c} />
      <section aria-label="Selected case" className="dgem-card">
        <div className="dgem-card-body grid gap-8 p-6 lg:grid-cols-[minmax(240px,1fr)_minmax(0,3fr)]">
          {/* Left column keeps its track width (the grid sets it); the trail only adds height beneath the metadata. */}
          <div className="flex min-w-0 flex-col gap-6">
            <CaseSummary c={c} />
            <AuditTrail history={c.history} />
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <h3 className="text-h4 font-medium">Agent process</h3>
            <AgentFlow c={c} />
            <FlowToFindings />
            <FindingsPanel c={c} />
            <DecisionPanel c={c} />
          </div>
        </div>
      </section>
    </div>
  );
}
