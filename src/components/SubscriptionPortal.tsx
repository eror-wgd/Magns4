import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Moon,
  Palette,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sun,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PanelUser } from '../data/mockData';
import { ColorMode, ThemeDefinition } from '../data/themes';
import { CircularGauge, SubscriptionBigChart } from './Charts';

interface SubscriptionPortalProps {
  users: PanelUser[];
  selectedUserId: string;
  onSelectUserId: (id: string) => void;
  theme: ThemeDefinition;
  subMode: ColorMode;
  onToggleSubMode: () => void;
  isFa: boolean;
  onOpenThemePicker: () => void;
  onShowQr: (label: string, value: string) => void;
}

type ExportFormat = 'v2ray' | 'clash' | 'singbox' | 'base64';

export function SubscriptionPortal({
  users,
  selectedUserId,
  onSelectUserId,
  theme,
  subMode,
  onToggleSubMode,
  isFa,
  onOpenThemePicker,
  onShowQr,
}: SubscriptionPortalProps) {
  const user = users.find((u) => u.id === selectedUserId) || users[0];
  const [range, setRange] = useState<'7d' | '24h'>('7d');
  const [format, setFormat] = useState<ExportFormat>('v2ray');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const usedPct = user.limitGb > 0 ? Math.min(100, (user.usedGb / user.limitGb) * 100) : 0;
  const remainingGb = Math.max(0, user.limitGb - user.usedGb);
  const remainPct = user.limitGb > 0 ? Math.max(0, (remainingGb / user.limitGb) * 100) : 0;
  const dailyPct =
    user.dailyLimitGb > 0 ? Math.min(100, (user.dailyUsedGb / user.dailyLimitGb) * 100) : 0;
  const daysPct = user.expiryDays === null ? 100 : Math.min(100, (user.expiryDays / 30) * 100);

  const subLink = useMemo(
    () => `https://edge.mgnos.workers.dev/sub/${user.uuid.slice(-8)}?theme=${theme.id}`,
    [user.uuid, theme.id]
  );

  const chartData = range === '7d' ? user.timeline7d : user.timeline24h;
  const xKey = range === '7d' ? 'day' : 'hour';

  const configChartData = user.configUsage.map((c) => ({
    name: `${c.flag} ${c.region}`,
    used: Number(c.usedGb.toFixed(2)),
    latency: c.latencyMs,
  }));

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const colors = [theme.chart1, theme.chart2, theme.chart3, theme.chart4];

  const exportPreview = useMemo(() => {
    if (format === 'clash') {
      return `mixed-port: 7890\nallow-lan: false\nmode: rule\n# Synced theme: ${theme.id}\nproxies:\n${user.configUsage
        .map(
          (c) =>
            `  - name: "${c.flag} ${c.config}"\n    type: ${c.protocol.toLowerCase()}\n    server: edge.mgnos.workers.dev\n    port: 443`
        )
        .join('\n')}`;
    }
    if (format === 'singbox') {
      return JSON.stringify(
        {
          theme: theme.id,
          version: '4.0.0',
          outbounds: user.configUsage.map((c) => ({
            tag: `${c.flag} ${c.region}`,
            type: c.protocol.toLowerCase(),
            server: 'edge.mgnos.workers.dev',
            server_port: 443,
            uuid: user.uuid,
          })),
        },
        null,
        2
      );
    }
    if (format === 'base64') {
      return btoa(user.configUsage.map((c) => c.uri).join('\n')).slice(0, 260) + '...';
    }
    return user.configUsage.map((c) => c.uri).join('\n');
  }, [format, user, theme.id]);

  return (
    <div className="space-y-6">
      {/* Subscription Sync Header Banner */}
      <div className="panel-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <ShieldCheck className="h-4 w-4" style={{ color: 'var(--primary)' }} />
              <span>{isFa ? 'پورتال اشتراک کاربر (ساب) · نسخه ۴.۰.۰' : 'User Subscription Portal · v4.0.0'}</span>
              <span aria-hidden="true">·</span>
              <span>
                {isFa ? 'تم همگام:' : 'Synced theme:'}{' '}
                <strong style={{ color: 'var(--text)' }}>{isFa ? theme.nameFa : theme.nameEn}</strong>
              </span>
            </div>
            <h2 className="mt-1.5 text-2xl font-bold" style={{ color: 'var(--text)' }}>
              {user.name}
            </h2>
            <p className="mt-1 font-mono text-xs tabular-nums" dir="ltr" style={{ color: 'var(--text-muted)' }}>
              {subLink}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={user.id}
              onChange={(e) => onSelectUserId(e.target.value)}
              className="panel-btn-secondary rounded-xl px-3 py-2 text-xs font-medium outline-none cursor-pointer"
              aria-label={isFa ? 'انتخاب کاربر' : 'Select user'}
            >
              {users.map((u) => (
                <option key={u.id} value={u.id} style={{ background: '#0f172a', color: '#f8fafc' }}>
                  {u.name} ({u.usedGb.toFixed(1)}/{u.limitGb} GB)
                </option>
              ))}
            </select>

            <button
              onClick={onOpenThemePicker}
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap cursor-pointer"
            >
              <Palette className="h-3.5 w-3.5" style={{ color: 'var(--primary)' }} />
              {isFa ? 'تغییر تم (همگام)' : 'Sync Theme'}
            </button>

            <button
              onClick={onToggleSubMode}
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap cursor-pointer"
              title={isFa ? 'حالت تاریک/روشن مستقل ساب' : 'Independent Sub light/dark mode'}
            >
              {subMode === 'dark' ? (
                <Sun className="h-3.5 w-3.5" style={{ color: 'var(--primary)' }} />
              ) : (
                <Moon className="h-3.5 w-3.5" style={{ color: 'var(--primary)' }} />
              )}
              <span>
                {subMode === 'dark'
                  ? isFa
                    ? 'ساب: تاریک (مستقل)'
                    : 'Sub: Dark (indep.)'
                  : isFa
                    ? 'ساب: روشن (مستقل)'
                    : 'Sub: Light (indep.)'}
              </span>
            </button>

            <button
              onClick={() => handleCopy('sub', subLink)}
              className="panel-btn-primary flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              {copiedId === 'sub' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedId === 'sub' ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی لینک ساب' : 'Copy Sub URL'}
            </button>

            <button
              onClick={() => onShowQr(isFa ? `کد QR اشتراک ${user.name}` : `${user.name} Subscription QR`, subLink)}
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium cursor-pointer"
            >
              <QrCode className="h-3.5 w-3.5" />
              QR
            </button>
          </div>
        </div>
      </div>

      {/* 4 Radial Gauge Cards for Consumption, Remaining, Daily Quota & Expiry */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="panel-card flex items-center justify-between gap-4 rounded-2xl p-5">
          <div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'حجم مصرف‌شده' : 'Data Consumed'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--text)' }}>
              {user.usedGb.toFixed(1)} <span className="text-sm font-normal" style={{ color: 'var(--text-muted)' }}>GB</span>
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? `از کل ${user.limitGb.toFixed(0)} گیگابایت` : `of ${user.limitGb.toFixed(0)} GB total`}
            </p>
          </div>
          <CircularGauge
            percent={usedPct}
            size={68}
            strokeWidth={6}
            color={usedPct >= 90 ? '#fb7185' : theme.chart1}
            trackColor={theme.border}
            textColor={theme.text}
          />
        </div>

        <div className="panel-card flex items-center justify-between gap-4 rounded-2xl p-5">
          <div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'حجم باقی‌مانده' : 'Remaining Data'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--text)' }}>
              {remainingGb.toFixed(1)} <span className="text-sm font-normal" style={{ color: 'var(--text-muted)' }}>GB</span>
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'در دسترس روی تمام نودها' : 'Available on all nodes'}
            </p>
          </div>
          <CircularGauge
            percent={remainPct}
            size={68}
            strokeWidth={6}
            color={theme.chart3}
            trackColor={theme.border}
            textColor={theme.text}
          />
        </div>

        <div className="panel-card flex items-center justify-between gap-4 rounded-2xl p-5">
          <div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'سهمیه روزانه' : 'Daily Quota'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--text)' }}>
              {user.dailyUsedGb.toFixed(1)} <span className="text-sm font-normal" style={{ color: 'var(--text-muted)' }}>/ {user.dailyLimitGb} GB</span>
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'ریست خودکار ساعت ۰۰:۰۰' : 'Resets daily at 00:00'}
            </p>
          </div>
          <CircularGauge
            percent={dailyPct}
            size={68}
            strokeWidth={6}
            color={theme.chart2}
            trackColor={theme.border}
            textColor={theme.text}
          />
        </div>

        <div className="panel-card flex items-center justify-between gap-4 rounded-2xl p-5">
          <div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'زمان باقی‌مانده' : 'Remaining Time'}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--text)' }}>
              {user.expiryDays === null ? '∞' : `${user.expiryDays} ${isFa ? 'روز' : 'days'}`}
            </p>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              {user.expiryDays === null
                ? isFa
                  ? 'اشتراک نامحدود'
                  : 'Unlimited expiry'
                : isFa
                  ? 'تمدید از طریق ربات'
                  : 'Renewable via bot'}
            </p>
          </div>
          <CircularGauge
            percent={daysPct}
            size={68}
            strokeWidth={6}
            color={theme.chart4}
            trackColor={theme.border}
            textColor={theme.text}
            label={user.expiryDays === null ? '∞' : `${user.expiryDays}d`}
          />
        </div>
      </div>

      {/* LARGE Advanced Config Consumption Chart */}
      <div className="panel-card rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>
              {isFa ? 'نمودار جامع مصرف از کانفیگ‌ها' : 'Comprehensive Config Consumption Chart'}
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa
                ? 'تفکیک لحظه‌ای مصرف کاربر بین پروتکل‌های VLESS WebSocket، ECH، Trojan TLS و Fragment'
                : 'Breakdown across VLESS WS, ECH, Trojan TLS, and Fragment configurations'}
            </p>
          </div>
          <div className="panel-inset inline-flex items-center gap-1 rounded-xl p-1 self-start">
            <button
              onClick={() => setRange('24h')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                range === '24h' ? 'panel-btn-primary' : ''
              }`}
              style={range === '24h' ? undefined : { color: 'var(--text-muted)' }}
            >
              {isFa ? '۲۴ ساعت اخیر' : '24 Hours'}
            </button>
            <button
              onClick={() => setRange('7d')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                range === '7d' ? 'panel-btn-primary' : ''
              }`}
              style={range === '7d' ? undefined : { color: 'var(--text-muted)' }}
            >
              {isFa ? '۷ روز اخیر' : '7 Days'}
            </button>
          </div>
        </div>

        <SubscriptionBigChart data={chartData} xKey={xKey} theme={theme} isFa={isFa} />
      </div>

      {/* Config Breakdown Bar Chart + Config List */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="panel-card rounded-2xl p-5 xl:col-span-5">
          <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
            {isFa ? 'سهم مصرف هر لوکیشن' : 'Consumption by Location'}
          </h3>
          <p className="mt-0.5 mb-4 text-xs" style={{ color: 'var(--text-muted)' }}>
            {isFa ? 'مقایسه ترافیک مصرفی بین نودهای متصل' : 'Traffic split across active edge relays'}
          </p>
          <div className="h-[240px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={configChartData} layout="vertical" margin={{ top: 4, right: 20, left: 10, bottom: 4 }}>
                <CartesianGrid stroke={theme.border} strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" stroke={theme.textMuted} tick={{ fontSize: 11, fill: theme.textMuted }} axisLine={false} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={95}
                  stroke={theme.textMuted}
                  tick={{ fontSize: 11, fill: theme.text }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(148,163,184,0.08)' }}
                  contentStyle={{
                    background: theme.isLight ? '#fff' : '#0e1626',
                    border: `1px solid ${theme.border}`,
                    borderRadius: 12,
                    fontSize: 12,
                    color: theme.text,
                  }}
                />
                <Bar dataKey="used" name="GB" radius={[0, 6, 6, 0]}>
                  {configChartData.map((_, idx) => (
                    <Cell key={idx} fill={colors[idx % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card rounded-2xl p-5 xl:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                {isFa ? 'کانفیگ‌های فعال اشتراک' : 'Active Configs'}
              </h3>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                {isFa ? 'کپی سریع یا دریافت QR برای هر کانفیگ' : 'One-click copy or QR per endpoint'}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {user.configUsage.length} {isFa ? 'نود' : 'nodes'}
            </span>
          </div>

          <div className="space-y-2.5">
            {user.configUsage.map((cfg) => (
              <div
                key={cfg.config}
                className="panel-inset flex flex-col gap-3 rounded-xl p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span>{cfg.flag}</span>
                    <span className="truncate text-sm font-semibold" style={{ color: 'var(--text)' }}>
                      {cfg.config}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    <span>{cfg.protocol}</span>
                    <span>·</span>
                    <span>{cfg.latencyMs}ms</span>
                    <span>·</span>
                    <span>{cfg.usedGb.toFixed(1)} GB</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleCopy(cfg.config, cfg.uri)}
                    className="panel-btn-secondary flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer"
                  >
                    {copiedId === cfg.config ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedId === cfg.config ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی' : 'Copy'}
                  </button>
                  <button
                    onClick={() => onShowQr(cfg.config, cfg.uri)}
                    className="panel-btn-secondary flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    QR
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Client Export Tabs */}
      <div className="panel-card rounded-2xl p-5 sm:p-6">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4" style={{ color: 'var(--primary)' }} />
            <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
              {isFa ? 'خروجی هوشمند برای کلاینت‌ها' : 'Smart Client Export'}
            </h3>
          </div>
          <div className="panel-inset inline-flex flex-wrap items-center gap-1 rounded-xl p-1">
            {(
              [
                ['v2ray', 'V2Ray / Xray'],
                ['clash', 'Clash Meta'],
                ['singbox', 'Sing-box'],
                ['base64', 'Base64 URI'],
              ] as [ExportFormat, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFormat(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  format === key ? 'panel-btn-primary' : ''
                }`}
                style={format === key ? undefined : { color: 'var(--text-muted)' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <pre
          dir="ltr"
          className="panel-inset overflow-x-auto rounded-xl p-4 font-mono text-xs leading-relaxed"
          style={{ color: 'var(--text)' }}
        >
          {exportPreview}
        </pre>

        <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
          <button
            onClick={() => handleCopy('export', exportPreview)}
            className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium cursor-pointer"
          >
            {copiedId === 'export' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedId === 'export' ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی خروجی' : 'Copy Output'}
          </button>
          <button
            onClick={() => {
              const ext = format === 'clash' ? 'yml' : format === 'singbox' ? 'json' : 'txt';
              const blob = new Blob([exportPreview], { type: 'text/plain;charset=utf-8' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = `mgnos-v4-${user.uuid.slice(-6)}.${ext}`;
              a.click();
              URL.revokeObjectURL(a.href);
            }}
            className="panel-btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {isFa ? 'دانلود فایل' : 'Download File'}
          </button>
        </div>
      </div>
    </div>
  );
}
