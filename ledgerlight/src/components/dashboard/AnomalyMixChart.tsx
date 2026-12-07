import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ANOMALY_COLOR, ANOMALY_ORDER } from "../../lib/domain";
import type { Kpis } from "../../store/selectors";

const AXIS_TICK = { fontSize: 12, fill: "var(--color-muted-foreground)" };
const OPEN_SWATCH = `linear-gradient(90deg, ${ANOMALY_ORDER.map((t) => ANOMALY_COLOR[t]).join(", ")})`;

export function AnomalyMixChart({ data }: { data: Kpis["byType"] }) {
  return (
    <figure className="flex h-full min-h-[160px] flex-col">
      <figcaption className="flex items-center justify-between gap-2 text-caption text-muted-foreground">
        <span className="font-medium text-foreground">Anomalies by type</span>
        <span className="flex items-center gap-3">
          <Legend label="Open (colour by type)" swatch={OPEN_SWATCH} />
          <Legend label="Closed" swatch="var(--color-foreground)" />
        </span>
      </figcaption>
      <div className="mt-2 min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: -24 }} barCategoryGap={8}>
            <CartesianGrid vertical={false} stroke="var(--color-border)" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} interval={0} tick={AXIS_TICK} height={24} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={AXIS_TICK} />
            <Tooltip
              cursor={{ fill: "var(--color-muted)" }}
              contentStyle={{
                background: "var(--color-background)",
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                fontSize: 12,
                color: "var(--color-foreground)",
              }}
              // Recharts colours each row with its series fill, falling back to black for "Open" (its bars are coloured
              // per Cell, so the series has no fill). Pin rows and the title to the theme foreground instead.
              itemStyle={{ color: "var(--color-foreground)" }}
              labelStyle={{ color: "var(--color-foreground)", fontWeight: 500 }}
            />
            <Bar dataKey="open" name="Open" stackId="a">
              {data.map((d) => (
                <Cell key={d.type} fill={ANOMALY_COLOR[d.type]} />
              ))}
            </Bar>
            {/* Closed is one neutral tone for every type, so it never blends into an Open colour. */}
            <Bar dataKey="closed" name="Closed" stackId="a" fill="var(--color-foreground)" stroke="var(--color-background)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

/** Open bars take their type colour, Closed is a single neutral; the swatches mirror that. */
function Legend({ label, swatch }: { label: string; swatch: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="h-2 w-4 rounded-full" style={{ background: swatch }} aria-hidden="true" />
      {label}
    </span>
  );
}
