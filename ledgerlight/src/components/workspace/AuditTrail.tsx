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

/** Proof of work: every agent step, handoff and human decision, newest first. */
export function AuditTrail({ history }: { history: HistoryEvent[] }) {
  const events = [...history].reverse();

  return (
    <section aria-labelledby="audit-title" className="dgem-card h-full">
      <div className="dgem-card-body flex h-full flex-col gap-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 id="audit-title" className="text-h3 font-medium">
            Audit &amp; handoff trail
          </h3>
          <span className="text-caption text-muted-foreground">{history.length} events · newest first</span>
        </div>
        <ol className="dgem-scrollbar flex max-h-[520px] flex-col overflow-y-auto pr-2">
          {events.map((e, i) => {
            const Icon = ACTOR_ICON[e.actorType];
            const last = i === events.length - 1;
            return (
              <li key={e.id} className="relative flex gap-3 pb-4 last:pb-0">
                {!last && <span className="absolute bottom-0 left-4 top-8 w-px bg-border" aria-hidden="true" />}
                <span className={cn("relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full", TONE_CLASS[e.tone])}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <span className="text-body font-medium">{e.title}</span>
                    <time className="text-caption tabular-nums text-muted-foreground" dateTime={e.at}>
                      {formatDateTime(e.at)}
                    </time>
                  </div>
                  <div className="text-caption text-muted-foreground">{e.actor}</div>
                  {e.detail && <p className="mt-1 text-body text-pretty">{e.detail}</p>}
                  {e.target && (
                    <span className="dgem-tag dgem-tag-grey mt-2">
                      <ArrowRight size={12} aria-hidden="true" />
                      {e.target}
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
