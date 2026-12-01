import { cn } from "../../lib/cn";

interface MarkProps {
  className?: string;
  title?: string;
}

/** Ledgerlight mark: a ledger corner with rising entry lines and a light-blue insight spark.
 *  Body follows --color-foreground so the mark survives dark mode without a second asset. */
export function LedgerlightMark({ className, title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={cn("h-8 w-8 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M6 5h4v18h16v4H6z" fill="var(--color-foreground)" />
      <rect x="13" y="17" width="13" height="3" rx="1.5" fill="var(--color-foreground)" />
      <rect x="13" y="11" width="8" height="3" rx="1.5" fill="var(--color-foreground)" />
      <path d="M24 2.5l1.3 3.2 3.2 1.3-3.2 1.3L24 11.5l-1.3-3.2L19.5 7l3.2-1.3z" fill="var(--dgem-light-blue)" />
    </svg>
  );
}

export function LedgerlightLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LedgerlightMark />
      <span className="text-toolbar-title font-medium tracking-tight text-foreground">Ledgerlight</span>
    </span>
  );
}
