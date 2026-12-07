import { BookOpen, Check, ChevronDown, CircleAlert, ShieldCheck, Sparkles, X } from "lucide-react";
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import type { ApCase, SourceCheck } from "../../types/case";

const SOURCE_TITLE: Record<SourceCheck["status"], string> = {
  ok: "reachable, data pulled",
  partial: "partly available, some data missing",
  missing: "unavailable (timeout or no data)",
};

/** Both callouts share radius, border and padding; only the colour theme differs. The top padding clears the
 *  floating badge, which sits half above and half below the box's top edge. Tints are alpha mixes of constant
 *  brand hues over the page surface, so they work in light and dark. */
const CALLOUT = "relative flex flex-col justify-center gap-1.5 rounded-lg border p-3 pt-8";

const VIOLET_DEEP = "color-mix(in srgb, var(--dgem-violet) 70%, black)";

interface FloatingBadgeProps {
  /** Circular icon, sits on the left and overlaps the pill. */
  icon: ReactNode;
  circleClassName: string;
  circleStyle?: CSSProperties;
  pillClassName: string;
  pillStyle?: CSSProperties;
  labelId: string;
  label: string;
}

/** "Circle + attached pill": a round icon badge that overlaps a rounded-right label, centred on the top edge of a
 *  callout. The circle is taller than the pill and carries an outer ring in the surface colour so it reads as cut
 *  out of the box. The label is the callout's heading, so assistive tech still gets a named group. */
function FloatingBadge({ icon, circleClassName, circleStyle, pillClassName, pillStyle, labelId, label }: FloatingBadgeProps) {
  return (
    <div className="absolute -top-5 left-3 z-10 flex items-center">
      <span
        aria-hidden="true"
        className={cn("relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 shadow-md ring-2 ring-background", circleClassName)}
        style={circleStyle}
      >
        {icon}
      </span>
      <h4
        id={labelId}
        className={cn("-ml-5 flex h-7 items-center whitespace-nowrap rounded-r-full border py-0 pl-7 pr-4 text-body font-bold shadow-sm", pillClassName)}
        style={pillStyle}
      >
        {label}
      </h4>
    </div>
  );
}

/** Gold "recommended" seal: a scalloped rosette with ribbon tails and a solid thumbs-up, drawn in black on gold. */
function RecommendedIcon() {
  const scallops = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { cx: 16 + Math.cos(a) * 9.2, cy: 14 + Math.sin(a) * 9.2 };
  });
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-black" aria-hidden="true">
      {/* Ribbon tails sit behind the seal. */}
      <path d="M10.5 20.5 8 29.5l4-2.5 2.5 2.5.5-8.5Z" fill="currentColor" />
      <path d="M21.5 20.5 24 29.5l-4-2.5-2.5 2.5-.5-8.5Z" fill="currentColor" />
      <g fill="currentColor">
        {scallops.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={2.7} />
        ))}
        <circle cx={16} cy={14} r={9.6} />
      </g>
      {/* Thumbs-up (Lucide geometry, ISC licence) as a solid gold silhouette so it stays legible at 32px. */}
      <g transform="translate(9.8 7.8) scale(0.5)" fill="var(--dgem-yellow)" stroke="var(--dgem-yellow)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 10v12" fill="none" />
        <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
      </g>
    </svg>
  );
}

/** Root-cause inspection: a magnifying glass with an exclamation mark in the lens, and three small connected
 *  nodes branching off its top-left. White on violet. */
function RootCauseIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Connected nodes: one hub on the lens edge branching to three dots. */}
      <path d="M12.2 11.4 8.6 8" strokeWidth={1.4} />
      <path d="M8.6 8 4.4 9.6" strokeWidth={1.4} />
      <path d="M8.6 8 7.4 3.6" strokeWidth={1.4} />
      <circle cx={8.6} cy={8} r={1.5} fill="currentColor" stroke="none" />
      <circle cx={4} cy={9.8} r={1.5} fill="currentColor" stroke="none" />
      <circle cx={7.2} cy={3.2} r={1.5} fill="currentColor" stroke="none" />
      {/* Lens and handle. */}
      <circle cx={18} cy={17} r={8.2} strokeWidth={2.2} />
      <path d="m24 23 5 5" strokeWidth={3} />
      {/* Exclamation mark. */}
      <path d="M18 12.6v5" strokeWidth={2.2} />
      <circle cx={18} cy={21.2} r={1.25} fill="currentColor" stroke="none" />
    </svg>
  );
}

function Bullet({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2 text-caption text-muted-foreground">
      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
      {children}
    </li>
  );
}

