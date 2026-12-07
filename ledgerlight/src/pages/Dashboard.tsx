import { useEffect, useRef } from "react";
import { ReviewQueue } from "../components/dashboard/ReviewQueue";
import { StatisticsOverview } from "../components/dashboard/StatisticsOverview";
import { RightDrawer } from "../components/drawer/RightDrawer";
import { InvoiceModal } from "../components/invoice/InvoiceModal";
import { viewPanelId, viewTabId } from "../components/layout/ViewSwitcher";
import { useCaseStore } from "../store/useCaseStore";

/** Tuck the header away once the user is a third of the way down; bring it back at the top. */
const HIDE_AT_FRACTION = 1 / 3;
const SHOW_AT_TOP_PX = 8;
/** Pages that barely scroll keep their header, otherwise hiding it would remove the scroll range itself. */
const MIN_SCROLL_RANGE_PX = 400;

/** Hosts the two views (statistics landing, review queue) and the overlays that belong to the queue. */
export function Dashboard() {
  const activeView = useCaseStore((s) => s.activeView);
  const setBarsHidden = useCaseStore((s) => s.setBarsHidden);
  const scrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const range = el.scrollHeight - el.clientHeight;
      const hidden = useCaseStore.getState().barsHidden;
      if (!hidden && range > MIN_SCROLL_RANGE_PX && el.scrollTop > range * HIDE_AT_FRACTION) setBarsHidden(true);
      else if (hidden && el.scrollTop <= SHOW_AT_TOP_PX) setBarsHidden(false);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
      setBarsHidden(false);
    };
  }, [setBarsHidden]);

  // Each view starts at the top with the header visible, so the switcher is never hidden after a switch.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
    setBarsHidden(false);
  }, [activeView, setBarsHidden]);

  return (
    <main ref={scrollRef} className="dgem-scrollbar relative min-h-0 flex-1 overflow-y-auto">
      <div
        role="tabpanel"
        id={viewPanelId(activeView)}
        aria-labelledby={viewTabId(activeView)}
        className="mx-auto w-full max-w-[1440px] p-4 sm:p-8"
      >
        {activeView === "overview" ? <StatisticsOverview /> : <ReviewQueue />}
      </div>

      <RightDrawer enabled={activeView === "queue"} />
      <InvoiceModal />
    </main>
  );
}
