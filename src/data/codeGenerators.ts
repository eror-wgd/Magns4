import {
  GITHUB_RAW_BASE,
  GITHUB_REPO,
  GITHUB_REPO_URL,
  PANEL_VERSION,
  THEMES,
} from './themes';

export function generateVersionFile(): string {
  return `${PANEL_VERSION}\n`;
}

export function generateRoutesJson(): string {
  return JSON.stringify(
    {
      version: 1,
      include: ['/*'],
      exclude: [],
    },
    null,
    2
  );
}

export function generateWranglerToml(): string {
  return `name = "magnus-gateway"
main = "worker.js"
compatibility_date = "2024-03-01"
compatibility_flags = ["nodejs_compat"]

# D1 Database binding for persistent configuration, users, usage tracking, and relay health
[[d1_databases]]
binding = "IOT_DB"
database_name = "magnus-db"
database_id = "YOUR_D1_DATABASE_ID_HERE"

# Magns4 v${PANEL_VERSION} GitHub Repo URLs
[vars]
GITHUB_REPO = "${GITHUB_REPO}"
DASHBOARD_URL = "${GITHUB_RAW_BASE}/dashboard.html"
SUBSCRIPTION_URL = "${GITHUB_RAW_BASE}/subscription.html"
`;
}

export function generateThemesCss(): string {
  const blocks = THEMES.map((t) => {
    const isGlass = t.group === 'glass';
    const blurLight = isGlass ? '\n  --glass-blur: 22px;' : '';
    const blurDark = isGlass ? '\n  --glass-blur: 22px;' : '';
    return `/* ${t.nameEn} (${t.nameFa}) */
html[data-theme="${t.id}"] {
  --bg: ${t.lightBg};
  --surface: ${t.lightSurface};
  --border: ${t.lightBorder};
  --text: ${t.lightText};
  --text-muted: ${t.lightTextMuted};
  --primary: ${t.primary};
  --primary-2: ${t.primary2};
  --chart-1: ${t.chart1};
  --chart-2: ${t.chart2};
  --chart-3: ${t.chart3};
  --chart-4: ${t.chart4};${blurLight}
}
html[data-theme="${t.id}"].dark {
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
  --chart-4: ${t.chart4};${blurDark}
}`;
  }).join('\n\n');

  return `/* Magns4 v${PANEL_VERSION} — 22 Synced Themes (Light & Dark Independent)
 * Repo: ${GITHUB_REPO_URL}
 *
 * Synced across Panel & Sub:  data-theme via localStorage['magnus-v4-theme']
 * Independent per view:       .dark class via magnus-panel-mode / magnus-sub-mode
 */

${blocks}
`;
}

