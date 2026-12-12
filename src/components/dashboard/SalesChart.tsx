import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SalesPoint } from "../../lib/dashboardApi";

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

/** Figma tooltip: black pill, white ₦ value, grey month below. */
function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-[8px] bg-[#101828] px-3 py-2 text-center shadow-lg">
      <p className="text-[13px] leading-[16px] font-semibold text-white">
        ₦{payload[0].value.toLocaleString("en-NG")}
      </p>
      <p className="text-[10px] leading-[13px] text-step">{label} 2026</p>
    </div>
  );
}

interface ChartActiveDotProps {
  cx?: number;
  cy?: number;
}

/**
 * Hover dot with guide lines (Figma filled frame): solid line from the dot
 * down toward the month label, dashed line across to the value axis.
 * Plot bottom is fixed by the 290px chart height minus the 30px XAxis.
 */
function ChartActiveDot({ cx, cy }: ChartActiveDotProps) {
  if (cx == null || cy == null) return null;
  return (
    <g>
      <line x1={cx} y1={cy} x2={cx} y2={260} stroke="#054182" strokeWidth={1.5} />
      <line
        x1={44}
        y1={cy}
        x2={cx}
        y2={cy}
        stroke="#065a6e"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <circle cx={cx} cy={cy} r={5} fill="#ffffff" stroke="#054182" strokeWidth={2.5} />
    </g>
  );
}

export function SalesChart({ data }: { data: SalesPoint[] }) {
  return (
    <div className="[&_.recharts-surface]:outline-none [&_.recharts-surface:focus]:outline-none [&_.recharts-surface:focus-visible]:outline-none [&_.recharts-wrapper]:outline-none [&_.recharts-wrapper:focus]:outline-none">
      <ResponsiveContainer width="100%" height={290}>
      <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#054182" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#054182" stopOpacity={0.08} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#edf1f5" />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 13, fill: "#667185" }}
          axisLine={false}
          tickLine={false}
          dy={8}
        />
        <YAxis
          domain={[0, 500000]}
          ticks={[0, 100000, 200000, 300000, 400000, 500000]}
          tickFormatter={(value: number) => (value >= 1000 ? `${value / 1000}K` : `${value}`)}
          tick={{ fontSize: 12, fill: "#98a2b3" }}
          axisLine={false}
          tickLine={false}
          width={44}
        />
        <Tooltip content={<ChartTooltip />} cursor={false} />
        <Area
          type="linear"
          dataKey="value"
          stroke="#065a6e"
          strokeWidth={2.5}
          strokeLinejoin="miter"
          fill="url(#salesFill)"
          activeDot={<ChartActiveDot />}
        />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
