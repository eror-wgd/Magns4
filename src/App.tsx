import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Bot,
  Code2,
  Globe,
  Languages,
  LayoutDashboard,
  Menu,
  Moon,
  Network,
  Palette,
  Plus,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  FORECAST_SERIES,
  INITIAL_LOGS,
  INITIAL_USERS,
  LOG_SERIES,
  PANEL_TRAFFIC_SERIES,
  PanelLog,
  PanelUser,
  RELAYS,
  RelayNode,
  SYSTEM_RADAR_DATA,
} from './data/mockData';
import {
  applyThemeAndModeToDocument,
  ColorMode,
  getEffectiveTheme,
  getThemeById,
  PANEL_MODE_STORAGE_KEY,
  readInitialMode,
  readInitialTheme,
  saveMode,
  SUB_MODE_STORAGE_KEY,
  THEMES,
} from './data/themes';
import {
  ForecastLineChart,
  LogsStackedChart,
  PanelThroughputChart,
  ProtocolDonutChart,
  RelayLatencyMultiLine,
  SystemPerformanceRadar,
  UserSparklineChart,
  UsersComparisonBarChart,
} from './components/Charts';
import { UserCard } from './components/UserCard';
import { SubscriptionPortal } from './components/SubscriptionPortal';
import { TelegramBotView } from './components/TelegramBotView';
import { UpgradeCenter } from './components/UpgradeCenter';
import { ThemePickerModal } from './components/ThemePicker';
import { Modal } from './components/Modal';

type NavTab =
  | 'overview'
  | 'users'
  | 'subscription'
  | 'network'
  | 'telegram'
  | 'logs'
  | 'settings'
  | 'upgrade';

const USERS_STORAGE_KEY = 'magnus-v4-users';
const LANG_STORAGE_KEY = 'magnus-v4-lang';

function makeUuid() {
  const seg = (n: number) =>
    Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('');
  return `${seg(8)}-${seg(4)}-4${seg(3)}-a${seg(3)}-${seg(8)}`;
}