export function generateTelegramBotCode(activeThemeId: string): string {
  return `// Magns4 v${PANEL_VERSION} — Redesigned Telegram Bot UI Module (src/telegram/ui-v4.js)
// Repo: ${GITHUB_REPO_URL}
// Supports Telegram Bot API 9.4+ Colored Inline Buttons (style: primary | success | danger)
// Modern structured blockquote dialogs replacing legacy ASCII separators

export const PANEL_VERSION = "${PANEL_VERSION}";
export const GITHUB_REPO = "${GITHUB_REPO}";
export const ACTIVE_THEME = "${activeThemeId}";

export function buildMainMenuDialog({ panelName, isLocal, isPaused, stats, hostName, apiRoute, lang = "fa" }) {
  const isFa = lang === "fa";
  const statusTag = isPaused ? (isFa ? "متوقف" : "Paused") : (isFa ? "فعال و پایدار" : "Online & Healthy");

  const text = isFa
    ? [
        \`<b>Magns4 v\${PANEL_VERSION}</b> · <i>\${isLocal ? "پنل اصلی" : "پنل راه دور"}</i>\`,
        \`<blockquote><b>\${panelName}</b>\\nوضعیت: \${statusTag}\\nکاربران: <b>\${stats.total}</b> (فعال: \${stats.active} · متوقف: \${stats.paused} · منقضی: \${stats.disabled})\\nمصرف کل: <code>\${stats.usedGb.toFixed(1)} / \${stats.limitGb.toFixed(0)} GB</code>\\nتم همگام: <code>\${ACTIVE_THEME}</code></blockquote>\`,
        \`یک بخش را برای مدیریت انتخاب کنید:\`,
      ].join("\\n\\n")
    : [
        \`<b>Magns4 v\${PANEL_VERSION}</b> · <i>\${isLocal ? "Local Panel" : "Remote Panel"}</i>\`,
        \`<blockquote><b>\${panelName}</b>\\nStatus: \${statusTag}\\nUsers: <b>\${stats.total}</b> (Active: \${stats.active} · Paused: \${stats.paused})\\nSynced Theme: <code>\${ACTIVE_THEME}</code></blockquote>\`,
      ].join("\\n\\n");

  // Theme is synced via ?theme= ; Light/Dark mode remains independent on Panel and Sub!
  const panelUrl = \`https://\${hostName}/\${encodeURI(apiRoute)}/dash?theme=\${ACTIVE_THEME}\`;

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
  return `// Magns4 v${PANEL_VERSION} — Theme-Only Sync Script (src/subs/theme-sync.js)
// Repo: ${GITHUB_REPO_URL}
//
// IMPORTANT:
// - ONLY the color theme (data-theme) is synced between Panel and Subscription page.
// - Light / Dark mode (.dark class) is strictly INDEPENDENT per surface!
//     Panel mode key:        localStorage["magnus-panel-mode"]
//     Subscription mode key: localStorage["magnus-sub-mode"]

(function () {
  const THEME_KEY = "magnus-v4-theme";
  const DEFAULT_THEME = "${activeThemeId}";

  // Detect whether current page is Subscription Portal or Admin Panel
  const isSubPage = Boolean(
    window.__MAGNUS_SURFACE__ === "sub" ||
      document.body?.dataset?.surface === "sub" ||
      /\\/sub/i.test(window.location.pathname)
  );
  const MODE_KEY = isSubPage ? "magnus-sub-mode" : "magnus-panel-mode";

  function applyThemeOnly(id) {
    const theme = id || DEFAULT_THEME;
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  function applyOwnMode(mode) {
    const next = mode === "light" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try { localStorage.setItem(MODE_KEY, next); } catch (_) {}
  }

  // Init synced theme (URL ?theme= -> shared storage -> server default)
  const urlTheme = new URLSearchParams(window.location.search).get("theme");
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; } })();
  applyThemeOnly(urlTheme || savedTheme || window.__MGNOS_THEME__ || DEFAULT_THEME);

  // Init this page's own INDEPENDENT light/dark mode
  const savedMode = (() => { try { return localStorage.getItem(MODE_KEY); } catch (_) { return null; } })();
  applyOwnMode(savedMode || "dark");

  // Cross-tab sync: ONLY listens for THEME_KEY — intentionally ignores MODE_KEY!
  window.addEventListener("storage", function (e) {
    if (e.key === THEME_KEY && e.newValue) {
      applyThemeOnly(e.newValue);
    }
  });

  window.MagnsTheme = {
    applyTheme: applyThemeOnly,
    applyMode: applyOwnMode,
    toggleMode: () => {
      const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
      applyOwnMode(next);
      return next;
    },
    currentTheme: () => document.documentElement.getAttribute("data-theme"),
    currentMode: () => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    surface: isSubPage ? "sub" : "panel",
  };
})();
`;
}

export function generatePatchWorkerScript(): string {
  return `// patch-worker.mjs — Run once to upgrade worker.js from eror-wgd/Mgnos (3.0.4) to eror-wgd/Magns4 (4.0.0)
// Usage: node patch-worker.mjs
import fs from "node:fs";

const SOURCE_URL = "https://raw.githubusercontent.com/eror-wgd/Mgnos/main/worker.js";
const TARGET_REPO = "${GITHUB_REPO}";
const TARGET_VERSION = "${PANEL_VERSION}";

