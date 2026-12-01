import { STATUS_META } from "../../lib/domain";
import { cn } from "../../lib/cn";
import type { CaseStatus } from "../../types/case";

export function StatusPill({ status, className }: { status: CaseStatus; className?: string }) {
  const meta = STATUS_META[status];
  return <span className={cn("dgem-status", meta.className, className)}>{meta.label}</span>;
}
