import { THEMES } from './themes';

export function generateThemesCss(): string {
  const blocks = THEMES.map((t) => {
    const isGlass = t.group === 'glass';
    return `html[data-theme="${t.id}"] {
  --bg: ${t.bg};
  --surface: ${t.surface};
  --border: ${t.border};
  --text: ${t.text};
  --text-muted: ${t.textMuted};
  --primary: ${t.primary};
  --primary-2: ${t.primary2};
  --chart-1: ${t.chart1};
  --chart-2: ${t.chart2};
  --chart-3: ${t.chart3};
  --chart-4: ${t.chart4};${isGlass ? '\n  --glass-blur: 22px;\n  --is-glass: 1;' : ''}
}`;
  }).join('\n\n');

  return `/* Mgnos v4.0.0 — 22 Unified Panel + Subscription Themes */\n/* Sync key: localStorage['magnus-v4-theme'] + URL ?theme=<id> + D1 setting 'ui_theme' */\n\n${blocks}\n`;
}

export function generateTelegramBotCode(activeThemeId: string): string {
  return `// Mgnos v4.0.0 — Redesigned Telegram Bot UI Module (src/telegram/ui-v4.js)
// Supports Telegram Bot API 9.4+ Colored Inline Buttons (style: primary | success | danger)
// Modern structured dialogs replacing legacy ASCII separator blocks

export const PANEL_VERSION = "4.0.0";
export const ACTIVE_THEME = "${activeThemeId}";

export function buildMainMenuDialog({ panelName, isLocal, isPaused, stats, hostName, apiRoute, lang = "fa" }) {
  const isFa = lang === "fa";
  const statusTag = isPaused ? (isFa ? "متوقف" : "Paused") : (isFa ? "فعال و پایدار" : "Online & Healthy");

  // Clean structured card dialog (no heavy ━━━━━━━━ lines)
  const text = isFa
    ? [
        \`<b>Mgnos v4.0.0</b> · <i>\${isLocal ? "پنل اصلی" : "پنل راه دور"}</i>\`,
        \`<blockquote><b>\${panelName}</b>\\nوضعیت: \${statusTag}\\nکاربران: <b>\${stats.total}</b> (فعال: \${stats.active} · متوقف: \${stats.paused} · منقضی: \${stats.disabled})\\nمصرف کل: <code>\${stats.usedGb.toFixed(1)} / \${stats.limitGb.toFixed(0)} GB</code>\\nتم فعال: <code>\${ACTIVE_THEME}</code></blockquote>\`,
        \`یک بخش را برای مدیریت انتخاب کنید:\`,
      ].join("\\n\\n")
    : [
        \`<b>Mgnos v4.0.0</b> · <i>\${isLocal ? "Local Panel" : "Remote Panel"}</i>\`,
        \`<blockquote><b>\${panelName}</b>\\nStatus: \${statusTag}\\nUsers: <b>\${stats.total}</b> (Active: \${stats.active} · Paused: \${stats.paused})\\nTheme: <code>\${ACTIVE_THEME}</code></blockquote>\`,
      ].join("\\n\\n");

  const panelUrl = \`https://\${hostName}/\${encodeURI(apiRoute)}/dash?theme=\${ACTIVE_THEME}\`;

  // Colored inline buttons using Bot API style field
  const inline_keyboard = [
    [
      { text: isFa ? "کاربران" : "Users", callback_data: "subs_list:0", style: "primary" },
      { text: isFa ? "جستجو" : "Search", callback_data: "sub_search_init" },
    ],
    [
      { text: isFa ? "داشبورد و نمودار" : "Analytics", callback_data: "sys_dashboard", style: "primary" },
      { text: isFa ? "آمار مصرف" : "Usage Stats", callback_data: "sys_stats" },
    ],
    [
      { text: isFa ? "لینک ساب (همگام با تم)" : "Synced Sub Link", callback_data: "get_sub_link", style: "success" },
    ],
    [
      { text: isFa ? "تنظیمات" : "Settings", callback_data: "tg_settings_menu" },
      { text: isFa ? "پیشرفته" : "Advanced", callback_data: "tg_advanced_menu" },
      { text: isFa ? "گزارش‌ها" : "Logs", callback_data: "tg_logs_menu" },
    ],
    [
      { text: isFa ? "English" : "فارسی", callback_data: "sys_lang" },
      {
        text: isPaused ? (isFa ? "شروع مجدد" : "Resume") : (isFa ? "توقف موقت" : "Pause Panel"),
        callback_data: "sys_toggle_status",
        style: isPaused ? "success" : "danger",
      },
    ],
    [
      { text: isFa ? "باز کردن پنل وب" : "Open Web Panel", web_app: { url: panelUrl }, style: "primary" },
      { text: isFa ? "تغییر کلید اضطراری" : "Panic Rotate", callback_data: "sys_panic_init", style: "danger" },
    ],
  ];

  return { text, parse_mode: "HTML", reply_markup: { inline_keyboard } };
}
`;
}

export function generateThemeSyncPatch(activeThemeId: string): string {
  return `// Mgnos v4.0.0 — Panel <-> Subscription Shared Theme Sync (src/subs/theme-sync.js)
// Include in both dashboard.html and subscription.html <head>

(function () {
  const KEY = "magnus-v4-theme";
  const DEFAULT_THEME = "${activeThemeId}";
  const LIGHT_THEMES = new Set(["glass-light", "sakura", "mint", "monochrome"]);

  function applyTheme(id) {
    const theme = id || DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", !LIGHT_THEMES.has(theme));
    try { localStorage.setItem(KEY, theme); } catch (_) {}
  }

  // 1. Read URL ?theme= (sent from Telegram bot or panel link)
  const fromUrl = new URLSearchParams(window.location.search).get("theme");
  // 2. Fallback to shared localStorage key written by the Admin Panel
  const fromStorage = (() => { try { return localStorage.getItem(KEY); } catch (_) { return null; } })();
  // 3. Fallback to server-injected D1 setting window.__MGNOS_THEME__
  const initial = fromUrl || fromStorage || window.__MGNOS_THEME__ || DEFAULT_THEME;
  applyTheme(initial);

  // Live cross-tab sync: changing theme in Panel immediately updates open Sub tab
  window.addEventListener("storage", function (e) {
    if (e.key === KEY && e.newValue) applyTheme(e.newValue);
  });

  window.MgnosTheme = { apply: applyTheme, current: () => document.documentElement.getAttribute("data-theme") };
})();
`;
}
