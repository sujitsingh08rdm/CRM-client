import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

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

const DashboardBalanceChart = ({ trend }: any) => {
  return (
    <ResponsiveContainer width="100%" height={120}>
      <AreaChart
        data={trend}
        margin={{ top: 14, right: 0, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="balance" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Tooltip content={<ChartTooltip prefix="$" />} />
        <Area
          type="monotone"
          dataKey="won"
          stroke="#0284c7"
          strokeWidth={2.5}
          fill="url(#balance)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default DashboardBalanceChart;
