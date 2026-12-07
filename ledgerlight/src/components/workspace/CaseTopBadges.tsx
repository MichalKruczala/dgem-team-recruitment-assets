import { ANOMALY_COLOR, ANOMALY_META, STATUS_META } from "../../lib/domain";
import { cn } from "../../lib/cn";
import type { ApCase, CaseStatus } from "../../types/case";

/** Solid status fills for the top-edge badge. Text colours are fixed per fill so contrast never depends on the theme. */
const STATUS_FILL: Record<CaseStatus, string> = {
  new: "bg-dgem-green text-dgem-dark-blue",
  in_review: "bg-dgem-orange text-dgem-dark-blue",
  handed_off: "bg-dgem-light-blue text-dgem-dark-blue",
  escalated: "bg-red text-white",
  write_off_proposed: "bg-dgem-yellow text-dgem-dark-blue",
  resolved: "bg-green-700 text-white",
  dismissed: "bg-grey-600 text-white",
};

/** All three badges share one box: same height, padding, type and shadow, so they read as a set. */
const BADGE = "inline-flex h-9 items-center whitespace-nowrap rounded-full border px-4 text-body font-bold shadow-md";

/** Case ID, status and type, side by side on the card's top edge. The gap is the width of two capital "A"s in
 *  the badge font (measured 20.2px at 14px Ubuntu bold), which sits on the 20px step of the spacing scale. */
export function CaseTopBadges({ c }: { c: ApCase }) {
  const meta = ANOMALY_META[c.anomalyType];
  const Icon = meta.icon;
  const color = ANOMALY_COLOR[c.anomalyType];

  return (
    <div className="absolute -top-4 left-4 z-10 flex items-center gap-5">
      <span className={cn(BADGE, "border-dgem-light-blue-300 bg-dgem-light-blue-100 text-dgem-dark-blue")}>Case {c.id}</span>
      <span className={cn(BADGE, "border-transparent", STATUS_FILL[c.caseStatus])}>{STATUS_META[c.caseStatus].label}</span>
      {/* The type colour is the same one the statistics chart uses; it tints the badge so the text stays readable in both themes. */}
      <span
        className={cn(BADGE, "gap-2 text-foreground")}
        style={{ backgroundColor: `color-mix(in srgb, ${color} 22%, var(--color-background))`, borderColor: color }}
        title={meta.description}
      >
        <Icon size={20} strokeWidth={2} aria-hidden="true" />
        {meta.label}
      </span>
    </div>
  );
}
