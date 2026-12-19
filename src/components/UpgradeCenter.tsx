import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import { ThemeDefinition } from '../data/themes';
import {
  generateTelegramBotCode,
  generateThemesCss,
  generateThemeSyncPatch,
} from '../data/codeGenerators';
import { SYSTEM_RADAR_DATA, WORKER_METRICS_SERIES } from '../data/mockData';
import { SystemPerformanceRadar, WorkerMetricsChart } from './Charts';

interface UpgradeCenterProps {
  theme: ThemeDefinition;
  isFa: boolean;
}

type FileTab = 'themes' | 'telegram' | 'sync';

export function UpgradeCenter({ theme, isFa }: UpgradeCenterProps) {
  const [tab, setTab] = useState<FileTab>('themes');
  const [copied, setCopied] = useState(false);

  const files: Record<FileTab, { filename: string; descFa: string; descEn: string; content: string }> = {
    themes: {
      filename: 'themes-v4.css',
      descFa: 'فایل CSS شامل تمام ۲۲ تم (۵ کلاسیک + ۲ شیشه‌ای + ۱۵ تم جدید) با متغیرهای نمودارها',
      descEn: 'CSS bundle with all 22 themes (5 classic + 2 glassmorphic + 15 new) and chart palettes',
      content: generateThemesCss(),
    },
    telegram: {
      filename: 'src/telegram/ui-v4.js',
      descFa: 'ماژول ربات تلگرام بازطراحی‌شده با دکمه‌های رنگی و دیالوگ‌های ساختاریافته',
      descEn: 'Redesigned Telegram bot module with colored inline buttons and structured dialogs',
      content: generateTelegramBotCode(theme.id),
    },
    sync: {
      filename: 'src/subs/theme-sync.js',
      descFa: 'اسکریپت همگام‌سازی زنده تم بین پنل مدیریت و صفحه ساب کاربر',
      descEn: 'Live cross-tab & URL theme synchronization script for Panel and Subscription portal',
      content: generateThemeSyncPatch(theme.id),
    },
  };

  const active = files[tab];

  const handleCopy = () => {
    navigator.clipboard?.writeText(active.content).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([active.content], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = active.filename.split('/').pop() || 'file.txt';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-6">
      {/* Advanced Edge Worker Telemetry Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="panel-card rounded-2xl p-5 xl:col-span-7">
          <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
            {isFa ? 'عملکرد ورکر کلودفلر و دیتابیس D1' : 'Cloudflare Worker & D1 Performance'}
          </h3>
          <p className="mt-0.5 mb-3 text-xs" style={{ color: 'var(--text-muted)' }}>
            {isFa
              ? 'مصرف CPU، تأخیر کوئری‌های D1 و تعداد زیر-درخواست‌ها در طول ۲۴ ساعت'
              : 'CPU time, D1 latency, and subrequests over 24 hours'}
          </p>
          <WorkerMetricsChart data={WORKER_METRICS_SERIES} theme={theme} isFa={isFa} />
        </div>

        <div className="panel-card rounded-2xl p-5 xl:col-span-5">
          <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
            {isFa ? 'مقایسه راداری نسخه ۴.۰.۰ با ۳.۰.۴' : 'Radar Comparison: v4.0.0 vs v3.0.4'}
          </h3>
          <p className="mt-0.5 mb-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            {isFa ? 'بهبود عملکرد TLS، رله‌ها، پاسخ ساب و کش D1' : 'Improvements in TLS, relays, sub speed, and D1 cache'}
          </p>
          <SystemPerformanceRadar data={SYSTEM_RADAR_DATA} theme={theme} isFa={isFa} />
        </div>
      </div>

      {/* Exportable Mgnos v4.0.0 Code Files */}
      <div className="panel-card rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text)' }}>
              <FileCode2 className="h-5 w-5" style={{ color: 'var(--primary)' }} />
              {isFa ? 'دریافت کدهای ارتقای مخزن eror-wgd/Mgnos به نسخه ۴.۰.۰' : 'Exportable Mgnos v4.0.0 Upgrade Modules'}
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? active.descFa : active.descEn}
            </p>
          </div>
          <div className="panel-inset inline-flex flex-wrap items-center gap-1 rounded-xl p-1">
            {(
              [
                ['themes', 'themes-v4.css'],
                ['telegram', 'telegram-ui-v4.js'],
                ['sync', 'theme-sync.js'],
              ] as [FileTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap cursor-pointer ${
                  tab === id ? 'panel-btn-primary' : ''
                }`}
                style={tab === id ? undefined : { color: 'var(--text-muted)' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <pre
          dir="ltr"
          className="panel-inset max-h-[380px] overflow-auto rounded-xl p-4 font-mono text-xs leading-relaxed"
          style={{ color: 'var(--text)' }}
        >
          {active.content}
        </pre>

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
          <button
            onClick={handleCopy}
            className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی فایل' : 'Copy File'}
          </button>
          <button
            onClick={handleDownload}
            className="panel-btn-primary flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {isFa ? `دانلود ${active.filename.split('/').pop()}` : `Download ${active.filename.split('/').pop()}`}
          </button>
        </div>
      </div>
    </div>
  );
}
