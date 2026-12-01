import { ANOMALY_META } from "../../lib/domain";
import { cn } from "../../lib/cn";
import type { AnomalyType } from "../../types/case";

/** Category label, not a status: neutral tag with the category icon. */
export function AnomalyBadge({ type, short = false, className }: { type: AnomalyType; short?: boolean; className?: string }) {
  const meta = ANOMALY_META[type];
  const Icon = meta.icon;
  return (
    <span className={cn("dgem-tag dgem-tag-grey", className)} title={meta.description}>
      <Icon size={12} aria-hidden="true" />
      {short ? meta.short : meta.label}
    </span>
  );
}
