import React from 'react';
import { X } from 'lucide-react';
import { PanelUser } from '../data/mockData';
import { ThemeDefinition } from '../data/themes';
import { CircularGauge, UserSparklineChart } from './Charts';

interface UserCardProps {
  user: PanelUser;
  theme: ThemeDefinition;
  isFa: boolean;
  onOpenSub: (user: PanelUser) => void;
  onShowQr: (user: PanelUser) => void;
  onEdit: (user: PanelUser) => void;
  onTogglePause: (user: PanelUser) => void;
  onReset: (user: PanelUser) => void;
  onDelete: (user: PanelUser) => void;
}

export function UserCard({
  user,
  theme,
  isFa,
  onOpenSub,
  onShowQr,
  onEdit,
  onTogglePause,
  onReset,
  onDelete,
}: UserCardProps) {
  const pct = user.limitGb > 0 ? Math.min(100, Math.round((user.usedGb / user.limitGb) * 100)) : 0;
  const shortUuid = `...${user.uuid.slice(-8)}`;

  const statusMeta = {
    active: { label: isFa ? 'فعال' : 'Active', color: 'var(--success)' },
    paused: { label: isFa ? 'متوقف' : 'Paused', color: 'var(--warning)' },
    expired: { label: isFa ? 'منقضی' : 'Expired', color: 'var(--danger)' },
    exhausted: { label: isFa ? 'اتمام حجم' : 'Limit Reached', color: 'var(--danger)' },
  }[user.status];

  const gaugeColor =
    user.status === 'paused'
      ? theme.textMuted
      : pct >= 90
        ? '#fb7185'
        : pct >= 70
          ? '#fbbf24'
          : theme.chart1;

  return (
    <article
      className="panel-card flex flex-col gap-3.5 rounded-2xl p-4 sm:p-5 hover:border-[var(--border-strong)]"
    >
      {/* Top Row: Name + UUID + Expiry  |  Circular Usage Gauge */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold" style={{ color: theme.text }}>
            {user.name}
          </h3>
          <div
            className="mt-1 flex items-center gap-1.5 font-mono text-xs tabular-nums"
            style={{ color: theme.textMuted }}
          >
            <span dir="ltr">{shortUuid}</span>
            <span aria-hidden="true">·</span>
            <span>{user.expiryDays === null ? '∞' : `${user.expiryDays}d`}</span>
          </div>
        </div>

        <CircularGauge
          percent={pct}
          size={52}
          strokeWidth={4.5}
          color={gaugeColor}
          trackColor={theme.border}
          textColor={theme.text}
        />
      </div>

      {/* Inset Sparkline Consumption Chart (matches attached design adapted to theme) */}
      <div className="panel-inset overflow-hidden rounded-xl px-2 pt-2 pb-1">
        <UserSparklineChart
          data={user.sparkline}
          theme={theme}
          idSuffix={user.id}
          height={62}
          paused={user.status === 'paused'}
        />
      </div>

      {/* Status + Quota Row */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex items-center gap-1.5 font-medium" style={{ color: statusMeta.color }}>
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: statusMeta.color }}
          />
          {statusMeta.label}
        </span>

        <span
          dir="ltr"
          className="font-mono text-xs font-medium tabular-nums"
          style={{ color: theme.text }}
        >
          {user.usedGb.toFixed(2)} / {user.limitGb.toFixed(1)} GB
        </span>
      </div>

      {/* Action Controls Row */}
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        <button
          onClick={() => onOpenSub(user)}
          className="panel-btn-primary rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isFa ? 'لینک ساب' : 'Sub Link'}
        </button>

        <button
          onClick={() => onShowQr(user)}
          className="panel-btn-secondary rounded-xl px-2.5 py-2 font-mono text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          QR
        </button>

        <button
          onClick={() => onEdit(user)}
          className="panel-btn-secondary rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isFa ? 'ویرایش' : 'Edit'}
        </button>

        <button
          onClick={() => onTogglePause(user)}
          className="panel-btn-secondary rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          {user.status === 'paused' ? (isFa ? 'فعال' : 'Resume') : isFa ? 'توقف' : 'Pause'}
        </button>

        <button
          onClick={() => onReset(user)}
          className="panel-btn-secondary rounded-xl px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isFa ? 'ریست' : 'Reset'}
        </button>

        <button
          onClick={() => onDelete(user)}
          aria-label={isFa ? 'حذف کاربر' : 'Delete user'}
          className="ms-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-transform hover:scale-105 cursor-pointer"
          style={{
            borderColor: 'rgba(251, 113, 133, 0.35)',
            backgroundColor: 'rgba(251, 113, 133, 0.12)',
            color: '#fb7185',
          }}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
