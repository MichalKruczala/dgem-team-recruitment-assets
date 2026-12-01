import { LayoutDashboard, ListChecks, type LucideIcon } from "lucide-react";
import { useRef, type KeyboardEvent } from "react";
import { cn } from "../../lib/cn";
import { useKpis } from "../../store/selectors";
import { useCaseStore } from "../../store/useCaseStore";
import type { AppView } from "../../types/case";

export const viewTabId = (v: AppView) => `view-tab-${v}`;
export const viewPanelId = (v: AppView) => `view-panel-${v}`;

const VIEWS: Array<{ view: AppView; label: string; icon: LucideIcon }> = [
  { view: "overview", label: "Statistics Overview", icon: LayoutDashboard },
  { view: "queue", label: "Review Queue", icon: ListChecks },
];

/** Primary navigation: the two views of the app as a bordered segmented control (AGEM `dgem-switcher`). */
export function ViewSwitcher() {
  const activeView = useCaseStore((s) => s.activeView);
  const setActiveView = useCaseStore((s) => s.setActiveView);
  const needsAction = useKpis().needsAction;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (index + delta + VIEWS.length) % VIEWS.length;
    const target = VIEWS[next];
    if (!target) return;
    setActiveView(target.view);
    refs.current[next]?.focus();
  };

  return (
    <div className="dgem-switcher shrink-0 border-2 border-foreground p-1 shadow-sm" role="tablist" aria-label="Application view">
      {VIEWS.map(({ view, label, icon: Icon }, i) => {
        const active = view === activeView;
        return (
          <button
            key={view}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={viewTabId(view)}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={viewPanelId(view)}
            aria-label={label}
            title={label}
            tabIndex={active ? 0 : -1}
            onClick={() => setActiveView(view)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn("dgem-switcher-item h-9 gap-2 px-3 text-body font-medium sm:px-4", active && "dgem-switcher-item--active")}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
            {view === "queue" && <span className="dgem-switcher-item__count">{needsAction}</span>}
          </button>
        );
      })}
    </div>
  );
}
