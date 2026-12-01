import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

/** Collapses a header/footer bar to zero height so the scrolling area reclaims the space. */
export function CollapsibleBar({ hidden, children }: { hidden: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "grid shrink-0 transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
        hidden ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
      )}
      inert={hidden}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
