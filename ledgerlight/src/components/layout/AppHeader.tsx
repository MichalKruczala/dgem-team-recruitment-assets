import { FlaskConical, Moon, Sun } from "lucide-react";
import { CURRENT_USER } from "../../lib/domain";
import { initials } from "../../lib/format";
import { useTheme } from "../../lib/theme";
import { LedgerlightLogo } from "../brand/LedgerlightLogo";

function Separator() {
  return <div className="hidden h-6 w-px bg-border md:block" aria-hidden="true" />;
}

export function AppHeader() {
  const { theme, toggle } = useTheme();

  return (
    <header className="app-header shrink-0">
      <div className="flex min-w-0 items-center gap-4">
        <a href="/" aria-label="Ledgerlight home" className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <LedgerlightLogo />
        </a>
        <Separator />
        <span className="hidden truncate text-body font-medium md:block">AP Anomaly &amp; Resolution Agent</span>
        <Separator />
        <nav aria-label="Primary" className="hidden lg:block">
          <a href="/" className="dgem-nav-link text-sm" aria-current="page">
            Review queue
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <span
          className="dgem-tag dgem-tag-grey"
          title="Experience preview: mocked ERP, workflow, ICC and IBI data. No backend, no login, no postings."
        >
          <FlaskConical size={12} aria-hidden="true" />
          Demo · mocked data
        </span>
        <button
          type="button"
          onClick={toggle}
          className="dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost"
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          title={theme === "dark" ? "Light theme" : "Dark theme"}
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <span
          className="flex h-6 w-6 select-none items-center justify-center rounded-full border border-foreground pt-px text-[9px] uppercase leading-none"
          title={`${CURRENT_USER.name} · ${CURRENT_USER.role}`}
          aria-label={`Signed in as ${CURRENT_USER.name}, ${CURRENT_USER.role}`}
        >
          {initials(CURRENT_USER.name)}
        </span>
      </div>
    </header>
  );
}
