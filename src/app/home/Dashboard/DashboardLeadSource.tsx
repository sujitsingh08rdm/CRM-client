import { PieChartIcon } from "lucide-react";
import DashboardSectionHeading from "./DashboardSectionHeading";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const SOURCE_COLORS = [
  "#0ea5e9",
  "#38bdf8",
  "#0369a1",
  "#7dd3fc",
  "#0284c7",
  "#bae6fd",
];

function ChartTooltip({ active, payload, label, prefix = "", unit = "" }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line bg-surface px-3 py-2 shadow-[var(--shadow-pop)]">
      <p className="text-xs font-medium text-ink-soft">{label}</p>
      <p className="text-sm font-semibold text-ink">
        {prefix}
        {Number(payload[0].value).toLocaleString()}
        {unit}
      </p>
    </div>
  );
}

const DashboardLeadSource = ({ leads }: any) => {
  if (!leads) {
    return;
  }
  // Group leads by their source field.
  const grouped = leads.reduce((acc: any, l: any) => {
    const key = l.source || "Other";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const dataset = Object.entries(grouped).map(([name, value]) => ({
    name,
    value,
  }));
  return (
    <div className="nb-card-flat p-4">
      <DashboardSectionHeading
        icon={PieChartIcon}
        title="Lead By Source"
        subtitle="Where leads come from"
      />
      {dataset.length === 0 ? (
        <p className="py-10 text-center text-sm text-nb-ink">No Leads Yet.</p>
      ) : (
        <div className="mt-2 flex items-center gap-4">
          <div className="relative h-36 w-36 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataset}
                  dataKey="value"
                  innerRadius={44}
                  outerRadius={66}
                  paddingAngle={2}
                  stroke="none"
                >
                  {dataset.map((_, i) => (
                    <Cell
                      key={i}
                      fill={SOURCE_COLORS[i % SOURCE_COLORS.length]}
                    />
                  ))}
                </Pie>{" "}
                <Tooltip content={<ChartTooltip unit=" leads" />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-xl font-bold text-nb-ink">
                {leads.length}
              </span>
              <span className="text-[11px] text-ink-soft">leads</span>
            </div>
          </div>{" "}
          <ul className="flex-1 space-y-1.5">
            {dataset.map((d: any, i: any) => (
              <li
                key={d.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2 text-nb-ink">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background: SOURCE_COLORS[i % SOURCE_COLORS.length],
                    }}
                  />
                  {d.name}
                </span>
                <span className="font-medium text-ink">{d.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DashboardLeadSource;
