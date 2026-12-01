import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { QUEUE_META } from "../../lib/domain";
import { useFilteredCases } from "../../store/selectors";
import { useCaseStore } from "../../store/useCaseStore";
import { CaseCard, CaseCardSkeleton } from "./CaseCard";

const PAGE_SIZE = 8;
const REVEAL_DELAY_MS = 450;

interface CaseCollectionProps {
  orientation: "horizontal" | "vertical";
}

/** Case previews with incremental reveal: the next page "loads" as the sentinel scrolls into view. */
export function CaseCollection({ orientation }: CaseCollectionProps) {
  const cases = useFilteredCases();
  const filters = useCaseStore((s) => s.filters);
  const selectedId = useCaseStore((s) => s.selectedCaseId);
  const selectCase = useCaseStore((s) => s.selectCase);
  const setQueue = useCaseStore((s) => s.setQueue);
  const resetFilters = useCaseStore((s) => s.resetFilters);

  const filtersKey = JSON.stringify(filters);
  const [page, setPage] = useState({ key: filtersKey, count: PAGE_SIZE });
  const [loading, setLoading] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const horizontal = orientation === "horizontal";

  // New filter set → start again from the first page (render-phase reset, no extra effect pass).
  if (page.key !== filtersKey) setPage({ key: filtersKey, count: PAGE_SIZE });

  const visibleCount = Math.min(page.key === filtersKey ? page.count : PAGE_SIZE, cases.length);
  const hasMore = visibleCount < cases.length;

  const revealMore = useCallback(() => {
    setLoading(true);
    window.setTimeout(() => {
      setPage((p) => ({ ...p, count: p.count + PAGE_SIZE }));
      setLoading(false);
    }, REVEAL_DELAY_MS);
  }, []);

  useEffect(() => {
    const root = scrollerRef.current;
    const target = sentinelRef.current;
    if (!root || !target || !hasMore || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) revealMore();
      },
      { root, rootMargin: horizontal ? "0px 240px 0px 0px" : "0px 0px 200px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, loading, horizontal, revealMore, visibleCount]);

  const scrollByCards = (direction: 1 | -1) => {
    scrollerRef.current?.scrollBy({ left: direction * 608, behavior: "smooth" });
  };

  if (cases.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border-strong px-6 py-8 text-center">
        <Inbox size={24} className="text-muted-foreground" aria-hidden="true" />
        <p className="max-w-md text-body text-muted-foreground">
          {filters.queue === "needs_action" && !filters.search && filters.anomalyTypes.length === 0
            ? "Nothing needs your action. Handed-off and escalated cases stay visible under “Handed off / Escalated”."
            : `No cases match these filters in “${QUEUE_META[filters.queue].label}”.`}
        </p>
        <div className="flex gap-2">
          <button type="button" className="dgem-btn dgem-btn-md dgem-btn--outlined" onClick={() => setQueue("handed_off")}>
            View handed off
          </button>
          <button type="button" className="dgem-btn dgem-btn-md dgem-btn--ghost" onClick={resetFilters}>
            Clear filters
          </button>
        </div>
      </div>
    );
  }

  const cards = cases.slice(0, visibleCount);
  const cardWidth = horizontal ? "w-72" : "w-full";

  return (
    <div className={cn("flex min-h-0 flex-col gap-2", !horizontal && "flex-1")}>
      {/* The carousel shows the count and scroll arrows; the drawer already has its own count in its header. */}
      {horizontal && (
        <div className="flex items-center justify-between gap-2">
          <p className="text-caption text-muted-foreground" aria-live="polite">
            Showing {visibleCount} of {cases.length} · most urgent first
          </p>
          <div className="flex gap-2">
            <button type="button" className="dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost" aria-label="Scroll cases left" onClick={() => scrollByCards(-1)}>
              <ChevronLeft size={16} />
            </button>
            <button type="button" className="dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost" aria-label="Scroll cases right" onClick={() => scrollByCards(1)}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      <div
        ref={scrollerRef}
        className={cn(horizontal ? "dgem-carousel" : "dgem-scrollbar flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-1 pb-1 pr-2 pt-4")}
        aria-label="Anomaly cases"
      >
        {cards.map((c) => (
          <CaseCard key={c.id} c={c} selected={c.id === selectedId} onSelect={selectCase} className={cardWidth} />
        ))}
        {loading && (
          <>
            <CaseCardSkeleton className={cardWidth} />
            <CaseCardSkeleton className={cardWidth} />
          </>
        )}
        {hasMore && !loading && <div ref={sentinelRef} className={cn("shrink-0", horizontal ? "w-px" : "h-px")} aria-hidden="true" />}
      </div>
    </div>
  );
}
