import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { cn } from "../../lib/cn";
import { useCaseStore } from "../../store/useCaseStore";

/** Bottom-centred action feedback. Auto-clears (timer lives in the store).
 *  Kinds: `standard`; `reply` is a simulated reply arriving, drawn taller with larger type so the state change is
 *  hard to miss. It carries a "View case" button that opens the case and marks its notification read. */
export function Toast() {
  const toastMessage = useCaseStore((s) => s.toastMessage);
  const toastType = useCaseStore((s) => s.toastType);
  const toastKind = useCaseStore((s) => s.toastKind);
  const toastId = useCaseStore((s) => s.toastId);
  const notificationId = useCaseStore((s) => s.toastNotificationId);
  const openNotification = useCaseStore((s) => s.openNotification);
  const reply = toastKind === "reply";
  const iconSize = reply ? "w-6 h-6" : "w-5 h-5";

  return (
    <div role="status" aria-live="polite" className="contents">
      {toastMessage && (
        <div
          key={toastId}
          className={cn(
            "fixed bottom-10 left-1/2 -translate-x-1/2 z-[600] w-[92vw] sm:w-auto max-w-md bg-grey-900 text-white px-4 sm:px-6 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none",
            reply && "max-w-xl min-h-[4.5rem] gap-4 px-5 py-5 sm:px-8",
          )}
        >
          <div className="shrink-0">
            {toastType === "success" ? (
              <CheckCircle2 className={cn(iconSize, "text-accent")} aria-hidden="true" />
            ) : toastType === "info" ? (
              <Info className={cn(iconSize, "text-dgem-light-blue")} aria-hidden="true" />
            ) : (
              <Info className={cn(iconSize, "text-dgem-yellow")} aria-hidden="true" />
            )}
            <span className="sr-only">{toastType === "warning" ? "Warning: " : toastType === "success" ? "Success: " : ""}</span>
          </div>
          <span className={cn("text-xs sm:text-sm font-bold leading-snug", reply && "text-sm sm:text-base")}>{toastMessage}</span>
          {notificationId && (
            <button
              type="button"
              onClick={() => openNotification(notificationId)}
              className="dgem-btn dgem-btn-sm dgem-btn--outlined ml-2 shrink-0 gap-1 !border-white !text-white hover:!bg-white/10"
            >
              View case <ArrowRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
