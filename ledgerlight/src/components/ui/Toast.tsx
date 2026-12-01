import { CheckCircle2, Info } from "lucide-react";
import { useCaseStore } from "../../store/useCaseStore";

/** Bottom-centred action feedback. Auto-clears after 5s (timer lives in the store). */
export function Toast() {
  const toastMessage = useCaseStore((s) => s.toastMessage);
  const toastType = useCaseStore((s) => s.toastType);
  const toastId = useCaseStore((s) => s.toastId);

  return (
    <div role="status" aria-live="polite" className="contents">
      {toastMessage && (
        <div
          key={toastId}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[600] w-[92vw] sm:w-auto max-w-md bg-grey-900 text-white px-4 sm:px-6 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none"
        >
          <div className="shrink-0">
            {toastType === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-accent" aria-hidden="true" />
            ) : toastType === "info" ? (
              <Info className="w-5 h-5 text-dgem-light-blue" aria-hidden="true" />
            ) : (
              <Info className="w-5 h-5 text-dgem-yellow" aria-hidden="true" />
            )}
            <span className="sr-only">{toastType === "warning" ? "Warning: " : toastType === "success" ? "Success: " : ""}</span>
          </div>
          <span className="text-xs sm:text-sm font-bold leading-snug">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
