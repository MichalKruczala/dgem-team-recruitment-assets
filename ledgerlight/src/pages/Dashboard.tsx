import { PanelRight } from "lucide-react";
import { CaseCollection } from "../components/dashboard/CaseCollection";
import { GlobalFilters } from "../components/dashboard/GlobalFilters";
import { KpiStrip } from "../components/dashboard/KpiStrip";
import { PageIntro } from "../components/dashboard/PageIntro";
import { RightDrawer } from "../components/drawer/RightDrawer";
import { InvoiceModal } from "../components/invoice/InvoiceModal";
import { CaseWorkspace } from "../components/workspace/CaseWorkspace";
import { QUEUE_META } from "../lib/domain";
import { useFilteredCases } from "../store/selectors";
import { useCaseStore } from "../store/useCaseStore";

/** Main view: overview → filters + case carousel (or docked drawer) → selected case workspace. */
export function Dashboard() {
  const panelMode = useCaseStore((s) => s.panelMode);
  const queue = useCaseStore((s) => s.filters.queue);
  const setDrawerOpen = useCaseStore((s) => s.setDrawerOpen);
  const matching = useFilteredCases().length;
  const docked = panelMode === "drawer";

  return (
    <main className="dgem-scrollbar relative flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 sm:p-8">
        <PageIntro />
        <KpiStrip />

        {docked ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-border-strong px-4 py-3">
            <p className="text-body text-muted-foreground">
              Cases and filters are docked in the side panel · {matching} in “{QUEUE_META[queue].label}”.
            </p>
            <button type="button" className="dgem-btn dgem-btn-md dgem-btn--ghost gap-2" onClick={() => setDrawerOpen(true)}>
              <PanelRight size={16} aria-hidden="true" />
              Open panel
            </button>
          </div>
        ) : (
          <section aria-label="Cases" className="flex flex-col gap-4">
            <GlobalFilters variant="inline" />
            <CaseCollection orientation="horizontal" />
          </section>
        )}

        <CaseWorkspace />
      </div>

      <RightDrawer />
      <InvoiceModal />
    </main>
  );
}