async function main() {
  console.log("Downloading base worker.js...");
  const res = await fetch(SOURCE_URL);
  if (!res.ok) throw new Error("Failed to download worker.js: HTTP " + res.status);
  let code = await res.text();

  // 1. Update version to 4.0.0
  code = code.replace(/const CURRENT_VERSION\\s*=\\s*"[^"]+";/, \`const CURRENT_VERSION = "\${TARGET_VERSION}";\`);

  // 2. Point ALL dashboard/sub/version/update URLs to ${GITHUB_REPO}
  code = code.replaceAll("eror-wgd/Mgnos", TARGET_REPO);

  // 3. Ensure raw github fallback URLs explicitly point to Magns4
  code = code.replace(
    /env\\.DASHBOARD_URL\\s*\\|\\|\\s*\`https:\\/\\/raw\\.githubusercontent\\.com\\/\\$\\{dashRepo\\}\\/main\\/dashboard\\.html\`/,
    \`env.DASHBOARD_URL || "${GITHUB_RAW_BASE}/dashboard.html"\`
  );
  code = code.replace(
    /env\\.SUBSCRIPTION_URL\\s*\\|\\|\\s*\`https:\\/\\/raw\\.githubusercontent\\.com\\/\\$\\{subRepo\\}\\/main\\/subscription\\.html\`/,
    \`env.SUBSCRIPTION_URL || "${GITHUB_RAW_BASE}/subscription.html"\`
  );

  // 4. Add colored Telegram inline button hint header
  const header = \`// Patched for ${GITHUB_REPO_URL} (v${PANEL_VERSION})\\n// Syncs ONLY theme (data-theme); Panel and Sub Light/Dark modes stay independent.\\n\`;
  fs.writeFileSync("worker.js", header + code, "utf8");
  console.log("Done! Wrote patched worker.js targeting " + TARGET_REPO + " v" + TARGET_VERSION);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
`;
}

export function generateDeployGuide(): string {
  return `# راهنمای سریع پوش و دیپلوی Magns4 v${PANEL_VERSION}

مخزن هدف: **${GITHUB_REPO_URL}**

## ۱. فایل‌های موجود در این پکیج
- \`version\` → نسخه \`${PANEL_VERSION}\`
- \`wrangler.toml\` → تنظیم‌شده برای \`${GITHUB_REPO}\` با لینک‌های خام \`dashboard.html\` و \`subscription.html\`
- \`_routes.json\` → مسیریابی Cloudflare Pages/Workers
- \`themes-v4.css\` → ۲۲ تم (۵ کلاسیک + ۲ شیشه‌ای + ۱۵ جدید) با پشتیبانی مستقل Light و Dark
- \`src/subs/theme-sync.js\` → همگام‌سازی **فقط تم** بین پنل و ساب (حالت تاریک/روشن هر دو مستقل)
- \`src/telegram/ui-v4.js\` → ربات تلگرام بازطراحی‌شده با دکمه‌های رنگی (\`primary\`, \`success\`, \`danger\`) و دیالوگ مدرن
- \`patch-worker.mjs\` → اسکریپت ساخت فوری \`worker.js\` نسخه \`${PANEL_VERSION}\` متصل به \`${GITHUB_REPO}\`

## ۲. لینک‌های ورکر متصل به ریپوی شما
- Dashboard: \`${GITHUB_RAW_BASE}/dashboard.html\`
- Subscription: \`${GITHUB_RAW_BASE}/subscription.html\`
- Version: \`${GITHUB_RAW_BASE}/version\`

## ۳. دستورات پوش به گیت‌هاب و دیپلوی
\`\`\`bash
# ساخت فایل worker.js نهایی با تمام لینک‌های Magns4
node patch-worker.mjs

# پوش به ریپوی Magns4
git add .
git commit -m "feat: upgrade to Magns4 v${PANEL_VERSION} with 22 themes, charts & redesigned bot"
git push origin main

# دیپلوی روی Cloudflare Worker
npx wrangler deploy
\`\`\`
`;
}

export function patchWorkerSource(rawCode: string): string {
  let code = rawCode;
  code = code.replace(
    /const CURRENT_VERSION\s*=\s*"[^"]+";/,
    `const CURRENT_VERSION = "${PANEL_VERSION}";`
  );
  code = code.replaceAll('eror-wgd/Mgnos', GITHUB_REPO);
  code = code.replace(
    /env\.DASHBOARD_URL\s*\|\|\s*`https:\/\/raw\.githubusercontent\.com\/\$\{dashRepo\}\/main\/dashboard\.html`/,
    `env.DASHBOARD_URL || "${GITHUB_RAW_BASE}/dashboard.html"`
  );
  code = code.replace(
    /env\.SUBSCRIPTION_URL\s*\|\|\s*`https:\/\/raw\.githubusercontent\.com\/\$\{subRepo\}\/main\/subscription\.html`/,
    `env.SUBSCRIPTION_URL || "${GITHUB_RAW_BASE}/subscription.html"`
  );
  const banner = `// Magns4 v${PANEL_VERSION} — Worker patched for ${GITHUB_REPO_URL}\n// Dashboard URL: ${GITHUB_RAW_BASE}/dashboard.html\n// Subscription URL: ${GITHUB_RAW_BASE}/subscription.html\n// Note: ONLY color theme (data-theme) is synced; Panel & Sub Light/Dark modes stay independent.\n\n`;
  return banner + code;
}
