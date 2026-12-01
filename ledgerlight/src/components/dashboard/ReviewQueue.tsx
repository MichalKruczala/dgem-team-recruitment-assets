import { CaseWorkspace } from "../workspace/CaseWorkspace";
import { CaseCollection } from "./CaseCollection";
import { GlobalFilters } from "./GlobalFilters";
import { PageIntro } from "./PageIntro";
import { useCaseStore } from "../../store/useCaseStore";

/** Working view: filters, case carousel (or the docked drawer) and the selected case workspace. No statistics. */
export function ReviewQueue() {
  const docked = useCaseStore((s) => s.panelMode === "drawer");

  return (
    <div className="flex flex-col gap-6">
      <PageIntro variant="queue" />

      {/* Docked: the section is not rendered at all, so it takes no space and leaves no placeholder. */}
      {!docked && (
        <section aria-label="Cases" className="flex flex-col gap-4 rounded-lg border border-border bg-background p-4 sm:p-6">
          <GlobalFilters variant="inline" />
          <CaseCollection orientation="horizontal" />
        </section>
      )}

      <CaseWorkspace />
    </div>
  );
}
