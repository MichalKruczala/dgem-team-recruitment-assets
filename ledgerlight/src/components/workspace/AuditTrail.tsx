import { Activity, ArrowRight, Bot, MessagesSquare, User, Users, type LucideIcon } from "lucide-react";
import { cn } from "../../lib/cn";
import { formatDateTime } from "../../lib/format";
import type { HistoryActorType, HistoryEvent, HistoryTone } from "../../types/case";

const ACTOR_ICON: Record<HistoryActorType, LucideIcon> = {
  agent: Bot,
  communicator: MessagesSquare,
  human: User,
  stakeholder: Users,
  system: Activity,
};

const TONE_CLASS: Record<HistoryTone, string> = {
  neutral: "bg-muted text-foreground",
  info: "bg-dgem-blue-50 text-dgem-blue",
  success: "bg-green-50 text-green-700",
  warning: "bg-yellow-50 text-yellow-700",
  error: "bg-red-50 text-red-700",
};

/** Proof of work: every agent step, handoff and human decision, newest first. Compact enough for the narrow
 *  left column of the case card; nothing is dropped, only the spacing and type are tighter. */
export function AuditTrail({ history }: { history: HistoryEvent[] }) {
  const events = [...history].reverse();

  return (
    <section aria-labelledby="audit-title" className="flex flex-col gap-3 border-t border-border pt-6">
      <div className="flex items-baseline justify-between gap-2">
        <h3 id="audit-title" className="text-h4 font-medium">
          Audit &amp; handoff trail
        </h3>
        <span className="text-caption text-muted-foreground">{history.length} events · newest first</span>
      </div>
      <ol className="flex flex-col">
        {events.map((e, i) => {
          const Icon = ACTOR_ICON[e.actorType];
          const last = i === events.length - 1;
          return (
            <li key={e.id} className="relative flex gap-2 pb-3 last:pb-0">
              {!last && <span className="absolute bottom-0 left-3 top-6 w-px bg-border" aria-hidden="true" />}
              <span className={cn("relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full", TONE_CLASS[e.tone])}>
                <Icon size={12} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-caption font-medium leading-snug">{e.title}</div>
                <div className="text-caption text-muted-foreground">
                  {e.actor} ·{" "}
                  <time className="tabular-nums" dateTime={e.at}>
                    {formatDateTime(e.at)}
                  </time>
                </div>
                {e.detail && <p className="mt-0.5 text-caption leading-snug text-pretty">{e.detail}</p>}
                {e.target && (
                  <span className="dgem-tag dgem-tag-grey mt-1">
                    <ArrowRight size={12} aria-hidden="true" />
                    {e.target}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
