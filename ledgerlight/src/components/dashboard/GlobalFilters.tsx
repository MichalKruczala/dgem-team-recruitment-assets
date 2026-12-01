import { PanelRightOpen, RotateCcw, Search, X } from "lucide-react";
import { useId, useMemo } from "react";
import { cn } from "../../lib/cn";
import { ANOMALY_META, ANOMALY_ORDER, QUEUE_META, QUEUE_ORDER, STATUS_META, STATUS_ORDER } from "../../lib/domain";
import { matchesFilters, useQueueCounts } from "../../store/selectors";
import { useCaseStore } from "../../store/useCaseStore";
import type { CaseStatus, QueueFilter } from "../../types/case";

const SHORT_QUEUE_LABEL: Record<QueueFilter, string> = {
  needs_action: "Needs action",
  handed_off: "Handed off",
  closed: "Closed",
  all: "All",
};

interface GlobalFiltersProps {
  variant: "inline" | "drawer";
}

/** One filter set, two placements. Everything reads and writes the Zustand store, so both stay in sync. */
export function GlobalFilters({ variant }: GlobalFiltersProps) {
  const filters = useCaseStore((s) => s.filters);
  const cases = useCaseStore((s) => s.cases);
  const setQueue = useCaseStore((s) => s.setQueue);
  const toggleAnomalyType = useCaseStore((s) => s.toggleAnomalyType);
  const clearAnomalyTypes = useCaseStore((s) => s.clearAnomalyTypes);
  const setStatusFilter = useCaseStore((s) => s.setStatusFilter);
  const setSearch = useCaseStore((s) => s.setSearch);
  const resetFilters = useCaseStore((s) => s.resetFilters);
  const resetDemo = useCaseStore((s) => s.resetDemo);
  const setPanelMode = useCaseStore((s) => s.setPanelMode);
  const showToast = useCaseStore((s) => s.showToast);
  const counts = useQueueCounts();
  const searchId = useId();
  const statusId = useId();
  const drawer = variant === "drawer";

  const typeCounts = useMemo(() => {
    const pool = cases.filter((c) => matchesFilters(c, { ...filters, anomalyTypes: [] }));
    return Object.fromEntries(ANOMALY_ORDER.map((t) => [t, pool.filter((c) => c.anomalyType === t).length]));
  }, [cases, filters]);

  const statusOptions: CaseStatus[] = QUEUE_META[filters.queue].statuses ?? STATUS_ORDER;
  const filtersActive =
    filters.queue !== "needs_action" || filters.anomalyTypes.length > 0 || filters.status !== "all" || filters.search !== "";

  return (
    <div className="flex flex-col gap-3" role="search" aria-label="Case filters">
      <div className={cn("flex flex-wrap items-center gap-3", drawer && "flex-col items-stretch")}>
        <div
          className={cn("dgem-switcher", drawer && "dgem-switcher--fill")}
          role="tablist"
          aria-label="Queue"
        >
          {QUEUE_ORDER.map((q) => {
            const active = filters.queue === q;
            return (
              <button
                key={q}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setQueue(q)}
                className={cn("dgem-switcher-item", active && "dgem-switcher-item--active")}
                title={QUEUE_META[q].label}
              >
                {drawer ? SHORT_QUEUE_LABEL[q] : QUEUE_META[q].label}
                <span className="dgem-switcher-item__count">{counts[q]}</span>
              </button>
            );
          })}
        </div>

        <div className={cn("flex flex-wrap items-center gap-3", drawer ? "w-full" : "flex-1")}>
          <label htmlFor={statusId} className="sr-only">
            Status
          </label>
          <select
            id={statusId}
            value={filters.status}
            onChange={(e) => setStatusFilter(e.target.value as CaseStatus | "all")}
            className={cn("dgem-select", drawer ? "flex-1" : "!w-44")}
          >
            <option value="all">All statuses</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </select>

          <div className={cn("dgem-search h-10", drawer ? "flex-1" : "min-w-[240px] flex-1 sm:max-w-xs")}>
            <Search size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
            <label htmlFor={searchId} className="sr-only">
              Search cases
            </label>
            <input
              id={searchId}
              type="text"
              value={filters.search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Case, invoice or vendor"
              className="min-w-0 flex-1 bg-transparent text-body2 outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              tabIndex={filters.search ? 0 : -1}
              className={cn(
                "shrink-0 overflow-hidden text-muted-foreground transition-all duration-200 ease-in-out hover:text-foreground",
                filters.search ? "w-4 opacity-100" : "w-0 opacity-0",
              )}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {!drawer && (
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={resetDemo}
              className="dgem-btn dgem-btn-md dgem-btn--ghost gap-2"
              title="Restore all mocked cases and rewind the demo clock"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Reset demo
            </button>
            <button
              type="button"
              onClick={() => {
                setPanelMode("drawer");
                showToast("Cases and filters moved to the side panel. Hover the right edge to open it.", "info");
              }}
              className="dgem-btn dgem-btn-md dgem-btn--outlined gap-2"
            >
              <PanelRightOpen size={16} aria-hidden="true" />
              Show in side panel
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2" aria-label="Anomaly type">
        <button
          type="button"
          onClick={clearAnomalyTypes}
          aria-pressed={filters.anomalyTypes.length === 0}
          className={cn("dgem-chip", filters.anomalyTypes.length === 0 ? "dgem-chip-selected" : "dgem-chip-default")}
        >
          All types
        </button>
        {ANOMALY_ORDER.map((t) => {
          const selected = filters.anomalyTypes.includes(t);
          const Icon = ANOMALY_META[t].icon;
          return (
            <button
              key={t}
              type="button"
              onClick={() => toggleAnomalyType(t)}
              aria-pressed={selected}
              className={cn("dgem-chip gap-1", selected ? "dgem-chip-selected" : "dgem-chip-default")}
              title={ANOMALY_META[t].description}
            >
              <Icon size={12} aria-hidden="true" />
              {ANOMALY_META[t].short}
              <span className="tabular-nums">· {typeCounts[t] ?? 0}</span>
            </button>
          );
        })}
        {filtersActive && (
          <button type="button" onClick={resetFilters} className="dgem-btn dgem-btn-sm dgem-btn--ghost ml-1">
            Clear filters
          </button>
        )}
      </div>

      {drawer && (
        <button
          type="button"
          onClick={resetDemo}
          className="dgem-btn dgem-btn-md dgem-btn--ghost gap-2 self-start"
          title="Restore all mocked cases and rewind the demo clock"
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset demo
        </button>
      )}
    </div>
  );
}
