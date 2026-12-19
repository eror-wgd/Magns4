import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { BOT_ACTIVITY_SERIES, PanelUser } from '../data/mockData';
import { ThemeDefinition } from '../data/themes';
import { generateTelegramBotCode } from '../data/codeGenerators';
import { BotActivityChart } from './Charts';

type BotDialog = 'main' | 'users' | 'userDetail' | 'analytics' | 'settings' | 'panic';

interface TelegramBotViewProps {
  users: PanelUser[];
  theme: ThemeDefinition;
  isFa: boolean;
  onAddQuota: (userId: string, addGb: number) => void;
  onToggleUserPause: (userId: string) => void;
  onOpenSubForUser: (userId: string) => void;
}

export function TelegramBotView({
  users,
  theme,
  isFa,
  onAddQuota,
  onToggleUserPause,
  onOpenSubForUser,
}: TelegramBotViewProps) {
  const [dialog, setDialog] = useState<BotDialog>('main');
  const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.id ?? '');
  const [panelPaused, setPanelPaused] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedUser = users.find((u) => u.id === selectedUserId) || users[0];
  const activeCount = users.filter((u) => u.status === 'active').length;
  const pausedCount = users.filter((u) => u.status === 'paused').length;
  const disabledCount = users.filter((u) => u.status === 'expired' || u.status === 'exhausted').length;
  const totalUsed = users.reduce((sum, u) => sum + u.usedGb, 0);
  const totalLimit = users.reduce((sum, u) => sum + u.limitGb, 0);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  const botCode = generateTelegramBotCode(theme.id);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Interactive Redesigned Telegram Bot Simulator */}
        <div className="panel-card rounded-2xl p-5 xl:col-span-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text)' }}>
                <Send className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                {isFa ? 'پیش‌نمایش تعاملی ربات v4.0.0' : 'Interactive Bot v4.0.0 Preview'}
              </h2>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                {isFa
                  ? 'دکمه‌های رنگی جدید (آبی، سبز، قرمز) و دیالوگ‌های ساختاریافته جایگزین ظاهر قدیمی'
                  : 'Colored inline buttons (Bot API style) & modern structured dialogs'}
              </p>
            </div>
            <button
              onClick={() => setDialog('main')}
              className="panel-btn-secondary rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap"
            >
              {isFa ? 'منوی اصلی' : 'Main Menu'}
            </button>
          </div>

          {/* Telegram Dark Chat Frame */}
          <div
            className="mx-auto overflow-hidden rounded-2xl border"
            style={{
              background: 'linear-gradient(180deg, #0e1621 0%, #111c2b 100%)',
              borderColor: 'rgba(148, 163, 184, 0.22)',
            }}
          >
            {/* Telegram Top Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#17212b] px-4 py-3 text-white">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold"
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary}, ${theme.primary2})`,
                    color: '#06131f',
                  }}
                >
                  M4
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Mgnos v4.0.0 Bot</div>
                  <div className="text-[11px] text-sky-300/80">
                    {isFa ? `متصل · تم همگام: ${theme.id}` : `Connected · Theme: ${theme.id}`}
                  </div>
                </div>
              </div>
              {dialog !== 'main' && (
                <button
                  onClick={() => setDialog(dialog === 'userDetail' ? 'users' : 'main')}
                  className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs text-white/90 hover:bg-white/15 cursor-pointer"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                  {isFa ? 'بازگشت' : 'Back'}
                </button>
              )}
            </div>

            {/* Chat Body */}
            <div className="min-h-[420px] p-4 space-y-3">
              {toast && (
                <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/20 px-3 py-2 text-center text-xs font-medium text-emerald-200">
                  {toast}
                </div>
              )}

              {/* Message Bubble */}
              <div className="rounded-2xl rounded-tr-sm bg-[#182533] p-4 text-sm text-slate-100 shadow-lg border border-white/5">
                {dialog === 'main' && (
                  <>
                    <div className="flex items-center justify-between text-xs text-sky-300">
                      <span className="font-bold">Mgnos v4.0.0</span>
                      <span>{isFa ? 'پنل اصلی' : 'Local Panel'}</span>
                    </div>
                    <div className="mt-2.5 rounded-xl border-s-2 border-sky-400/80 bg-black/25 p-3 text-xs leading-6 text-slate-200">
                      <div className="font-bold text-white">Edge Gateway Panel</div>
                      <div>
                        {isFa ? 'وضعیت:' : 'Status:'}{' '}
                        <span className={panelPaused ? 'text-amber-300 font-semibold' : 'text-emerald-300 font-semibold'}>
                          {panelPaused ? (isFa ? 'متوقف موقت' : 'Paused') : isFa ? 'فعال و پایدار' : 'Online'}
                        </span>
                      </div>
                      <div className="font-mono tabular-nums">
                        {isFa ? 'کاربران:' : 'Users:'} {users.length} ({activeCount} {isFa ? 'فعال' : 'active'} · {pausedCount} {isFa ? 'متوقف' : 'paused'} · {disabledCount} {isFa ? 'اتمام' : 'done'})
                      </div>
                      <div className="font-mono tabular-nums">
                        {isFa ? 'مصرف کل:' : 'Usage:'} {totalUsed.toFixed(1)} / {totalLimit.toFixed(0)} GB
                      </div>
                      <div className="font-mono text-sky-300">
                        {isFa ? 'تم همگام:' : 'Theme:'} {theme.id}
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs text-slate-300">
                      {isFa ? 'یکی از بخش‌های زیر را با دکمه‌های رنگی انتخاب کنید:' : 'Choose a section below:'}
                    </p>
                  </>
                )}

                {dialog === 'users' && (
                  <>
                    <div className="text-sm font-bold text-white">{isFa ? 'فهرست کاربران پنل' : 'Panel Users'}</div>
                    <div className="mt-2 rounded-xl border-s-2 border-violet-400 bg-black/25 p-3 text-xs text-slate-300">
                      {isFa
                        ? 'برای مدیریت سهمیه، توقف یا ارسال لینک ساب همگام با تم، کاربر را انتخاب کنید.'
                        : 'Select a user to manage quota, pause state, or synced subscription link.'}
                    </div>
                  </>
                )}

                {dialog === 'userDetail' && selectedUser && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{selectedUser.name}</span>
                      <span
                        className="font-mono text-xs"
                        style={{
                          color:
                            selectedUser.status === 'active'
                              ? '#34d399'
                              : selectedUser.status === 'paused'
                                ? '#fbbf24'
                                : '#fb7185',
                        }}
                      >
                        {selectedUser.status === 'active'
                          ? isFa
                            ? 'فعال'
                            : 'Active'
                          : selectedUser.status === 'paused'
                            ? isFa
                              ? 'متوقف'
                              : 'Paused'
                            : isFa
                              ? 'اتمام'
                              : 'Limit'}
                      </span>
                    </div>
                    <div className="mt-2.5 rounded-xl border-s-2 border-cyan-400 bg-black/25 p-3 text-xs leading-6">
                      <div className="font-mono text-slate-300" dir="ltr">
                        UUID: ...{selectedUser.uuid.slice(-8)}
                      </div>
                      <div className="font-mono tabular-nums text-white">
                        {selectedUser.usedGb.toFixed(1)} / {selectedUser.limitGb.toFixed(1)} GB (
                        {Math.min(100, Math.round((selectedUser.usedGb / selectedUser.limitGb) * 100))}%)
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, (selectedUser.usedGb / selectedUser.limitGb) * 100)}%`,
                            background: `linear-gradient(90deg, ${theme.primary}, ${theme.primary2})`,
                          }}
                        />
                      </div>
                    </div>
                  </>
                )}

                {dialog === 'analytics' && (
                  <>
                    <div className="text-sm font-bold text-white">{isFa ? 'گزارش تحلیلی لحظه‌ای' : 'Live Analytics Dialog'}</div>
                    <div className="mt-2.5 rounded-xl border-s-2 border-emerald-400 bg-black/25 p-3 font-mono text-xs leading-6 tabular-nums">
                      <div>Peak Throughput: 186.9 Mbps</div>
                      <div>Active Tunnels: 382</div>
                      <div>Healthy Relays: 4 / 6</div>
                      <div>Avg TLS Handshake: 68ms</div>
                      <div className="text-emerald-300">Error Rate: 0.42%</div>
                    </div>
                  </>
                )}

                {dialog === 'settings' && (
                  <>
                    <div className="text-sm font-bold text-white">{isFa ? 'تنظیمات و همگام‌سازی تم' : 'Settings & Theme Sync'}</div>
                    <div className="mt-2.5 rounded-xl border-s-2 border-amber-400 bg-black/25 p-3 text-xs leading-6">
                      <div>{isFa ? `تم فعال پنل و ساب: ${theme.nameFa} (${theme.id})` : `Active theme: ${theme.id}`}</div>
                      <div>{isFa ? 'نوع دکمه‌های ربات: رنگی (Bot API 9.4+)' : 'Button style: Colored API 9.4+'}</div>
                      <div>{isFa ? 'قرنطینه هوشمند رله: فعال (۱۵ دقیقه)' : 'Auto quarantine: 15m'}</div>
                    </div>
                  </>
                )}

                {dialog === 'panic' && (
                  <>
                    <div className="flex items-center gap-2 text-sm font-bold text-rose-300">
                      <ShieldAlert className="h-4 w-4" />
                      {isFa ? 'تایید تغییر کلید اضطراری' : 'Confirm Emergency Key Rotation'}
                    </div>
                    <div className="mt-2.5 rounded-xl border-s-2 border-rose-500 bg-rose-950/35 p-3 text-xs leading-6 text-rose-100">
                      {isFa
                        ? 'با تایید این دیالوگ امنیتی، مسیر API و کلید رمزنگاری پنل چرخش می‌یابد و لینک جدید فقط برای ادمین ارسال می‌شود.'
                        : 'Confirming rotates the API route and encryption key, sending the new link strictly to the admin.'}
                    </div>
                  </>
                )}
              </div>

              {/* Colored Inline Keyboard Buttons */}
              <div className="space-y-1.5">
                {dialog === 'main' && (
                  <>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => setDialog('users')}
                        className="tg-btn-primary rounded-xl py-2.5 text-xs font-semibold cursor-pointer transition-transform active:scale-98"
                      >
                        {isFa ? 'مدیریت کاربران' : 'Users'}
                      </button>
                      <button
                        onClick={() => setDialog('analytics')}
                        className="tg-btn-primary rounded-xl py-2.5 text-xs font-semibold cursor-pointer transition-transform active:scale-98"
                      >
                        {isFa ? 'داشبورد و نمودار' : 'Analytics'}
                      </button>
                    </div>
                    <button
                      onClick={() => {
                        onOpenSubForUser(selectedUser.id);
                      }}
                      className="tg-btn-success w-full rounded-xl py-2.5 text-xs font-semibold cursor-pointer transition-transform active:scale-98"
                    >
                      {isFa ? 'لینک ساب (همگام با تم پنل)' : 'Open Synced Sub Link'}
                    </button>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => setDialog('settings')}
                        className="tg-btn-neutral rounded-xl py-2 text-xs font-medium cursor-pointer hover:bg-white/20"
                      >
                        {isFa ? 'تنظیمات' : 'Settings'}
                      </button>
                      <button
                        onClick={() => {
                          setPanelPaused((p) => !p);
                          notify(
                            panelPaused
                              ? isFa
                                ? 'پنل با موفقیت فعال شد'
                                : 'Panel resumed'
                              : isFa
                                ? 'پنل موقتاً متوقف شد'
                                : 'Panel paused'
                          );
                        }}
                        className={`rounded-xl py-2 text-xs font-semibold cursor-pointer ${
                          panelPaused ? 'tg-btn-success' : 'tg-btn-danger'
                        }`}
                      >
                        {panelPaused ? (isFa ? 'شروع مجدد' : 'Resume') : isFa ? 'توقف پنل' : 'Pause'}
                      </button>
                      <button
                        onClick={() => setDialog('panic')}
                        className="tg-btn-danger rounded-xl py-2 text-xs font-semibold cursor-pointer"
                      >
                        {isFa ? 'کلید اضطراری' : 'Panic'}
                      </button>
                    </div>
                  </>
                )}

                {dialog === 'users' && (
                  <div className="space-y-1.5">
                    {users.slice(0, 5).map((u) => (
                      <button
                        key={u.id}
                        onClick={() => {
                          setSelectedUserId(u.id);
                          setDialog('userDetail');
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold cursor-pointer ${
                          u.status === 'active'
                            ? 'tg-btn-primary'
                            : u.status === 'paused'
                              ? 'tg-btn-neutral'
                              : 'tg-btn-danger'
                        }`}
                      >
                        <span>{u.name}</span>
                        <span className="font-mono tabular-nums">
                          {u.usedGb.toFixed(1)}/{u.limitGb} GB
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {dialog === 'userDetail' && selectedUser && (
                  <div className="space-y-1.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        onClick={() => {
                          onAddQuota(selectedUser.id, 10);
                          notify(isFa ? '+۱۰ گیگابایت به سهمیه کاربر افزوده شد' : '+10 GB added to user quota');
                        }}
                        className="tg-btn-success rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
                      >
                        {isFa ? 'افزایش +۱۰ GB' : 'Add +10 GB'}
                      </button>
                      <button
                        onClick={() => {
                          onToggleUserPause(selectedUser.id);
                          notify(isFa ? 'وضعیت کاربر بروزرسانی شد' : 'User status updated');
                        }}
                        className={`rounded-xl py-2.5 text-xs font-semibold cursor-pointer ${
                          selectedUser.status === 'paused' ? 'tg-btn-success' : 'tg-btn-danger'
                        }`}
                      >
                        {selectedUser.status === 'paused' ? (isFa ? 'فعال‌سازی' : 'Resume') : isFa ? 'توقف کاربر' : 'Pause'}
                      </button>
                    </div>
                    <button
                      onClick={() => onOpenSubForUser(selectedUser.id)}
                      className="tg-btn-primary w-full rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
                    >
                      {isFa ? 'مشاهده ساب همگام با تم' : 'View Synced Subscription'}
                    </button>
                  </div>
                )}

                {dialog === 'panic' && (
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => {
                        setDialog('main');
                        notify(isFa ? 'کلید اضطراری با موفقیت چرخش یافت' : 'Emergency key rotated');
                      }}
                      className="tg-btn-danger rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
                    >
                      {isFa ? 'تایید و چرخش کلید' : 'Confirm Rotate'}
                    </button>
                    <button
                      onClick={() => setDialog('main')}
                      className="tg-btn-neutral rounded-xl py-2.5 text-xs font-medium cursor-pointer"
                    >
                      {isFa ? 'انصراف' : 'Cancel'}
                    </button>
                  </div>
                )}

                {(dialog === 'analytics' || dialog === 'settings') && (
                  <button
                    onClick={() => setDialog('main')}
                    className="tg-btn-primary w-full rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    {isFa ? 'بازگشت به منوی اصلی' : 'Back to Main Menu'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bot Analytics & Code Upgrade Panel */}
        <div className="space-y-6 xl:col-span-6">
          <div className="panel-card rounded-2xl p-5">
            <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
              {isFa ? 'آمار تعامل با دکمه‌های رنگی ربات' : 'Bot Colored-Button Interaction Analytics'}
            </h3>
            <p className="mt-0.5 mb-3 text-xs" style={{ color: 'var(--text-muted)' }}>
              {isFa
                ? 'مقایسه تعداد کلیک دکمه‌های شیشه‌ای رنگی با دستورات متنی در ۷ روز گذشته'
                : 'Inline button interactions vs slash commands over the last 7 days'}
            </p>
            <BotActivityChart data={BOT_ACTIVITY_SERIES} theme={theme} isFa={isFa} />
          </div>

          <div className="panel-card rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text)' }}>
                <Sparkles className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                {isFa ? 'کد آماده ربات v4.0.0 (src/telegram/ui-v4.js)' : 'Exportable Bot Code (src/telegram/ui-v4.js)'}
              </h3>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(botCode).catch(() => {});
                  setCopiedCode(true);
                  window.setTimeout(() => setCopiedCode(false), 1800);
                }}
                className="panel-btn-primary flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedCode ? (isFa ? 'کپی شد' : 'Copied') : isFa ? 'کپی کد' : 'Copy Code'}
              </button>
            </div>
            <pre
              dir="ltr"
              className="panel-inset max-h-[260px] overflow-auto rounded-xl p-3.5 font-mono text-[11px] leading-relaxed"
              style={{ color: 'var(--text)' }}
            >
              {botCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