/** What the agent found and what it proposes: the output of timeline steps 3 and 4. Read-only by design. */
export function FindingsPanel({ c }: { c: ApCase }) {
  const rec = c.recommendation;
  const [whyOpen, setWhyOpen] = useState(false);
  const uid = useId();
  const rootId = `${uid}-root`;
  const recId = `${uid}-rec`;
  const whyId = `${uid}-why`;

  return (
    // Only the sparkles icon floats on the top edge; `mt-3` keeps it off the content above when the timeline is stacked,
    // and the grid's top padding lets the callout badges (20px above their boxes) clear the title.
    <section aria-labelledby="findings-title" className="relative mt-3 flex flex-col gap-3 rounded-lg border border-border bg-background p-3">
      {/* Only the icon floats on the border; the title sits inside, to its right. */}
      <span
        aria-hidden="true"
        className="absolute -top-5 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 border-dgem-blue bg-dgem-light-blue text-dgem-dark-blue shadow-md ring-2 ring-background"
      >
        <Sparkles size={22} strokeWidth={2.2} />
      </span>
      <h3 id="findings-title" className="ml-12 text-h3 font-medium">
        Agent findings &amp; recommendations
      </h3>

      {/* Sources | root cause | recommendation. Below xl the callout drops to its own row so nothing is squeezed.
          The extra row gap leaves room for the badges that float above each callout. */}
      <div className="grid gap-x-4 gap-y-7 pt-5 md:grid-cols-[9.5rem_minmax(0,1fr)] xl:grid-cols-[9.5rem_minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-1.5">
          <span
            className="text-caption font-medium"
            title="Whether each source system could be reached and its data pulled. This is system availability, not a field-level anomaly: suspected fields are flagged in red under Case Data and in the invoice view."
          >
            Sources
          </span>
          {/* w-fit sizes the list to its widest pill; every pill then fills it, so all four share one width. */}
          <ul className="flex w-fit flex-col gap-1" aria-label="Source system availability">
            {c.sources.map((s) => (
              <li
                key={s.system}
                title={`${s.system}: ${SOURCE_TITLE[s.status]}. ${s.note}`}
                className={cn(
                  "dgem-status w-full justify-between gap-2",
                  s.status === "ok" ? "dgem-status-active" : s.status === "partial" ? "dgem-status-warning" : "dgem-status-error",
                )}
              >
                {s.system}
                <span className="sr-only"> {SOURCE_TITLE[s.status]}</span>
                {s.status === "ok" ? (
                  <Check size={14} strokeWidth={3} aria-hidden="true" />
                ) : s.status === "partial" ? (
                  <CircleAlert size={14} strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <X size={14} strokeWidth={3} aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
          <span className="text-caption text-muted-foreground">System pull status, not field flags</span>
        </div>

        {/* Not clipped: neither the callouts nor the panel set an overflow rule, so the badges can overhang the top edge. */}
        <div role="group" aria-labelledby={rootId} className={cn(CALLOUT, "border-dgem-violet/50 bg-dgem-violet/10")}>
          <FloatingBadge
            labelId={rootId}
            label="Root cause"
            icon={<RootCauseIcon />}
            circleClassName="bg-dgem-violet text-white"
            circleStyle={{ borderColor: VIOLET_DEEP }}
            pillClassName="border-dgem-violet text-foreground"
            pillStyle={{ backgroundColor: "color-mix(in srgb, var(--dgem-violet) 22%, var(--color-background))" }}
          />
          <p className="text-body leading-snug text-pretty">{c.rootCause.summary}</p>
          <ul className="flex flex-col gap-0.5">
            {c.rootCause.evidence.map((e) => (
              <Bullet key={e}>{e}</Bullet>
            ))}
          </ul>
        </div>

        <div
          role="group"
          aria-labelledby={recId}
          className={cn(CALLOUT, "border-dgem-light-blue/50 bg-dgem-light-blue/10 md:col-span-2 xl:col-span-1")}
        >
          <FloatingBadge
            labelId={recId}
            label="Recommended next step"
            icon={<RecommendedIcon />}
            circleClassName="border-yellow-600 bg-dgem-yellow"
            pillClassName="border-yellow-600 bg-dgem-yellow text-black"
          />
          <p className="text-caption text-muted-foreground">For {rec.targetRole}</p>
          <p className="text-h3 font-medium leading-snug text-pretty">{rec.title}</p>
          <ol className="flex flex-col gap-1">
            {rec.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-2 text-caption">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-background text-caption font-medium">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* The toggle and the policy notice share one row, so expanding the reasoning never moves the notice. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <button
          type="button"
          aria-expanded={whyOpen}
          aria-controls={whyId}
          onClick={() => setWhyOpen((v) => !v)}
          className="inline-flex items-center gap-1 rounded text-caption font-medium text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Why the agent suggests this
          <ChevronDown size={14} aria-hidden="true" className={cn("transition-transform duration-200 motion-reduce:transition-none", whyOpen && "rotate-180")} />
        </button>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-caption text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <BookOpen size={12} aria-hidden="true" />
            Policy {rec.policyRef}
          </span>
          <span className="inline-flex items-center gap-1">
            <ShieldCheck size={12} aria-hidden="true" />
            Advisory only: the agent never posts or edits entries in ERP
          </span>
        </div>
      </div>
      {whyOpen && (
        <ul id={whyId} className="flex flex-col gap-0.5">
          {rec.reasoning.map((r) => (
            <Bullet key={r}>{r}</Bullet>
          ))}
        </ul>
      )}
    </section>
  );
}
