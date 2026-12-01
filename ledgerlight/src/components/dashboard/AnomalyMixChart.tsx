import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Kpis } from "../../store/selectors";

export function AnomalyMixChart({ data }: { data: Kpis["byType"] }) {
  return (
    <figure className="flex h-full min-h-[160px] flex-col">
      <figcaption className="flex items-center justify-between gap-2 text-caption text-muted-foreground">
        <span className="font-medium text-foreground">Anomalies by type</span>
        <span className="flex items-center gap-3">
          <Legend color="var(--chart-1)" label="Open" />
          <Legend color="var(--chart-2)" label="Closed" />
        </span>
      </figcaption>
      <div className="mt-2 min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: -24 }} barCategoryGap={8}>
            <CartesianGrid vertical={false} stroke="var(--color-border)" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              interval={0}
              tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }}
              height={24}
            />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "var(--color-muted-foreground)" }} />
            <Tooltip
              cursor={{ fill: "var(--color-muted)" }}
              contentStyle={{
                background: "var(--color-background)",
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                fontSize: 12,
                color: "var(--color-foreground)",
              }}
            />
            <Bar dataKey="open" name="Open" stackId="a" fill="var(--chart-1)" />
            <Bar dataKey="closed" name="Closed" stackId="a" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
      {label}
    </span>
  );
}
