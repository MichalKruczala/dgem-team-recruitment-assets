import { Bell } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { CURRENT_USER } from "../../lib/domain";
import { formatDateTime, initials } from "../../lib/format";
import { useCaseStore } from "../../store/useCaseStore";

const PHOTO_SRC = "/avatar-jordan.svg";

/** Profile photo that falls back to initials if the image can't load (e.g. offline), so the avatar never breaks. */
function Avatar({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className={cn("flex select-none items-center justify-center bg-muted font-medium uppercase leading-none", className)} aria-hidden="true">
      {initials(CURRENT_USER.name)}
    </span>
  ) : (
    <img src={PHOTO_SRC} alt="" className={cn("object-cover", className)} onError={() => setFailed(true)} draggable={false} />
  );
}

/** Header avatar: shows an unread count, plays a short attention cue when a reply arrives, and opens a compact
 *  popover with the user and their notifications. Opening it marks everything read. */
export function UserMenu() {
  const notifications = useCaseStore((s) => s.notifications);
  const pulse = useCaseStore((s) => s.notificationPulse);
  const barsHidden = useCaseStore((s) => s.barsHidden);
  const markRead = useCaseStore((s) => s.markNotificationsRead);
  const openNotification = useCaseStore((s) => s.openNotification);
  const unread = notifications.filter((n) => !n.read).length;

  const [open, setOpen] = useState(false);
  // Which items were unread when the popover opened, so they stay marked for the visit even though the badge clears.
  const [fresh, setFresh] = useState<ReadonlySet<string>>(new Set());
  const [pos, setPos] = useState({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  const toggle = () => {
    if (open) return close(false);
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) setPos({ top: rect.bottom + 10, right: Math.max(8, window.innerWidth - rect.right - 4) });
    setFresh(new Set());
    setOpen(true);
  };

  // Opening the popover reads everything; anything that arrives while it is open is seen straight away.
  useEffect(() => {
    if (!open || unread === 0) return;
    setFresh((prev) => new Set([...prev, ...notifications.filter((n) => !n.read).map((n) => n.id)]));
    markRead();
  }, [open, unread, notifications, markRead]);

  useEffect(() => {
    if (barsHidden) setOpen(false);
  }, [barsHidden]);

  useLayoutEffect(() => {
    if (open) popoverRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!popoverRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onResize = () => setOpen(false);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const attention = pulse > 0;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        title={`${CURRENT_USER.name} · ${CURRENT_USER.role}`}
        aria-label={`${CURRENT_USER.name}, ${CURRENT_USER.role}. Notifications${unread ? `: ${unread} unread` : ""}`}
        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {/* Re-keyed on every arrival so the cue replays; the badge below sits outside it and is never clipped. */}
        <span key={pulse} className={cn("relative flex h-8 w-8 items-center justify-center rounded-full", attention && "avatar-attention")}>
          {attention && <span aria-hidden="true" className="avatar-attention-glow absolute inset-0 rounded-full" />}
          {attention && <span aria-hidden="true" className="avatar-attention-sweep absolute -inset-1 rounded-full" />}
          <Avatar className="h-8 w-8 rounded-full ring-1 ring-border-strong" />
        </span>
        {unread > 0 && (
          <span
            key={unread}
            className="absolute -right-1 -top-1 z-10 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red px-1 text-[10px] font-bold leading-none text-white ring-2 ring-background animate-in zoom-in-50 duration-200 motion-reduce:animate-none"
            aria-hidden="true"
          >
            {unread}
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="Profile and notifications"
            tabIndex={-1}
            style={{ top: pos.top, right: pos.right }}
            className="fixed z-[650] w-[22rem] max-w-[calc(100vw-1rem)] overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-xl outline-none animate-in fade-in slide-in-from-top-2 duration-150 motion-reduce:animate-none"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Avatar className="h-10 w-10 shrink-0 rounded-full ring-1 ring-border-strong" />
              <div className="min-w-0">
                <div className="truncate text-body font-medium">{CURRENT_USER.name}</div>
                <div className="truncate text-caption text-muted-foreground">{CURRENT_USER.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 pb-1 pt-3 text-caption font-medium text-muted-foreground">
              <Bell size={14} aria-hidden="true" />
              Notifications
            </div>
            {notifications.length === 0 ? (
              <p className="px-4 pb-4 pt-1 text-caption text-muted-foreground">
                No notifications yet. When the Communicator Agent gets a reply, it will show up here.
              </p>
            ) : (
              <ul className="dgem-scrollbar flex max-h-80 flex-col overflow-y-auto pb-2">
                {notifications.map((n) => (
                  <li key={n.id} className="flex flex-col gap-1.5 border-t border-border px-4 py-3 first:border-t-0">
                    <div className="flex items-center justify-between gap-2 text-caption text-muted-foreground">
                      <span className="flex items-center gap-1.5 font-medium text-foreground">
                        {fresh.has(n.id) && <span className="h-2 w-2 shrink-0 rounded-full bg-red" aria-label="New" />}
                        {n.caseId}
                      </span>
                      <time dateTime={n.timestamp}>{formatDateTime(n.timestamp)}</time>
                    </div>
                    <div className="text-body font-medium leading-snug">{n.title}</div>
                    <div className="text-caption text-muted-foreground">{n.summary}</div>
                    <button
                      type="button"
                      className="dgem-btn dgem-btn-xs dgem-btn--outlined self-start"
                      onClick={() => {
                        openNotification(n.id);
                        setOpen(false);
                      }}
                    >
                      View case
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
