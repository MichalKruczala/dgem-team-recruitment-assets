import { ChevronRight, ShieldCheck } from "lucide-react";
import { useCaseStore } from "../../store/useCaseStore";
import { LedgerlightMark } from "../brand/LedgerlightLogo";

export function AppFooter() {
  const activeView = useCaseStore((s) => s.activeView);

  return (
    <footer className="relative flex h-16 shrink-0 items-center gap-4 border-t border-border bg-background px-4">
      <nav aria-label="Breadcrumb" className="min-w-0">
        <ol className="dgem-breadcrumb">
          <li className="dgem-breadcrumb-item">
            <a className="dgem-breadcrumb-root" href="/">
              <LedgerlightMark className="dgem-breadcrumb-mark h-4 w-4" />
              <span className="dgem-breadcrumb-link">Ledgerlight</span>
            </a>
            <span className="dgem-breadcrumb-sep">
              <ChevronRight size={12} />
            </span>
          </li>
          <li className="dgem-breadcrumb-item">
            <span className="dgem-breadcrumb-current" aria-current="page">
              {activeView === "overview" ? "Statistics overview" : "Review queue"}
            </span>
          </li>
        </ol>
      </nav>
      <p className="ml-auto hidden items-center gap-2 text-caption text-muted-foreground md:flex">
        <ShieldCheck size={14} aria-hidden="true" />
        Advisory agent with read-only access. It never posts or changes entries in ERP or workflow tools.
      </p>
      <span className="ml-auto text-caption text-muted-foreground md:ml-0">Experience preview · mocked data</span>
    </footer>
  );
}