export default function App() {
  const [themeId, setThemeId] = useState<string>(() => readInitialTheme());
  const [panelMode, setPanelMode] = useState<ColorMode>(() =>
    readInitialMode(PANEL_MODE_STORAGE_KEY, 'dark')
  );
  const [subMode, setSubMode] = useState<ColorMode>(() =>
    readInitialMode(SUB_MODE_STORAGE_KEY, 'light')
  );
  const [lang, setLang] = useState<'fa' | 'en'>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'fa') return saved;
    } catch {
      // ignore
    }
    return 'fa';
  });
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themePickerOpen, setThemePickerOpen] = useState(false);

  const [users, setUsers] = useState<PanelUser[]>(() => {
    try {
      const raw = localStorage.getItem(USERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_USERS;
  });

  const [relays, setRelays] = useState<RelayNode[]>(RELAYS);
  const [logs] = useState<PanelLog[]>(INITIAL_LOGS);
  const [selectedSubUserId, setSelectedSubUserId] = useState<string>(users[0]?.id ?? 'u-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [userFilter, setUserFilter] = useState<'all' | 'active' | 'paused' | 'exhausted'>('all');
  const [logFilter, setLogFilter] = useState<'all' | 'ok' | 'info' | 'warn' | 'error'>('all');
  const [syncSubTheme, setSyncSubTheme] = useState(true);

  // Dialog states (replacing old browser alert/confirm)
  const [qrDialog, setQrDialog] = useState<{ title: string; value: string } | null>(null);
  const [editUser, setEditUser] = useState<PanelUser | null>(null);
  const [editForm, setEditForm] = useState({ name: '', limitGb: 50, dailyLimitGb: 5, expiryDays: '' });
  const [createOpen, setCreateOpen] = useState(false);
  const [createForm, setCreateForm] = useState({ name: '', limitGb: 56, dailyLimitGb: 5, expiryDays: '' });
  const [confirmDialog, setConfirmDialog] = useState<{
    type: 'delete' | 'reset';
    user: PanelUser;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const isFa = lang === 'fa';
  const activeMode: ColorMode = activeTab === 'subscription' ? subMode : panelMode;
  const theme = useMemo(() => getEffectiveTheme(themeId, activeMode), [themeId, activeMode]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => {
    applyThemeAndModeToDocument(themeId, activeMode);
  }, [themeId, activeMode]);

  const handleTogglePanelMode = () => {
    const next: ColorMode = panelMode === 'dark' ? 'light' : 'dark';
    setPanelMode(next);
    saveMode(PANEL_MODE_STORAGE_KEY, next);
    showToast(
      isFa
        ? `حالت پنل: ${next === 'dark' ? 'تاریک' : 'روشن'} (حالت ساب بدون تغییر ماند)`
        : `Panel mode: ${next} (Sub mode unchanged)`
    );
  };

  const handleToggleSubMode = () => {
    const next: ColorMode = subMode === 'dark' ? 'light' : 'dark';
    setSubMode(next);
    saveMode(SUB_MODE_STORAGE_KEY, next);
    showToast(
      isFa
        ? `حالت ساب: ${next === 'dark' ? 'تاریک' : 'روشن'} (حالت پنل بدون تغییر ماند)`
        : `Sub mode: ${next} (Panel mode unchanged)`
    );
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch {
      // ignore
    }
  }, [users]);

  // Cross-tab theme sync listener
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'magnus-v4-theme' && e.newValue) {
        setThemeId(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const totals = useMemo(() => {
    const totalUsed = users.reduce((s, u) => s + u.usedGb, 0);
    const totalLimit = users.reduce((s, u) => s + u.limitGb, 0);
    const activeUsers = users.filter((u) => u.status === 'active').length;
    const healthyRelays = relays.filter((r) => r.status === 'healthy').length;
    return { totalUsed, totalLimit, activeUsers, healthyRelays };
  }, [users, relays]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchFilter =
        userFilter === 'all'
          ? true
          : userFilter === 'exhausted'
            ? u.status === 'exhausted' || u.status === 'expired'
            : u.status === userFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery = !q || u.name.toLowerCase().includes(q) || u.uuid.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [users, userFilter, searchQuery]);

  const filteredLogs = useMemo(() => {
    return logFilter === 'all' ? logs : logs.filter((l) => l.level === logFilter);
  }, [logs, logFilter]);

  const protocolDonutData = useMemo(
    () => [
      { name: 'VLESS WS', value: 142.8 },
      { name: 'VLESS ECH', value: 84.3 },
      { name: 'Trojan TLS', value: 68.4 },
      { name: 'Fragment', value: 39.2 },
    ],
    []
  );

  const relayMultiLineData = useMemo(
    () =>
      [0, 1, 2, 3, 4, 5, 6].map((idx) => ({
        t: `T-${6 - idx}`,
        DE: relays[0]?.history[idx]?.ms ?? 68,
        NL: relays[1]?.history[idx]?.ms ?? 74,
        FI: relays[2]?.history[idx]?.ms ?? 82,
        US: relays[3]?.history[idx]?.ms ?? 128,
      })),
    [relays]
  );

  // CRUD handlers
  const handleSelectTheme = (id: string) => {
    setThemeId(id);
    const chosen = getThemeById(id);
    showToast(
      isFa
        ? `تم «${chosen.nameEn}» روی پنل و ساب اعمال شد`
        : `Theme "${chosen.nameEn}" synced to Panel & Sub`
    );
  };

  const handleTogglePause = (user: PanelUser) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === user.id ? { ...u, status: u.status === 'paused' ? 'active' : 'paused' } : u
      )
    );
    showToast(
      user.status === 'paused'
        ? isFa
          ? `${user.name} فعال شد`
          : `${user.name} resumed`
        : isFa
          ? `${user.name} متوقف شد`
          : `${user.name} paused`
    );
  };

  const handleAddQuota = (userId: string, addGb: number) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? {
              ...u,
              limitGb: Number((u.limitGb + addGb).toFixed(1)),
              status: u.status === 'exhausted' ? 'active' : u.status,
            }
          : u
      )
    );
  };

  const handleConfirmAction = () => {
    if (!confirmDialog) return;
    if (confirmDialog.type === 'delete') {
      setUsers((prev) => prev.filter((u) => u.id !== confirmDialog.user.id));
      showToast(isFa ? 'کاربر حذف شد' : 'User removed');
    } else {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === confirmDialog.user.id
            ? {
                ...u,
                usedGb: 0,
                dailyUsedGb: 0,
                status: u.status === 'exhausted' ? 'active' : u.status,
                sparkline: u.sparkline.map((p) => ({ ...p, gb: 0.05 })),
              }
            : u
        )
      );
      showToast(isFa ? `مصرف ${confirmDialog.user.name} ریست شد` : `Reset usage for ${confirmDialog.user.name}`);
    }
    setConfirmDialog(null);
  };

  const openEditModal = (user: PanelUser) => {
    setEditUser(user);
    setEditForm({
      name: user.name,
      limitGb: user.limitGb,
      dailyLimitGb: user.dailyLimitGb,
      expiryDays: user.expiryDays === null ? '' : String(user.expiryDays),
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUser) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === editUser.id
          ? {
              ...u,
              name: editForm.name.trim() || u.name,
              limitGb: Math.max(1, Number(editForm.limitGb) || u.limitGb),
              dailyLimitGb: Math.max(0.5, Number(editForm.dailyLimitGb) || u.dailyLimitGb),
              expiryDays: editForm.expiryDays.trim() === '' ? null : Math.max(1, Number(editForm.expiryDays)),
            }
          : u
      )
    );
    showToast(isFa ? 'تغییرات کاربر ذخیره شد' : 'User updated');
    setEditUser(null);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    const uuid = makeUuid();
    const newUser: PanelUser = {
      id: `u-${Date.now()}`,
      name: createForm.name.trim() || (isFa ? 'کاربر جدید' : 'New User'),
      uuid,
      usedGb: 0,
      limitGb: Math.max(1, Number(createForm.limitGb) || 56),
      dailyUsedGb: 0,
      dailyLimitGb: Math.max(0.5, Number(createForm.dailyLimitGb) || 5),
      expiryDays: createForm.expiryDays.trim() === '' ? null : Math.max(1, Number(createForm.expiryDays)),
      status: 'active',
      activeConfigs: 6,
      lastSeen: isFa ? 'تازه ساخته‌شده' : 'Just created',
      protocol: 'VLESS + Trojan',
      sparkline: [
        { t: '00', gb: 0.04 }, { t: '04', gb: 0.06 }, { t: '08', gb: 0.05 }, { t: '12', gb: 0.08 },
        { t: '16', gb: 0.06 }, { t: '20', gb: 0.07 }, { t: '22', gb: 0.05 }, { t: '24', gb: 0.06 },
      ],
      configUsage: [
        { config: 'DE · Frankfurt WS-TLS', region: 'Germany', flag: '🇩🇪', protocol: 'VLESS', usedGb: 0, latencyMs: 68, uri: `vless://${uuid}@de.mgnos.workers.dev:443#DE-Frankfurt` },
        { config: 'NL · Amsterdam ECH', region: 'Netherlands', flag: '🇳🇱', protocol: 'VLESS', usedGb: 0, latencyMs: 74, uri: `vless://${uuid}@nl.mgnos.workers.dev:443#NL-Amsterdam` },
        { config: 'FI · Helsinki Trojan', region: 'Finland', flag: '🇫🇮', protocol: 'Trojan', usedGb: 0, latencyMs: 82, uri: `trojan://${uuid}@fi.mgnos.workers.dev:443#FI-Helsinki` },
      ],
      timeline7d: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'].map((day) => ({
        day, vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0,
      })),
      timeline24h: ['00:00', '06:00', '12:00', '18:00', '23:00'].map((hour) => ({
        hour, vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0,
      })),
    };
    setUsers((prev) => [newUser, ...prev]);
    setCreateOpen(false);
    setCreateForm({ name: '', limitGb: 56, dailyLimitGb: 5, expiryDays: '' });
    showToast(isFa ? `کاربر ${newUser.name} ایجاد شد` : `Created ${newUser.name}`);
  };

  const navItems: { id: NavTab; icon: React.ReactNode; labelFa: string; labelEn: string }[] = [
    { id: 'overview', icon: <LayoutDashboard className="h-4 w-4" />, labelFa: 'نمای کلی', labelEn: 'Overview' },
    { id: 'users', icon: <Users className="h-4 w-4" />, labelFa: 'کاربران', labelEn: 'Users' },
    { id: 'subscription', icon: <Globe className="h-4 w-4" />, labelFa: 'صفحه ساب', labelEn: 'Subscription' },
    { id: 'network', icon: <Network className="h-4 w-4" />, labelFa: 'شبکه و رله‌ها', labelEn: 'Relays' },
    { id: 'telegram', icon: <Bot className="h-4 w-4" />, labelFa: 'ربات تلگرام', labelEn: 'Telegram Bot' },
    { id: 'logs', icon: <ScrollText className="h-4 w-4" />, labelFa: 'گزارش‌ها', labelEn: 'Logs' },
    { id: 'settings', icon: <Settings className="h-4 w-4" />, labelFa: 'تم و تنظیمات', labelEn: 'Themes & Settings' },
    { id: 'upgrade', icon: <Code2 className="h-4 w-4" />, labelFa: 'کدهای نسخه ۴', labelEn: 'v4.0.0 Export' },
  ];

  const activeNavLabel = navItems.find((i) => i.id === activeTab);

  return (
    <div className="min-h-screen flex">
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 border-e sticky top-0 h-screen"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--border)',
          backdropFilter: 'blur(var(--glass-blur))',
        }}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold"
              style={{
                background: 'linear-gradient(135deg, var(--primary), var(--primary-2))',
                color: 'var(--on-primary)',
                boxShadow: '0 6px 18px -6px var(--accent-glow)',
              }}
            >
              M4
            </div>
            <div className="min-w-0">
              <div className="font-display text-base font-bold leading-none" style={{ color: 'var(--text)' }}>
                Mgnos
              </div>
              <div className="mt-1 font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                v4.0.0 · Cloudflare
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active ? 'panel-btn-primary' : 'hover:bg-white/5'
                }`}
                style={active ? undefined : { color: 'var(--text-muted)' }}
              >
                {item.icon}
                <span>{isFa ? item.labelFa : item.labelEn}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Theme Card in Sidebar */}
        <div className="border-t p-3" style={{ borderColor: 'var(--border)' }}>
          <button
            onClick={() => setThemePickerOpen(true)}
            className="panel-inset flex w-full items-center justify-between gap-2 rounded-xl p-3 text-start transition-colors hover:border-[var(--border-strong)] cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {isFa ? 'تم همگام پنل و ساب' : 'Synced Theme'}
              </div>
              <div className="truncate text-xs font-bold" style={{ color: 'var(--text)' }}>
                {isFa ? theme.nameFa : theme.nameEn}
              </div>
            </div>
            <div className="flex shrink-0 -space-x-1 rtl:space-x-reverse">
              {theme.swatches.slice(2).map((c, idx) => (
                <span
                  key={idx}
                  className="h-5 w-5 rounded-full border-2"
                  style={{ backgroundColor: c, borderColor: 'var(--surface)' }}
                />
              ))}
            </div>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          style={{ backgroundColor: 'rgba(4,8,18,0.65)', backdropFilter: 'blur(6px)' }}
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="panel-card flex h-full w-64 flex-col p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-base font-bold" style={{ color: 'var(--text)' }}>
                Mgnos v4.0.0
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="panel-btn-secondary flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium cursor-pointer ${
                      active ? 'panel-btn-primary' : ''
                    }`}
                    style={active ? undefined : { color: 'var(--text-muted)' }}
                  >
                    {item.icon}
                    <span>{isFa ? item.labelFa : item.labelEn}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Single-Row Top Header */}
        <header
          className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b px-4 py-3.5 sm:px-6"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--border)',
            backdropFilter: 'blur(var(--glass-blur))',
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="panel-btn-secondary flex h-9 w-9 shrink-0 items-center justify-center rounded-xl lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="truncate text-base font-bold sm:text-lg" style={{ color: 'var(--text)' }}>
              {isFa ? activeNavLabel?.labelFa : activeNavLabel?.labelEn}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => setThemePickerOpen(true)}
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Palette className="h-3.5 w-3.5" style={{ color: 'var(--primary)' }} />
              <span className="hidden sm:inline">{isFa ? `تم: ${theme.nameFa}` : theme.nameEn}</span>
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                ({THEMES.length})
              </span>
            </button>

            <button
              onClick={handleTogglePanelMode}
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              title={isFa ? 'حالت تاریک/روشن مستقل پنل' : 'Independent Panel light/dark mode'}
              aria-label="Toggle Panel Mode"
            >
              {panelMode === 'dark' ? (
                <Sun className="h-3.5 w-3.5" style={{ color: 'var(--primary)' }} />
              ) : (
                <Moon className="h-3.5 w-3.5" style={{ color: 'var(--primary)' }} />
              )}
              <span className="hidden md:inline">
                {panelMode === 'dark'
                  ? isFa
                    ? 'پنل: تاریک'
                    : 'Panel: Dark'
                  : isFa
                    ? 'پنل: روشن'
                    : 'Panel: Light'}
              </span>
            </button>

            <button
              onClick={() => setLang((l) => (l === 'fa' ? 'en' : 'fa'))}
              className="panel-btn-secondary flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Toggle language"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{isFa ? 'EN' : 'فا'}</span>
            </button>

            <button
              onClick={() => setCreateOpen(true)}
              className="panel-btn-primary flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isFa ? 'کاربر جدید' : 'New User'}</span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top 4 KPI Summary Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    label: isFa ? 'مصرف کل پنل' : 'Total Panel Traffic',
                    value: `${totals.totalUsed.toFixed(1)} GB`,
                    sub: isFa ? `از سقف ${totals.totalLimit.toFixed(0)} گیگابایت` : `of ${totals.totalLimit.toFixed(0)} GB limit`,
                  },
                  {
                    label: isFa ? 'کاربران فعال' : 'Active Users',
                    value: `${totals.activeUsers} / ${users.length}`,
                    sub: isFa ? 'با نمودار مصرف زنده در هر کارت' : 'With per-card live sparklines',
                  },
                  {
                    label: isFa ? 'رله‌های سالم' : 'Healthy Relays',
                    value: `${totals.healthyRelays} / ${relays.length}`,
                    sub: isFa ? 'میانگین پینگ ۶۸ میلی‌ثانیه' : 'Avg TLS latency 68ms',
                  },
                  {
                    label: isFa ? 'تم‌های همگام' : 'Synced Themes',
                    value: `${THEMES.length}`,
                    sub: isFa ? 'شامل ۲ تم شیشه‌ای و همگام با ساب' : 'Includes 2 glass themes synced to Sub',
                  },
                ].map((kpi, idx) => (
                  <div key={idx} className="panel-card rounded-2xl p-5">
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {kpi.label}
                    </div>
                    <div className="mt-1.5 font-mono text-2xl font-bold tabular-nums" style={{ color: 'var(--text)' }}>
                      {kpi.value}
                    </div>
                    <div className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                      {kpi.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hero Multi-Series Linear/Area Chart + Protocol Donut */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="panel-card rounded-2xl p-5 sm:p-6 xl:col-span-8">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text)' }}>
                        <Activity className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                        {isFa ? 'وضعیت زنده و میزان استفاده از پنل' : 'Live Panel Status & Throughput'}
                      </h2>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                        {isFa
                          ? 'نمودار ترکیبی ترافیک VLESS، Trojan، تونل ECH و تعداد اتصالات فعال'
                          : 'Combined VLESS, Trojan, ECH tunnel throughput and active connections'}
                      </p>
                    </div>
                  </div>
                  <PanelThroughputChart data={PANEL_TRAFFIC_SERIES} theme={theme} isFa={isFa} />
                </div>

                <div className="panel-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 xl:col-span-4">
                  <div>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                      {isFa ? 'توزیع پروتکل‌ها' : 'Protocol Split'}
                    </h2>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                      {isFa ? 'سهم هر پروتکل از ترافیک کل' : 'Share of total edge traffic'}
                    </p>
                  </div>
                  <ProtocolDonutChart
                    data={protocolDonutData}
                    theme={theme}
                    centerValue="334.7"
                    centerLabel={isFa ? 'GB مجموع' : 'GB total'}
                  />
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {protocolDonutData.map((d, i) => (
                      <div key={d.name} className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: [theme.chart1, theme.chart2, theme.chart3, theme.chart4][i],
                            }}
                          />
                          {d.name}
                        </span>
                        <span className="font-mono tabular-nums" style={{ color: 'var(--text)' }}>
                          {d.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Users Consumption Comparison + Radar Chart */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="panel-card rounded-2xl p-5 xl:col-span-7">
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                        {isFa ? 'مقایسه مصرف و سهمیه باقی‌مانده کاربران' : 'User Quota Utilization'}
                      </h3>
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                        {isFa ? 'مقایسه زنده تمام کاربران فعال در پنل' : 'Live used vs remaining across panel accounts'}
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab('users')}
                      className="panel-btn-secondary rounded-xl px-3 py-1.5 text-xs font-medium cursor-pointer"
                    >
                      {isFa ? 'مشاهده کارت‌ها' : 'View Cards'}
                    </button>
                  </div>
                  <UsersComparisonBarChart users={users} theme={theme} isFa={isFa} />
                </div>

                <div className="panel-card rounded-2xl p-5 xl:col-span-5">
                  <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                    {isFa ? 'شاخص عملکرد سیستم (۴.۰.۰)' : 'System Performance Radar'}
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {isFa ? 'مقایسه عملکرد لحظه‌ای با نسخه ۳.۰.۴' : 'Current runtime vs v3.0.4 baseline'}
                  </p>
                  <SystemPerformanceRadar data={SYSTEM_RADAR_DATA} theme={theme} isFa={isFa} />
                </div>
              </div>

              {/* Featured Compact User Cards Preview */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                    {isFa ? 'کارت‌های مصرف کاربران' : 'Compact User Cards'}
                  </h3>
                  <button
                    onClick={() => setActiveTab('users')}
                    className="text-xs font-semibold cursor-pointer hover:underline"
                    style={{ color: 'var(--primary)' }}
                  >
                    {isFa ? `همه کاربران (${users.length})` : `All users (${users.length})`}
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {users.slice(0, 3).map((u) => (
                    <UserCard
                      key={u.id}
                      user={u}
                      theme={theme}
                      isFa={isFa}
                      onOpenSub={(usr) => {
                        setSelectedSubUserId(usr.id);
                        setActiveTab('subscription');
                      }}
                      onShowQr={(usr) =>
                        setQrDialog({
                          title: isFa ? `کد QR اشتراک ${usr.name}` : `${usr.name} Subscription QR`,
                          value: `https://edge.mgnos.workers.dev/sub/${usr.uuid.slice(-8)}?theme=${theme.id}`,
                        })
                      }
                      onEdit={openEditModal}
                      onTogglePause={handleTogglePause}
                      onReset={(usr) => setConfirmDialog({ type: 'reset', user: usr })}
                      onDelete={(usr) => setConfirmDialog({ type: 'delete', user: usr })}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* USERS SECTION */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              {/* Top Aggregate User Consumption Chart */}
              <div className="panel-card rounded-2xl p-5">
                <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                      {isFa ? 'نمای کلی مصرف کاربران' : 'Users Aggregate Consumption'}
                    </h2>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {isFa
                        ? 'هر کاربر در کارت اختصاصی همراه با نمودار خطی مصرف و حلقه درصد نمایش داده می‌شود.'
                        : 'Each user appears in a compact card with embedded sparkline chart and circular gauge.'}
                    </p>
                  </div>
                  <button
                    onClick={() => setCreateOpen(true)}
                    className="panel-btn-primary flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold self-start cursor-pointer"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    {isFa ? 'افزودن کاربر جدید' : 'Create User'}
                  </button>
                </div>
                <UsersComparisonBarChart users={users} theme={theme} isFa={isFa} />
              </div>

              {/* Filter & Search Toolbar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="panel-inset flex flex-1 items-center gap-2 rounded-xl px-3.5 py-2 sm:max-w-sm">
                  <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isFa ? 'جستجوی نام یا UUID کاربر...' : 'Search name or UUID...'}
                    className="w-full bg-transparent text-xs outline-none"
                    style={{ color: 'var(--text)' }}
                  />
                </div>

                <div className="panel-inset inline-flex flex-wrap items-center gap-1 rounded-xl p-1 self-start">
                  {(
                    [
                      ['all', isFa ? 'همه' : 'All'],
                      ['active', isFa ? 'فعال' : 'Active'],
                      ['paused', isFa ? 'متوقف' : 'Paused'],
                      ['exhausted', isFa ? 'اتمام / منقضی' : 'Limit'],
                    ] as ['all' | 'active' | 'paused' | 'exhausted', string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setUserFilter(key)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                        userFilter === key ? 'panel-btn-primary' : ''
                      }`}
                      style={userFilter === key ? undefined : { color: 'var(--text-muted)' }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compact User Cards Grid */}
              {filteredUsers.length === 0 ? (
                <div className="panel-card rounded-2xl p-10 text-center">
                  <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                    {isFa ? 'کاربری با این فیلتر یافت نشد.' : 'No users match this filter.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredUsers.map((u) => (
                    <UserCard
                      key={u.id}
                      user={u}
                      theme={theme}
                      isFa={isFa}
                      onOpenSub={(usr) => {
                        setSelectedSubUserId(usr.id);
                        setActiveTab('subscription');
                      }}
                      onShowQr={(usr) =>
                        setQrDialog({
                          title: isFa ? `کد QR اشتراک ${usr.name}` : `${usr.name} Subscription QR`,
                          value: `https://edge.mgnos.workers.dev/sub/${usr.uuid.slice(-8)}?theme=${theme.id}`,
                        })
                      }
                      onEdit={openEditModal}
                      onTogglePause={handleTogglePause}
                      onReset={(usr) => setConfirmDialog({ type: 'reset', user: usr })}
                      onDelete={(usr) => setConfirmDialog({ type: 'delete', user: usr })}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SUBSCRIPTION PORTAL (Synced Theme, Independent Light/Dark Mode!) */}
          {activeTab === 'subscription' && (
            <SubscriptionPortal
              users={users}
              selectedUserId={selectedSubUserId}
              onSelectUserId={setSelectedSubUserId}
              theme={theme}
              subMode={subMode}
              onToggleSubMode={handleToggleSubMode}
              isFa={isFa}
              onOpenThemePicker={() => setThemePickerOpen(true)}
              onShowQr={(title, value) => setQrDialog({ title, value })}
            />
          )}

          {/* NETWORK & RELAYS */}
          {activeTab === 'network' && (
            <div className="space-y-6">
              <div className="panel-card rounded-2xl p-5 sm:p-6">
                <h2 className="text-lg font-bold" style={{ color: 'var(--text)' }}>
                  {isFa ? 'مقایسه تأخیر (Latency) رله‌های کلودفلر' : 'Multi-Line Relay Latency Comparison'}
                </h2>
                <p className="mt-0.5 mb-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {isFa
                    ? 'بررسی زنده دو مرحله‌ای TLS (سریع و عمیق) و قرنطینه خودکار رله‌های پرخطا'
                    : 'Dual-phase TLS probing and auto-quarantine latency curves'}
                </p>
                <RelayLatencyMultiLine data={relayMultiLineData} theme={theme} />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {relays.map((r) => {
                  const statusColor =
                    r.status === 'healthy'
                      ? 'var(--success)'
                      : r.status === 'degraded'
                        ? 'var(--warning)'
                        : 'var(--danger)';
                  const statusText =
                    r.status === 'healthy'
                      ? isFa
                        ? 'سالم'
                        : 'Healthy'
                      : r.status === 'degraded'
                        ? isFa
                          ? 'کند'
                          : 'Degraded'
                        : isFa
                          ? 'قرنطینه'
                          : 'Quarantined';
                  return (
                    <div key={r.id} className="panel-card rounded-2xl p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--text)' }}>
                            <span>{r.flag}</span>
                            <span>
                              {isFa ? r.country : r.city} · {r.city}
                            </span>
                          </div>
                          <div className="mt-0.5 font-mono text-[11px]" dir="ltr" style={{ color: 'var(--text-muted)' }}>
                            {r.endpoint}
                          </div>
                        </div>
                        <span className="text-xs font-semibold" style={{ color: statusColor }}>
                          {statusText}
                        </span>
                      </div>

                      <div className="panel-inset rounded-xl px-2 pt-2 pb-1">
                        <UserSparklineChart
                          data={r.history.map((h) => ({ t: h.t, gb: h.ms }))}
                          theme={theme}
                          idSuffix={`rel-${r.id}`}
                          height={54}
                          paused={r.status === 'quarantine'}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        <span>{r.latencyMs}ms</span>
                        <span>{r.uptime}% uptime</span>
                        <span>{r.trafficGb} GB</span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="flex items-center gap-1 text-xs" style={{ color: r.aiSafe ? 'var(--success)' : 'var(--text-muted)' }}>
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {r.aiSafe ? (isFa ? 'سازگار با AI' : 'AI-Safe') : isFa ? 'مسیر عمومی' : 'General'}
                        </span>
                        <button
                          onClick={() =>
                            setRelays((prev) =>
                              prev.map((item) =>
                                item.id === r.id
                                  ? { ...item, status: item.status === 'quarantine' ? 'healthy' : 'quarantine' }
                                  : item
                              )
                            )
                          }
                          className="panel-btn-secondary rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer"
                        >
                          {r.status === 'quarantine' ? (isFa ? 'بازگردانی' : 'Restore') : isFa ? 'قرنطینه' : 'Quarantine'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TELEGRAM BOT */}
          {activeTab === 'telegram' && (
            <TelegramBotView
              users={users}
              theme={theme}
              isFa={isFa}
              onAddQuota={handleAddQuota}
              onToggleUserPause={(userId) => {
                const usr = users.find((u) => u.id === userId);
                if (usr) handleTogglePause(usr);
              }}
              onOpenSubForUser={(userId) => {
                setSelectedSubUserId(userId);
                setActiveTab('subscription');
              }}
            />
          )}

          {/* LOGS */}
          {activeTab === 'logs' && (
            <div className="space-y-6">
              <div className="panel-card rounded-2xl p-5">
                <h2 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                  {isFa ? 'نمودار فراوانی رویدادها و خطاها' : 'Event Frequency & Error Rate'}
                </h2>
                <p className="mt-0.5 mb-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {isFa ? 'توزیع گزارش‌های موفق، اطلاع، هشدار و خطا در طول روز' : 'Stacked ok, info, warn, and error events'}
                </p>
                <LogsStackedChart data={LOG_SERIES} theme={theme} isFa={isFa} />
              </div>

              <div className="panel-card rounded-2xl p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                    {isFa ? 'گزارش‌های اخیر سیستم' : 'Recent System Events'}
                  </h3>
                  <div className="panel-inset inline-flex items-center gap-1 rounded-xl p-1">
                    {(['all', 'ok', 'info', 'warn', 'error'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setLogFilter(lvl)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-mono cursor-pointer ${
                          logFilter === lvl ? 'panel-btn-primary' : ''
                        }`}
                        style={logFilter === lvl ? undefined : { color: 'var(--text-muted)' }}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  {filteredLogs.map((l) => {
                    const color =
                      l.level === 'ok'
                        ? 'var(--success)'
                        : l.level === 'warn'
                          ? 'var(--warning)'
                          : l.level === 'error'
                            ? 'var(--danger)'
                            : 'var(--primary)';
                    return (
                      <div key={l.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-4 text-xs">
                        <span className="font-mono tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                          {l.time}
                        </span>
                        <span className="font-mono font-semibold uppercase w-12 shrink-0" style={{ color }}>
                          {l.level}
                        </span>
                        <span className="font-mono w-16 shrink-0" style={{ color: 'var(--text-muted)' }}>
                          {l.module}
                        </span>
                        <span style={{ color: 'var(--text)' }}>
                          {isFa ? l.messageFa : l.messageEn}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS & THEMES */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              {/* Quota Forecast Chart */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="panel-card rounded-2xl p-5 xl:col-span-8">
                  <h2 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                    {isFa ? 'پیش‌بینی مصرف ماهانه پنل' : 'Monthly Quota Forecast'}
                  </h2>
                  <p className="mt-0.5 mb-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {isFa
                      ? 'نمودار خطی مقایسه مصرف واقعی با پیش‌بینی پایان ماه و سقف تعیین‌شده'
                      : 'Actual consumption vs projected month-end usage and panel limit'}
                  </p>
                  <ForecastLineChart data={FORECAST_SERIES} theme={theme} isFa={isFa} />
                </div>

                <div className="panel-card flex flex-col justify-between gap-4 rounded-2xl p-5 xl:col-span-4">
                  <div className="space-y-3">
                    <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                      {isFa ? 'تنظیمات تم و حالت نمایش مستقل' : 'Theme Sync & Independent Modes'}
                    </h3>
                    <p className="text-xs leading-6" style={{ color: 'var(--text-muted)' }}>
                      {isFa
                        ? 'فقط تم رنگی بین پنل و ساب همگام است؛ حالت تاریک یا روشن پنل و صفحه ساب کاملاً مستقل ذخیره و اجرا می‌شوند.'
                        : 'Only the color theme syncs between Panel and Sub. Light/Dark mode stays strictly independent per surface.'}
                    </p>
                    <label className="panel-inset flex items-center justify-between gap-3 rounded-xl p-3 cursor-pointer">
                      <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                        {isFa ? 'همگام‌سازی تم (بدون حالت تاریک/روشن)' : 'Sync theme only (not mode)'}
                      </span>
                      <input
                        type="checkbox"
                        checked={syncSubTheme}
                        onChange={(e) => setSyncSubTheme(e.target.checked)}
                        className="h-4 w-4 accent-[var(--primary)]"
                      />
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={handleTogglePanelMode}
                        className="panel-btn-secondary rounded-xl py-2 text-xs font-medium cursor-pointer"
                      >
                        {isFa
                          ? `پنل: ${panelMode === 'dark' ? 'تاریک' : 'روشن'}`
                          : `Panel: ${panelMode}`}
                      </button>
                      <button
                        onClick={handleToggleSubMode}
                        className="panel-btn-secondary rounded-xl py-2 text-xs font-medium cursor-pointer"
                      >
                        {isFa
                          ? `ساب: ${subMode === 'dark' ? 'تاریک' : 'روشن'}`
                          : `Sub: ${subMode}`}
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('subscription')}
                    className="panel-btn-primary w-full rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    {isFa ? 'مشاهده تم همگام در صفحه ساب' : 'Inspect Synced Theme in Sub'}
                  </button>
                </div>
              </div>

              {/* Full Inline 22-Theme Gallery */}
              <div className="panel-card rounded-2xl p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text)' }}>
                      <Sparkles className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                      {isFa ? 'گالری کامل ۲۲ تم (شامل ۱۵ تم جدید + ۲ تم شیشه‌ای)' : 'Complete 22-Theme Gallery'}
                    </h3>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                      {isFa ? 'برای تغییر هم‌زمان پنل، ساب و تمام نمودارها روی هر تم کلیک کنید' : 'Click any theme to repaint panel, sub portal, and all charts'}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
                  {THEMES.map((t) => {
                    const selected = t.id === themeId;
                    return (
                      <button
                        key={t.id}
                        onClick={() => handleSelectTheme(t.id)}
                        className="flex flex-col gap-2 rounded-xl border p-3 text-start transition-transform hover:-translate-y-0.5 cursor-pointer"
                        style={{
                          background: selected ? 'var(--surface-alt)' : 'var(--surface-inset)',
                          borderColor: selected ? 'var(--primary)' : 'var(--border)',
                          boxShadow: selected ? '0 0 0 1px var(--primary)' : 'none',
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {t.swatches.map((hex, i) => (
                            <span key={i} className="h-3.5 flex-1 rounded-sm" style={{ backgroundColor: hex }} />
                          ))}
                        </div>
                        <div className="truncate text-xs font-bold" style={{ color: 'var(--text)' }}>
                          {isFa ? t.nameFa : t.nameEn}
                        </div>
                        <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                          {t.group === 'glass'
                            ? isFa
                              ? 'شیشه‌ای'
                              : 'Glass'
                            : t.group === 'new'
                              ? isFa
                                ? 'جدید ۴.۰'
                                : 'New v4'
                              : isFa
                                ? 'کلاسیک'
                                : 'Classic'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* UPGRADE / EXPORT v4.0.0 */}
          {activeTab === 'upgrade' && <UpgradeCenter theme={theme} isFa={isFa} />}
        </main>
      </div>

      {/* Floating Toast */}
      {toast && (
        <div
          className="fixed bottom-5 start-1/2 z-50 -translate-x-1/2 rtl:translate-x-1/2 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, var(--primary), var(--primary-2))',
            color: 'var(--on-primary)',
          }}
        >
          {toast}
        </div>
      )}

      {/* Theme Picker Modal */}
      <ThemePickerModal
        open={themePickerOpen}
        onClose={() => setThemePickerOpen(false)}
        activeThemeId={themeId}
        onSelectTheme={handleSelectTheme}
        isFa={isFa}
      />

      {/* QR Code Modal */}
      <Modal
        open={!!qrDialog}
        onClose={() => setQrDialog(null)}
        maxWidth="max-w-sm"
        title={qrDialog?.title ?? 'QR Code'}
        subtitle={isFa ? 'برای افزودن سریع در کلاینت اسکن کنید' : 'Scan to import quickly'}
      >
        {qrDialog && (
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-2xl bg-white p-4">
              <QRCodeSVG value={qrDialog.value} size={190} />
            </div>
            <p
              dir="ltr"
              className="panel-inset w-full truncate rounded-xl px-3 py-2 font-mono text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              {qrDialog.value}
            </p>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(qrDialog.value).catch(() => {});
                showToast(isFa ? 'لینک کپی شد' : 'Link copied');
              }}
              className="panel-btn-primary w-full rounded-xl py-2.5 text-xs font-semibold cursor-pointer"
            >
              {isFa ? 'کپی لینک' : 'Copy Link'}
            </button>
          </div>
        )}
      </Modal>

      {/* Edit User Modal */}
      <Modal
        open={!!editUser}
        onClose={() => setEditUser(null)}
        maxWidth="max-w-md"
        title={isFa ? 'ویرایش کاربر' : 'Edit User'}
        subtitle={editUser?.uuid}
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'نام کاربر' : 'User Name'}
            </label>
            <input
              value={editForm.name}
              onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
              className="panel-inset w-full rounded-xl px-3 py-2.5 text-sm outline-none"
              style={{ color: 'var(--text)' }}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isFa ? 'سقف کل (GB)' : 'Total Limit (GB)'}
              </label>
              <input
                type="number"
                min={1}
                step={0.5}
                value={editForm.limitGb}
                onChange={(e) => setEditForm((f) => ({ ...f, limitGb: Number(e.target.value) }))}
                className="panel-inset w-full rounded-xl px-3 py-2.5 font-mono text-sm outline-none"
                style={{ color: 'var(--text)' }}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isFa ? 'سقف روزانه (GB)' : 'Daily Limit (GB)'}
              </label>
              <input
                type="number"
                min={0.5}
                step={0.5}
                value={editForm.dailyLimitGb}
                onChange={(e) => setEditForm((f) => ({ ...f, dailyLimitGb: Number(e.target.value) }))}
                className="panel-inset w-full rounded-xl px-3 py-2.5 font-mono text-sm outline-none"
                style={{ color: 'var(--text)' }}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'تعداد روز اعتبار (خالی = نامحدود)' : 'Expiry Days (empty = unlimited)'}
            </label>
            <input
              type="number"
              min={1}
              value={editForm.expiryDays}
              onChange={(e) => setEditForm((f) => ({ ...f, expiryDays: e.target.value }))}
              placeholder="∞"
              className="panel-inset w-full rounded-xl px-3 py-2.5 font-mono text-sm outline-none"
              style={{ color: 'var(--text)' }}
            />
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditUser(null)}
              className="panel-btn-secondary rounded-xl px-4 py-2 text-xs font-medium cursor-pointer"
            >
              {isFa ? 'انصراف' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="panel-btn-primary rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              {isFa ? 'ذخیره تغییرات' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Create User Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        maxWidth="max-w-md"
        title={isFa ? 'ایجاد کاربر جدید' : 'Create New User'}
        subtitle={isFa ? 'ساخت UUID خودکار و اتصال به نمودارهای مصرف زنده' : 'Auto-generates UUID and initializes usage charts'}
      >
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {isFa ? 'نام کاربر' : 'Name'}
            </label>
            <input
              value={createForm.name}
              onChange={(e) => setCreateForm((f) => ({ ...f, name: e.target.value }))}
              placeholder={isFa ? 'مثلاً: علی مرادی' : 'e.g. Ali Moradi'}
              className="panel-inset w-full rounded-xl px-3 py-2.5 text-sm outline-none"
              style={{ color: 'var(--text)' }}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isFa ? 'سقف حجم (GB)' : 'Total Limit (GB)'}
              </label>
              <input
                type="number"
                min={1}
                value={createForm.limitGb}
                onChange={(e) => setCreateForm((f) => ({ ...f, limitGb: Number(e.target.value) }))}
                className="panel-inset w-full rounded-xl px-3 py-2.5 font-mono text-sm outline-none"
                style={{ color: 'var(--text)' }}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isFa ? 'اعتبار (روز)' : 'Expiry Days'}
              </label>
              <input
                type="number"
                min={1}
                value={createForm.expiryDays}
                onChange={(e) => setCreateForm((f) => ({ ...f, expiryDays: e.target.value }))}
                placeholder="∞"
                className="panel-inset w-full rounded-xl px-3 py-2.5 font-mono text-sm outline-none"
                style={{ color: 'var(--text)' }}
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="panel-btn-secondary rounded-xl px-4 py-2 text-xs font-medium cursor-pointer"
            >
              {isFa ? 'انصراف' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="panel-btn-primary rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              {isFa ? 'ایجاد کاربر' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Modern Confirm Dialog (Delete / Reset) */}
      <Modal
        open={!!confirmDialog}
        onClose={() => setConfirmDialog(null)}
        maxWidth="max-w-sm"
        title={
          confirmDialog?.type === 'delete'
            ? isFa
              ? 'تایید حذف کاربر'
              : 'Confirm Delete'
            : isFa
              ? 'تایید ریست مصرف'
              : 'Confirm Usage Reset'
        }
      >
        {confirmDialog && (
          <div className="space-y-4">
            <p className="text-sm leading-6" style={{ color: 'var(--text-muted)' }}>
              {confirmDialog.type === 'delete'
                ? isFa
                  ? `آیا از حذف دائمی کاربر «${confirmDialog.user.name}» اطمینان دارید؟`
                  : `Permanently remove "${confirmDialog.user.name}"?`
                : isFa
                  ? `مصرف فعلی کاربر «${confirmDialog.user.name}» (${confirmDialog.user.usedGb.toFixed(1)} GB) صفر خواهد شد.`
                  : `Reset "${confirmDialog.user.name}" usage (${confirmDialog.user.usedGb.toFixed(1)} GB) to zero?`}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setConfirmDialog(null)}
                className="panel-btn-secondary rounded-xl px-4 py-2 text-xs font-medium cursor-pointer"
              >
                {isFa ? 'انصراف' : 'Cancel'}
              </button>
              <button
                onClick={handleConfirmAction}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                style={{
                  background:
                    confirmDialog.type === 'delete'
                      ? 'linear-gradient(135deg, #dc2626, #e11d48)'
                      : 'linear-gradient(135deg, #d97706, #f59e0b)',
                }}
              >
                {confirmDialog.type === 'delete'
                  ? isFa
                    ? 'حذف کاربر'
                    : 'Delete'
                  : isFa
                    ? 'ریست مصرف'
                    : 'Reset'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
