import React, { useState } from 'react';
import JSZip from 'jszip';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Loader2,
  Package,
} from 'lucide-react';
import {
  GITHUB_RAW_BASE,
  GITHUB_REPO,
  GITHUB_REPO_URL,
  PANEL_VERSION,
  ThemeDefinition,
} from '../data/themes';
import {
  generateDeployGuide,
  generatePatchWorkerScript,
  generateRoutesJson,
  generateTelegramBotCode,
  generateThemesCss,
  generateThemeSyncPatch,
  generateVersionFile,
  generateWranglerToml,
  patchWorkerSource,
} from '../data/codeGenerators';
import { SYSTEM_RADAR_DATA, WORKER_METRICS_SERIES } from '../data/mockData';
import { SystemPerformanceRadar, WorkerMetricsChart } from './Charts';

interface UpgradeCenterProps {
  theme: ThemeDefinition;
  isFa: boolean;
}

type FileTab =
  | 'wrangler'
  | 'themes'
  | 'sync'
  | 'telegram'
  | 'patch'
  | 'version'
  | 'routes'
  | 'guide';

export function UpgradeCenter({ theme, isFa }: UpgradeCenterProps) {
  const [tab, setTab] = useState<FileTab>('wrangler');
  const [copied, setCopied] = useState(false);
  const [zipLoading, setZipLoading] = useState(false);
  const [workerLoading, setWorkerLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const files: Record<FileTab, { filename: string; label: string; descFa: string; descEn: string; content: string }> = {
    wrangler: {
      filename: 'wrangler.toml',
      label: 'wrangler.toml',
      descFa: `تنظیمات کلودفلر ورکر متصل به ریپوی ${GITHUB_REPO}`,
      descEn: `Cloudflare Worker config pointing to ${GITHUB_REPO}`,
      content: generateWranglerToml(),
    },
    themes: {
      filename: 'themes-v4.css',
      label: 'themes-v4.css',
      descFa: '۲۷ تم کامل (۵ کلاسیک + ۷ شیشه‌ای + ۱۵ جدید) با حالت روشن و تاریک مستقل',
      descEn: 'All 27 themes supporting independent Light and Dark modes',
      content: generateThemesCss(),
    },
    sync: {
      filename: 'src/subs/theme-sync.js',
      label: 'theme-sync.js',
      descFa: 'همگام‌سازی فقط تم (data-theme) — حالت تاریک/روشن پنل و ساب کاملاً مستقل هستند',
      descEn: 'Syncs ONLY data-theme; magnus-panel-mode & magnus-sub-mode stay strictly separate',
      content: generateThemeSyncPatch(theme.id),
    },
    telegram: {
      filename: 'src/telegram/ui-v4.js',
      label: 'ui-v4.js',
      descFa: 'ربات تلگرام نسخه ۴.۰.۰ با دکمه‌های رنگی و دیالوگ‌های مدرن متصل به Magns4',
      descEn: 'Redesigned Telegram bot with colored buttons & Magns4 links',
      content: generateTelegramBotCode(theme.id),
    },
    patch: {
      filename: 'patch-worker.mjs',
      label: 'patch-worker.mjs',
      descFa: `اسکریپت آپدیت خودکار worker.js به نسخه ${PANEL_VERSION} با آدرس ${GITHUB_REPO}`,
      descEn: `One-command patcher updating worker.js to ${GITHUB_REPO} v${PANEL_VERSION}`,
      content: generatePatchWorkerScript(),
    },
    version: {
      filename: 'version',
      label: 'version',
      descFa: 'فایل نسخه برای سیستم آپدیت خودکار پنل',
      descEn: 'Version file read by the panel auto-updater',
      content: generateVersionFile(),
    },
    routes: {
      filename: '_routes.json',
      label: '_routes.json',
      descFa: 'تنظیم مسیریابی Cloudflare Pages / Workers',
      descEn: 'Routing rules for Cloudflare Pages / Workers',
      content: generateRoutesJson(),
    },
    guide: {
      filename: 'DEPLOY-MAGNS4.md',
      label: 'DEPLOY.md',
      descFa: 'راهنمای سریع پوش به گیت‌هاب و دیپلوی روی کلودفلر',
      descEn: 'Step-by-step push & deploy instructions',
      content: generateDeployGuide(),
    },
  };

  const active = files[tab];

  const notify = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 3500);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(active.content).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const triggerDownload = (filename: string, content: string | Blob) => {
    const blob = typeof content === 'string' ? new Blob([content], { type: 'text/plain;charset=utf-8' }) : content;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const handleDownloadFullZip = async () => {
    setZipLoading(true);
    try {
      const zip = new JSZip();
      Object.values(files).forEach((f) => {
        zip.file(f.filename, f.content);
      });

      // Try to include the live patched worker.js targeting eror-wgd/Magns4
      try {
        const res = await fetch('https://raw.githubusercontent.com/eror-wgd/Mgnos/main/worker.js');
        if (res.ok) {
          const raw = await res.text();
          zip.file('worker.js', patchWorkerSource(raw));
        }
      } catch {
        // Offline / blocked fallback — patch-worker.mjs is already inside the ZIP
      }

      const blob = await zip.generateAsync({ type: 'blob' });
      triggerDownload(`Magns4-v${PANEL_VERSION}-deploy.zip`, blob);
      notify(
        isFa
          ? `فایل ZIP کامل با تمام فایل‌های متصل به ${GITHUB_REPO} دانلود شد.`
          : `Downloaded full ZIP bundle targeting ${GITHUB_REPO}.`
      );
    } finally {
      setZipLoading(false);
    }
  };

  const handleDownloadPatchedWorker = async () => {
    setWorkerLoading(true);
    try {
      const res = await fetch('https://raw.githubusercontent.com/eror-wgd/Mgnos/main/worker.js');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.text();
      const patched = patchWorkerSource(raw);
      triggerDownload('worker.js', patched);
      notify(
        isFa
          ? `فایل کامل worker.js متصل به ${GITHUB_REPO} (نسخه ${PANEL_VERSION}) دانلود شد.`
          : `Downloaded patched worker.js pointing to ${GITHUB_REPO} v${PANEL_VERSION}.`
      );
    } catch {
      triggerDownload('patch-worker.mjs', generatePatchWorkerScript());
      notify(
        isFa
          ? 'دریافت مستقیم از گیت‌هاب مسدود بود؛ اسکریپت patch-worker.mjs دانلود شد تا با node اجرا کنید.'
          : 'Direct fetch unavailable; downloaded patch-worker.mjs to run locally with Node.'
      );
    } finally {
      setWorkerLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Magns4 One-Click Deploy Bundle Banner */}
      <div className="panel-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <Package className="h-4 w-4" style={{ color: 'var(--primary)' }} />
              <span>{isFa ? `مخزن هدف: ${GITHUB_REPO}` : `Target repo: ${GITHUB_REPO}`}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">v{PANEL_VERSION}</span>
            </div>
            <h2 className="mt-1.5 text-xl font-bold" style={{ color: 'var(--text)' }}>
              {isFa ? 'پکیج کامل دیپلوی و پوش به گیت‌هاب Magns4' : 'Complete Magns4 v4.0.0 Deploy Bundle'}
            </h2>
            <p className="mt-1 text-xs leading-6" style={{ color: 'var(--text-muted)' }}>
              {isFa
                ? 'تمام لینک‌های داشبورد، ساب، نسخه و آپدیت داخل ورکر به ریپوی eror-wgd/Magns4 متصل شده‌اند و فقط تم همگام است (حالت تاریک و روشن پنل و ساب مستقل هستند).'
                : 'All worker URLs point to eror-wgd/Magns4. Only the color theme syncs — Light/Dark mode remains independent on Panel and Sub.'}
            </p>
            <div className="mt-2.5 space-y-1 font-mono text-[11px]" dir="ltr" style={{ color: 'var(--text-muted)' }}>
              <div>Dashboard: {GITHUB_RAW_BASE}/dashboard.html</div>
              <div>Subscription: {GITHUB_RAW_BASE}/subscription.html</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleDownloadFullZip}
              disabled={zipLoading}
              className="panel-btn-primary flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {zipLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {isFa ? 'دانلود ZIP همه فایل‌ها' : 'Download Full ZIP'}
            </button>

            <button
              onClick={handleDownloadPatchedWorker}
              disabled={workerLoading}
              className="panel-btn-secondary flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium cursor-pointer disabled:opacity-60"
            >
              {workerLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileCode2 className="h-4 w-4" />}
              {isFa ? 'دانلود worker.js آماده' : 'Download worker.js'}
            </button>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-medium"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>

        {statusMsg && (
          <div
            className="mt-4 rounded-xl border px-3.5 py-2 text-xs font-medium"
            style={{
              borderColor: 'var(--primary)',
              background: 'var(--surface-inset)',
              color: 'var(--text)',
            }}
          >
            {statusMsg}
          </div>
        )}
      </div>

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

      {/* Individual File Inspector */}
      <div className="panel-card rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-3">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text)' }}>
              <FileCode2 className="h-5 w-5" style={{ color: 'var(--primary)' }} />
              {isFa ? 'پیش‌نمایش و دانلود تک‌تک فایل‌ها برای پوش در Magns4' : 'Inspect & Download Individual Files'}
            </h3>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa ? active.descFa : active.descEn}
            </p>
          </div>
          <div className="panel-inset inline-flex flex-wrap items-center gap-1 rounded-xl p-1 self-start">
            {(Object.keys(files) as FileTab[]).map((id) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap cursor-pointer ${
                  tab === id ? 'panel-btn-primary' : ''
                }`}
                style={tab === id ? undefined : { color: 'var(--text-muted)' }}
              >
                {files[id].label}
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
            onClick={() => triggerDownload(active.filename.split('/').pop() || 'file.txt', active.content)}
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
