import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ThemeDefinition } from '../data/themes';

interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  unit?: string;
}

function CustomTooltip({
  active,
  payload,
  label,
  theme,
  unit = '',
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  theme: ThemeDefinition;
  unit?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div
      className="rounded-xl px-3.5 py-2.5 text-xs shadow-xl"
      style={{
        background: theme.isLight ? 'rgba(255,255,255,0.94)' : 'rgba(11,17,32,0.94)',
        border: `1px solid ${theme.border}`,
        backdropFilter: 'blur(12px)',
        color: theme.text,
      }}
    >
      {label && (
        <div className="mb-1.5 font-mono text-[11px]" style={{ color: theme.textMuted }}>
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5" style={{ color: theme.textMuted }}>
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color || theme.chart1 }}
              />
              {entry.name}
            </span>
            <span className="font-mono font-semibold tabular-nums" style={{ color: theme.text }}>
              {entry.value}
              {entry.unit ?? unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PanelThroughputChart({
  data,
  theme,
  isFa,
}: {
  data: { time: string; vless: number; trojan: number; ech: number; connections: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[290px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="grad-c1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart1} stopOpacity={0.42} />
              <stop offset="95%" stopColor={theme.chart1} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="grad-c2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart2} stopOpacity={0.34} />
              <stop offset="95%" stopColor={theme.chart2} stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="time"
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
            hide
          />
          <Tooltip content={<CustomTooltip theme={theme} />} />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 12, paddingTop: 10, color: theme.textMuted }}
          />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="vless"
            name={isFa ? 'VLESS (Mbps)' : 'VLESS (Mbps)'}
            stroke={theme.chart1}
            strokeWidth={2.5}
            fill="url(#grad-c1)"
          />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="trojan"
            name={isFa ? 'Trojan (Mbps)' : 'Trojan (Mbps)'}
            stroke={theme.chart2}
            strokeWidth={2}
            fill="url(#grad-c2)"
          />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="ech"
            name={isFa ? 'ECH رمزنگاری‌شده' : 'ECH Tunnel'}
            stroke={theme.chart3}
            strokeWidth={2}
            dot={false}
            strokeDasharray="4 3"
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="connections"
            name={isFa ? 'اتصالات فعال' : 'Active Conns'}
            stroke={theme.chart4}
            strokeWidth={1.8}
            dot={{ r: 2.5, fill: theme.chart4 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ProtocolDonutChart({
  data,
  theme,
  centerValue,
  centerLabel,
}: {
  data: { name: string; value: number }[];
  theme: ThemeDefinition;
  centerValue: string;
  centerLabel: string;
}) {
  const colors = [theme.chart1, theme.chart2, theme.chart3, theme.chart4];
  return (
    <div className="relative h-[220px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={62}
            outerRadius={88}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip theme={theme} unit=" GB" />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-bold tabular-nums" style={{ color: theme.text }}>
          {centerValue}
        </span>
        <span className="text-[11px]" style={{ color: theme.textMuted }}>
          {centerLabel}
        </span>
      </div>
    </div>
  );
}

export function UserSparklineChart({
  data,
  theme,
  idSuffix,
  height = 58,
  paused = false,
}: {
  data: { t: string; gb: number }[];
  theme: ThemeDefinition;
  idSuffix: string;
  height?: number;
  paused?: boolean;
}) {
  const stroke = paused ? theme.textMuted : theme.chart1;
  return (
    <div style={{ height }} className="w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 6, right: 0, left: 0, bottom: 2 }}>
          <defs>
            <linearGradient id={`spark-${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={stroke} stopOpacity={0.38} />
              <stop offset="100%" stopColor={stroke} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <Tooltip
            content={<CustomTooltip theme={theme} unit=" GB" />}
            cursor={{ stroke: theme.border, strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="gb"
            name="مصرف"
            stroke={stroke}
            strokeWidth={2.2}
            fill={`url(#spark-${idSuffix})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CircularGauge({
  percent,
  size = 54,
  strokeWidth = 5,
  color,
  trackColor,
  textColor,
  label,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  trackColor: string;
  textColor: string;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)',
            filter: `drop-shadow(0 0 6px ${color}66)`,
          }}
        />
      </svg>
      <span
        className="absolute font-mono text-[11px] font-bold tabular-nums"
        style={{ color: textColor }}
      >
        {label ?? `${Math.round(clamped)}%`}
      </span>
    </div>
  );
}

export function SubscriptionBigChart({
  data,
  xKey,
  theme,
  isFa,
}: {
  data: Record<string, string | number>[];
  xKey: string;
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[340px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 14, right: 12, left: -12, bottom: 0 }}>
          <defs>
            <linearGradient id="sub-g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart1} stopOpacity={0.44} />
              <stop offset="95%" stopColor={theme.chart1} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="sub-g2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart2} stopOpacity={0.38} />
              <stop offset="95%" stopColor={theme.chart2} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="sub-g3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart3} stopOpacity={0.34} />
              <stop offset="95%" stopColor={theme.chart3} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="sub-g4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart4} stopOpacity={0.28} />
              <stop offset="95%" stopColor={theme.chart4} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey={xKey}
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip theme={theme} unit=" GB" />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
          <Area
            type="monotone"
            dataKey="vlessWs"
            name={isFa ? 'VLESS WebSocket' : 'VLESS WS'}
            stackId="1"
            stroke={theme.chart1}
            strokeWidth={2.2}
            fill="url(#sub-g1)"
          />
          <Area
            type="monotone"
            dataKey="vlessEch"
            name={isFa ? 'VLESS ECH' : 'VLESS ECH'}
            stackId="1"
            stroke={theme.chart3}
            strokeWidth={2}
            fill="url(#sub-g3)"
          />
          <Area
            type="monotone"
            dataKey="trojanTls"
            name={isFa ? 'Trojan TLS' : 'Trojan TLS'}
            stackId="1"
            stroke={theme.chart2}
            strokeWidth={2}
            fill="url(#sub-g2)"
          />
          <Area
            type="monotone"
            dataKey="fragment"
            name={isFa ? 'Fragment ضدفیلتر' : 'Fragment'}
            stackId="1"
            stroke={theme.chart4}
            strokeWidth={1.8}
            fill="url(#sub-g4)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function UsersComparisonBarChart({
  users,
  theme,
  isFa,
}: {
  users: { name: string; usedGb: number; limitGb: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  const data = users.map((u) => ({
    name: u.name.split(' ')[0],
    used: Number(u.usedGb.toFixed(1)),
    remaining: Math.max(0, Number((u.limitGb - u.usedGb).toFixed(1))),
  }));
  return (
    <div className="h-[220px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="name"
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip theme={theme} unit=" GB" />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 6 }} />
          <Bar
            dataKey="used"
            stackId="a"
            name={isFa ? 'مصرف‌شده (GB)' : 'Used (GB)'}
            fill={theme.chart1}
            radius={[0, 0, 4, 4]}
          />
          <Bar
            dataKey="remaining"
            stackId="a"
            name={isFa ? 'باقی‌مانده (GB)' : 'Remaining (GB)'}
            fill={theme.border}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RelayLatencyMultiLine({
  data,
  theme,
}: {
  data: { t: string; DE: number; NL: number; FI: number; US: number }[];
  theme: ThemeDefinition;
}) {
  return (
    <div className="h-[260px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="t"
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            stroke={theme.textMuted}
            tick={{ fontSize: 11, fill: theme.textMuted }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip theme={theme} unit=" ms" />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Line type="monotone" dataKey="DE" name="Frankfurt" stroke={theme.chart1} strokeWidth={2.4} dot={false} />
          <Line type="monotone" dataKey="NL" name="Amsterdam" stroke={theme.chart3} strokeWidth={2.2} dot={false} />
          <Line type="monotone" dataKey="FI" name="Helsinki" stroke={theme.chart2} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="US" name="Ashburn" stroke={theme.chart4} strokeWidth={2} strokeDasharray="4 3" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function LogsStackedChart({
  data,
  theme,
  isFa,
}: {
  data: { bucket: string; ok: number; info: number; warn: number; error: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[230px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="bucket" stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <YAxis stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip theme={theme} />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Bar dataKey="ok" stackId="log" name={isFa ? 'موفق' : 'OK'} fill={theme.chart3} />
          <Bar dataKey="info" stackId="log" name={isFa ? 'اطلاع' : 'Info'} fill={theme.chart1} />
          <Bar dataKey="warn" stackId="log" name={isFa ? 'هشدار' : 'Warn'} fill={theme.chart4} />
          <Bar dataKey="error" stackId="log" name={isFa ? 'خطا' : 'Error'} fill="#fb7185" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SystemPerformanceRadar({
  data,
  theme,
  isFa,
}: {
  data: { metric: string; score: number; avg: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[260px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke={theme.border} />
          <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: theme.textMuted }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip content={<CustomTooltip theme={theme} unit="%" />} />
          <Radar
            name={isFa ? 'Mgnos v4.0.0' : 'Mgnos v4.0.0'}
            dataKey="score"
            stroke={theme.chart1}
            fill={theme.chart1}
            fillOpacity={0.32}
            strokeWidth={2}
          />
          <Radar
            name={isFa ? 'نسخه ۳.۰.۴' : 'v3.0.4 Baseline'}
            dataKey="avg"
            stroke={theme.chart2}
            fill={theme.chart2}
            fillOpacity={0.14}
            strokeWidth={1.6}
            strokeDasharray="3 3"
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ForecastLineChart({
  data,
  theme,
  isFa,
}: {
  data: { day: string; actual: number | null; forecast: number; limit: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[250px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <YAxis stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip theme={theme} unit=" GB" />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Line type="monotone" dataKey="actual" name={isFa ? 'مصرف واقعی' : 'Actual'} stroke={theme.chart1} strokeWidth={2.6} dot={{ r: 3.5 }} connectNulls={false} />
          <Line type="monotone" dataKey="forecast" name={isFa ? 'پیش‌بینی پایان ماه' : 'Forecast'} stroke={theme.chart2} strokeWidth={2.2} strokeDasharray="5 4" dot={{ r: 3 }} />
          <Line type="monotone" dataKey="limit" name={isFa ? 'سقف پنل' : 'Panel Limit'} stroke="#fb7185" strokeWidth={1.6} strokeDasharray="3 3" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BotActivityChart({
  data,
  theme,
  isFa,
}: {
  data: { day: string; commands: number; inlineClicks: number; alerts: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[220px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
          <defs>
            <linearGradient id="bot-g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart1} stopOpacity={0.36} />
              <stop offset="95%" stopColor={theme.chart1} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="bot-g2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme.chart2} stopOpacity={0.3} />
              <stop offset="95%" stopColor={theme.chart2} stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="day" stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <YAxis stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip theme={theme} />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 6 }} />
          <Area type="monotone" dataKey="inlineClicks" name={isFa ? 'کلیک دکمه رنگی' : 'Inline Clicks'} stroke={theme.chart1} strokeWidth={2.2} fill="url(#bot-g1)" />
          <Area type="monotone" dataKey="commands" name={isFa ? 'دستورات ربات' : 'Commands'} stroke={theme.chart2} strokeWidth={2} fill="url(#bot-g2)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function WorkerMetricsChart({
  data,
  theme,
  isFa,
}: {
  data: { time: string; cpuMs: number; subreq: number; d1Ms: number; memMb: number }[];
  theme: ThemeDefinition;
  isFa: boolean;
}) {
  return (
    <div className="h-[240px] w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 10, left: -14, bottom: 0 }}>
          <CartesianGrid stroke={theme.border} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="time" stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <YAxis stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip theme={theme} />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Line type="monotone" dataKey="cpuMs" name={isFa ? 'CPU (ms)' : 'CPU (ms)'} stroke={theme.chart1} strokeWidth={2.3} dot={{ r: 2.5 }} />
          <Line type="monotone" dataKey="d1Ms" name={isFa ? 'تأخیر D1 (ms)' : 'D1 Latency (ms)'} stroke={theme.chart3} strokeWidth={2.2} dot={{ r: 2.5 }} />
          <Line type="monotone" dataKey="subreq" name={isFa ? 'زیر-درخواست‌ها' : 'Subrequests'} stroke={theme.chart2} strokeWidth={2} strokeDasharray="4 3" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
