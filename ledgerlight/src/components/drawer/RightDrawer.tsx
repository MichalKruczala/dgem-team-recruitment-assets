import { ChevronLeft, PanelRightClose, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import { useFilteredCases } from "../../store/selectors";
import { useCaseStore } from "../../store/useCaseStore";
import { CaseCollection } from "../dashboard/CaseCollection";
import { GlobalFilters } from "../dashboard/GlobalFilters";

const PEEK_OPEN_DELAY_MS = 350;
const PEEK_VISIBLE_MS = 1600;
const HOVER_CLOSE_DELAY_MS = 200;

/** Docked mode: filters + case list slide in from the right edge on hover. No backdrop. */
export function RightDrawer({ enabled = true }: { enabled?: boolean }) {
  const panelMode = useCaseStore((s) => s.panelMode);
  const open = useCaseStore((s) => s.drawerOpen);
  const setDrawerOpen = useCaseStore((s) => s.setDrawerOpen);
  const setPanelMode = useCaseStore((s) => s.setPanelMode);
  const showToast = useCaseStore((s) => s.showToast);
  const invoiceOpen = useCaseStore((s) => s.invoiceCaseId !== null);
  const count = useFilteredCases().length;

  const drawerRef = useRef<HTMLElement>(null);
  const hoveringRef = useRef(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const [peeking, setPeeking] = useState(false);
  const docked = panelMode === "drawer";

  // One-time peek right after docking: show where cases and filters went, then tuck the panel away.
  useEffect(() => {
    if (!docked) return;
    setPeeking(true);
    const openTimer = window.setTimeout(() => setDrawerOpen(true), PEEK_OPEN_DELAY_MS);
    const closeTimerId = window.setTimeout(() => {
      if (!hoveringRef.current) setDrawerOpen(false);
      setPeeking(false);
    }, PEEK_OPEN_DELAY_MS + PEEK_VISIBLE_MS);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(closeTimerId);
    };
  }, [docked, setDrawerOpen]);

  const openDrawer = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setDrawerOpen(true);
  }, [setDrawerOpen]);

  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      // A native <select> popup sits outside the drawer box; keep the panel while it is in use.
      const active = document.activeElement;
      if (active?.tagName === "SELECT" && drawerRef.current?.contains(active)) return;
      setDrawerOpen(false);
    }, HOVER_CLOSE_DELAY_MS);
  }, [setDrawerOpen]);

  useEffect(() => {
    if (!open || invoiceOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, invoiceOpen, setDrawerOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  if (!docked || !enabled) return null;

  const dock = () => {
    setPanelMode("inline");
    showToast("Cases and filters are back on the dashboard.", "info");
  };

  return (
    <>
      {/* Invisible hot zone along the right edge + the visible handle. */}
      <div className="fixed right-0 top-0 z-40 h-[100dvh] w-2" onMouseEnter={openDrawer} aria-hidden="true" />
      <button
        type="button"
        onMouseEnter={openDrawer}
        onClick={() => {
          openDrawer();
          window.requestAnimationFrame(() => drawerRef.current?.focus());
        }}
        aria-controls="case-drawer"
        aria-expanded={open}
        aria-label={`Open cases and filters panel (${count} cases)`}
        className={cn(
          "dgem-edge-handle fixed right-0 top-1/2 z-40 flex h-28 w-8 -translate-y-1/2 flex-col items-center justify-center gap-2 rounded-l-lg border border-r-0 border-border-strong bg-background text-foreground shadow-md hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          peeking && "dgem-edge-handle--peek",
          open && "pointer-events-none opacity-0",
        )}
      >
        <ChevronLeft size={16} aria-hidden="true" />
        <span className="text-caption font-medium tabular-nums [writing-mode:vertical-rl]">Cases · {count}</span>
      </button>

      <aside
        id="case-drawer"
        ref={drawerRef}
        tabIndex={-1}
        aria-label="Cases and filters"
        inert={!open}
        onMouseEnter={() => {
          hoveringRef.current = true;
          openDrawer();
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
          scheduleClose();
        }}
        className={cn(
          "dgem-drawer fixed right-0 top-0 z-50 flex h-[100dvh] w-[440px] max-w-[92vw] flex-col bg-background outline-none",
          open ? "translate-x-0 shadow-[-10px_0_20px_rgba(0,0,0,0.1)]" : "translate-x-full",
        )}
      >
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-h3 font-medium">Cases &amp; filters</h2>
            <p className="text-caption text-muted-foreground">{count} matching cases</p>
          </div>
          <button type="button" onClick={dock} className="dgem-btn dgem-btn-md dgem-btn--outlined gap-2">
            <PanelRightClose size={16} aria-hidden="true" />
            Dock to dashboard
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost"
            aria-label="Hide panel"
          >
            <X size={14} />
          </button>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
          <GlobalFilters variant="drawer" />
          <CaseCollection orientation="vertical" />
        </div>
      </aside>
    </>
  );
}
