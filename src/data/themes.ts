export type ColorMode = 'dark' | 'light';

export interface ThemeDefinition {
  id: string;
  nameFa: string;
  nameEn: string;
  group: 'original' | 'glass' | 'new';
  isLight?: boolean;
  swatches: [string, string, string, string];
  primary: string;
  primary2: string;
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  bg: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  lightBg: string;
  lightSurface: string;
  lightText: string;
  lightTextMuted: string;
  lightBorder: string;
}

export const GITHUB_REPO = 'eror-wgd/Magns4';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_REPO}/main`;
export const PANEL_VERSION = '4.0.0';

// Shared across Panel & Subscription (THEME ONLY)
export const THEME_STORAGE_KEY = 'magnus-v4-theme';

// Strictly INDEPENDENT light/dark modes (NOT synced between Panel & Sub)
export const PANEL_MODE_STORAGE_KEY = 'magnus-panel-mode';
export const SUB_MODE_STORAGE_KEY = 'magnus-sub-mode';

export const THEMES: ThemeDefinition[] = [
  // Original 5 Mgnos Themes
  {
    id: 'ember',
    nameFa: 'اخگر (اصلی)',
    nameEn: 'Ember Slate',
    group: 'original',
    swatches: ['#0c0b0a', '#151412', '#ea580c', '#f59e0b'],
    primary: '#ea580c',
    primary2: '#f59e0b',
    chart1: '#f97316',
    chart2: '#f59e0b',
    chart3: '#10b981',
    chart4: '#0ea5e9',
    bg: '#0c0b0a',
    surface: '#151412',
    text: '#f5f2eb',
    textMuted: '#9c958a',
    border: 'rgba(231, 228, 220, 0.14)',
    lightBg: '#f6f3ee',
    lightSurface: '#ffffff',
    lightText: '#1c1814',
    lightTextMuted: '#635b52',
    lightBorder: 'rgba(28, 24, 20, 0.14)',
  },
  {
    id: 'ocean',
    nameFa: 'اقیانوس',
    nameEn: 'Ocean',
    group: 'original',
    swatches: ['#061018', '#0b1b28', '#0ea5e9', '#22d3ee'],
    primary: '#0ea5e9',
    primary2: '#06b6d4',
    chart1: '#0284c7',
    chart2: '#06b6d4',
    chart3: '#10b981',
    chart4: '#8b5cf6',
    bg: '#061018',
    surface: '#0b1b28',
    text: '#e6f3fc',
    textMuted: '#7eb2d6',
    border: 'rgba(56, 189, 248, 0.18)',
    lightBg: '#eef5fa',
    lightSurface: '#ffffff',
    lightText: '#0b2d44',
    lightTextMuted: '#3a6480',
    lightBorder: 'rgba(3, 105, 161, 0.16)',
  },
  {
    id: 'forest',
    nameFa: 'جنگل',
    nameEn: 'Forest',
    group: 'original',
    swatches: ['#06100c', '#0c1b15', '#10b981', '#34d399'],
    primary: '#10b981',
    primary2: '#059669',
    chart1: '#10b981',
    chart2: '#14b8a6',
    chart3: '#65a30d',
    chart4: '#0284c7',
    bg: '#06100c',
    surface: '#0c1b15',
    text: '#dcf6ea',
    textMuted: '#77bda0',
    border: 'rgba(52, 211, 153, 0.16)',
    lightBg: '#eff6f2',
    lightSurface: '#ffffff',
    lightText: '#073326',
    lightTextMuted: '#316453',
    lightBorder: 'rgba(4, 120, 87, 0.16)',
  },
  {
    id: 'sunset',
    nameFa: 'غروب',
    nameEn: 'Sunset',
    group: 'original',
    swatches: ['#12080b', '#1d0d12', '#f43f5e', '#fb923c'],
    primary: '#f43f5e',
    primary2: '#fb923c',
    chart1: '#e11d48',
    chart2: '#f97316',
    chart3: '#eab308',
    chart4: '#9333ea',
    bg: '#12080b',
    surface: '#1d0d12',
    text: '#fce8ec',
    textMuted: '#cf909e',
    border: 'rgba(251, 113, 133, 0.18)',
    lightBg: '#faf1f3',
    lightSurface: '#ffffff',
    lightText: '#3f0a17',
    lightTextMuted: '#7d3346',
    lightBorder: 'rgba(190, 18, 60, 0.16)',
  },
  {
    id: 'dracula',
    nameFa: 'دراکولا',
    nameEn: 'Dracula',
    group: 'original',
    swatches: ['#0e0f17', '#161824', '#8b5cf6', '#f472b6'],
    primary: '#8b5cf6',
    primary2: '#ec4899',
    chart1: '#8b5cf6',
    chart2: '#ec4899',
    chart3: '#10b981',
    chart4: '#06b6d4',
    bg: '#0e0f17',
    surface: '#161824',
    text: '#f3f4f8',
    textMuted: '#9aa2bc',
    border: 'rgba(167, 139, 250, 0.2)',
    lightBg: '#f3f1fa',
    lightSurface: '#ffffff',
    lightText: '#1e1633',
    lightTextMuted: '#5b5276',
    lightBorder: 'rgba(124, 58, 237, 0.16)',
  },

  // Glassmorphic Themes (تم شیشه‌ای)
  {
    id: 'glass',
    nameFa: 'شیشه‌ای تاریک',
    nameEn: 'Frosted Glass',
    group: 'glass',
    swatches: ['#070d1d', '#1e2c4e', '#38bdf8', '#c084fc'],
    primary: '#38bdf8',
    primary2: '#c084fc',
    chart1: '#0ea5e9',
    chart2: '#a855f7',
    chart3: '#10b981',
    chart4: '#ec4899',
    bg: '#070d1d',
    surface: 'rgba(19, 29, 52, 0.48)',
    text: '#f8fbff',
    textMuted: '#b6c5de',
    border: 'rgba(255, 255, 255, 0.18)',
    lightBg: '#e7eef8',
    lightSurface: 'rgba(255, 255, 255, 0.58)',
    lightText: '#0f172a',
    lightTextMuted: '#475569',
    lightBorder: 'rgba(255, 255, 255, 0.78)',
  },
  {
    id: 'glass-light',
    nameFa: 'شیشه‌ای کریستال',
    nameEn: 'Crystal Glass',
    group: 'glass',
    isLight: true,
    swatches: ['#e7eef8', '#ffffff', '#0284c7', '#7c3aed'],
    primary: '#0284c7',
    primary2: '#7c3aed',
    chart1: '#0284c7',
    chart2: '#7c3aed',
    chart3: '#059669',
    chart4: '#ea580c',
    bg: '#091124',
    surface: 'rgba(16, 28, 54, 0.52)',
    text: '#f8fafc',
    textMuted: '#adc1de',
    border: 'rgba(186, 230, 253, 0.22)',
    lightBg: '#eaf1fa',
    lightSurface: 'rgba(255, 255, 255, 0.62)',
    lightText: '#0f172a',
    lightTextMuted: '#475569',
    lightBorder: 'rgba(14, 165, 233, 0.24)',
  },

  // 15 New Themes
  {
    id: 'aurora',
    nameFa: 'شفق قطبی',
    nameEn: 'Aurora',
    group: 'new',
    swatches: ['#0b1120', '#131c2e', '#22d3ee', '#8b5cf6'],
    primary: '#22d3ee',
    primary2: '#8b5cf6',
    chart1: '#06b6d4',
    chart2: '#7c3aed',
    chart3: '#10b981',
    chart4: '#f59e0b',
    bg: '#0b1120',
    surface: '#131c2e',
    text: '#eff5fd',
    textMuted: '#8fa3c0',
    border: 'rgba(148, 163, 184, 0.18)',
    lightBg: '#eef3fb',
    lightSurface: '#ffffff',
    lightText: '#0f172a',
    lightTextMuted: '#4d607c',
    lightBorder: 'rgba(15, 23, 42, 0.12)',
  },
  {
    id: 'nord',
    nameFa: 'نوردیک',
    nameEn: 'Nord Frost',
    group: 'new',
    swatches: ['#242933', '#2e3440', '#88c0d0', '#a3be8c'],
    primary: '#88c0d0',
    primary2: '#5e81ac',
    chart1: '#5e81ac',
    chart2: '#81a1c1',
    chart3: '#6ea862',
    chart4: '#d08770',
    bg: '#242933',
    surface: '#2e3440',
    text: '#eceff4',
    textMuted: '#a5b1c5',
    border: 'rgba(216, 222, 233, 0.15)',
    lightBg: '#eceff4',
    lightSurface: '#ffffff',
    lightText: '#2e3440',
    lightTextMuted: '#4c566a',
    lightBorder: 'rgba(46, 52, 64, 0.14)',
  },
  {
    id: 'catppuccin',
    nameFa: 'کاتپوچین',
    nameEn: 'Catppuccin',
    group: 'new',
    swatches: ['#181825', '#1e1e2e', '#cba6f7', '#89b4fa'],
    primary: '#cba6f7',
    primary2: '#89b4fa',
    chart1: '#8839ef',
    chart2: '#1e66f5',
    chart3: '#40a02b',
    chart4: '#fe640b',
    bg: '#181825',
    surface: '#1e1e2e',
    text: '#cdd6f4',
    textMuted: '#9399b2',
    border: 'rgba(205, 214, 244, 0.15)',
    lightBg: '#eff1f5',
    lightSurface: '#ffffff',
    lightText: '#4c4f69',
    lightTextMuted: '#6c6f85',
    lightBorder: 'rgba(76, 79, 105, 0.14)',
  },
  {
    id: 'tokyo',
    nameFa: 'توکیو نایت',
    nameEn: 'Tokyo Night',
    group: 'new',
    swatches: ['#16161e', '#1a1b26', '#7aa2f7', '#bb9af7'],
    primary: '#7aa2f7',
    primary2: '#bb9af7',
    chart1: '#3b82f6',
    chart2: '#9333ea',
    chart3: '#0ea5e9',
    chart4: '#65a30d',
    bg: '#16161e',
    surface: '#1a1b26',
    text: '#c0caf5',
    textMuted: '#828bb8',
    border: 'rgba(169, 177, 214, 0.16)',
    lightBg: '#e9ecf5',
    lightSurface: '#ffffff',
    lightText: '#1a1b26',
    lightTextMuted: '#565f89',
    lightBorder: 'rgba(26, 27, 38, 0.14)',
  },
  {
    id: 'emerald',
    nameFa: 'زمردی',
    nameEn: 'Emerald Grid',
    group: 'new',
    swatches: ['#040d0a', '#0a1813', '#00d48a', '#14b8a6'],
    primary: '#00d48a',
    primary2: '#14b8a6',
    chart1: '#059669',
    chart2: '#0d9488',
    chart3: '#65a30d',
    chart4: '#0284c7',
    bg: '#040d0a',
    surface: '#0a1813',
    text: '#ecfdf5',
    textMuted: '#6ee7b7',
    border: 'rgba(16, 185, 129, 0.2)',
    lightBg: '#ecfdf5',
    lightSurface: '#ffffff',
    lightText: '#064e3b',
    lightTextMuted: '#047857',
    lightBorder: 'rgba(5, 150, 105, 0.18)',
  },
  {
    id: 'sapphire',
    nameFa: 'یاقوت کبود',
    nameEn: 'Sapphire',
    group: 'new',
    swatches: ['#070e1d', '#0d172d', '#3b82f6', '#06b6d4'],
    primary: '#3b82f6',
    primary2: '#06b6d4',
    chart1: '#2563eb',
    chart2: '#0891b2',
    chart3: '#10b981',
    chart4: '#d97706',
    bg: '#070e1d',
    surface: '#0d172d',
    text: '#eff6ff',
    textMuted: '#93b4e4',
    border: 'rgba(96, 165, 250, 0.18)',
    lightBg: '#eff6ff',
    lightSurface: '#ffffff',
    lightText: '#172554',
    lightTextMuted: '#3b5b92',
    lightBorder: 'rgba(37, 99, 235, 0.16)',
  },
  {
    id: 'amethyst',
    nameFa: 'آمیتیست',
    nameEn: 'Amethyst',
    group: 'new',
    swatches: ['#10081c', '#190e2b', '#a855f7', '#ec4899'],
    primary: '#a855f7',
    primary2: '#ec4899',
    chart1: '#9333ea',
    chart2: '#db2777',
    chart3: '#6366f1',
    chart4: '#0ea5e9',
    bg: '#10081c',
    surface: '#190e2b',
    text: '#f6eeff',
    textMuted: '#b79dd4',
    border: 'rgba(192, 132, 252, 0.2)',
    lightBg: '#f6f0ff',
    lightSurface: '#ffffff',
    lightText: '#2e1065',
    lightTextMuted: '#6b479c',
    lightBorder: 'rgba(147, 51, 234, 0.16)',
  },
  {
    id: 'rose',
    nameFa: 'رز کوارتز',
    nameEn: 'Rose Quartz',
    group: 'new',
    swatches: ['#170a10', '#221018', '#ec4899', '#fb7185'],
    primary: '#ec4899',
    primary2: '#f43f5e',
    chart1: '#db2777',
    chart2: '#e11d48',
    chart3: '#9333ea',
    chart4: '#d97706',
    bg: '#170a10',
    surface: '#221018',
    text: '#fdf2f8',
    textMuted: '#d19cb6',
    border: 'rgba(249, 168, 212, 0.18)',
    lightBg: '#fdf2f8',
    lightSurface: '#ffffff',
    lightText: '#500724',
    lightTextMuted: '#8f4062',
    lightBorder: 'rgba(219, 39, 119, 0.16)',
  },
  {
    id: 'amber',
    nameFa: 'کهربا',
    nameEn: 'Solar Amber',
    group: 'new',
    swatches: ['#110d06', '#1b150b', '#f59e0b', '#f97316'],
    primary: '#f59e0b',
    primary2: '#ea580c',
    chart1: '#d97706',
    chart2: '#ea580c',
    chart3: '#059669',
    chart4: '#2563eb',
    bg: '#110d06',
    surface: '#1b150b',
    text: '#fef9ec',
    textMuted: '#c8b282',
    border: 'rgba(251, 191, 36, 0.18)',
    lightBg: '#fef9ec',
    lightSurface: '#ffffff',
    lightText: '#451a03',
    lightTextMuted: '#85581b',
    lightBorder: 'rgba(217, 119, 6, 0.18)',
  },
  {
    id: 'obsidian',
    nameFa: 'ابسیدین',
    nameEn: 'Obsidian',
    group: 'new',
    swatches: ['#050507', '#0c0c10', '#38bdf8', '#818cf8'],
    primary: '#38bdf8',
    primary2: '#818cf8',
    chart1: '#0284c7',
    chart2: '#6366f1',
    chart3: '#059669',
    chart4: '#d97706',
    bg: '#050507',
    surface: '#0c0c10',
    text: '#f4f4f6',
    textMuted: '#8f90a0',
    border: 'rgba(255, 255, 255, 0.14)',
    lightBg: '#f4f4f7',
    lightSurface: '#ffffff',
    lightText: '#09090b',
    lightTextMuted: '#52525b',
    lightBorder: 'rgba(9, 9, 11, 0.13)',
  },
  {
    id: 'sakura',
    nameFa: 'ساکورا',
    nameEn: 'Sakura Dusk',
    group: 'new',
    isLight: true,
    swatches: ['#faf3f6', '#ffffff', '#db2777', '#9333ea'],
    primary: '#db2777',
    primary2: '#9333ea',
    chart1: '#db2777',
    chart2: '#9333ea',
    chart3: '#059669',
    chart4: '#f97316',
    bg: '#160b12',
    surface: '#21121b',
    text: '#fdf2f8',
    textMuted: '#cf9cb5',
    border: 'rgba(244, 114, 182, 0.2)',
    lightBg: '#faf3f6',
    lightSurface: '#ffffff',
    lightText: '#341022',
    lightTextMuted: '#7a455d',
    lightBorder: 'rgba(190, 24, 93, 0.14)',
  },
  {
    id: 'mint',
    nameFa: 'نعنایی',
    nameEn: 'Arctic Mint',
    group: 'new',
    isLight: true,
    swatches: ['#eef7f5', '#ffffff', '#0d9488', '#0284c7'],
    primary: '#0d9488',
    primary2: '#0284c7',
    chart1: '#0d9488',
    chart2: '#0284c7',
    chart3: '#10b981',
    chart4: '#f59e0b',
    bg: '#071413',
    surface: '#0e201e',
    text: '#e6faf7',
    textMuted: '#7dbbb4',
    border: 'rgba(45, 212, 191, 0.2)',
    lightBg: '#eef7f5',
    lightSurface: '#ffffff',
    lightText: '#0c2c29',
    lightTextMuted: '#3e6964',
    lightBorder: 'rgba(15, 118, 110, 0.15)',
  },
  {
    id: 'bronze',
    nameFa: 'برنزی',
    nameEn: 'Bronze',
    group: 'new',
    swatches: ['#120e0b', '#1b1612', '#d97706', '#b45309'],
    primary: '#d97706',
    primary2: '#b45309',
    chart1: '#b45309',
    chart2: '#d97706',
    chart3: '#0d9488',
    chart4: '#e11d48',
    bg: '#120e0b',
    surface: '#1b1612',
    text: '#f3ece4',
    textMuted: '#b09d8b',
    border: 'rgba(217, 179, 140, 0.16)',
    lightBg: '#f6f1eb',
    lightSurface: '#ffffff',
    lightText: '#2c1e14',
    lightTextMuted: '#6d5544',
    lightBorder: 'rgba(180, 83, 9, 0.16)',
  },
  {
    id: 'crimson',
    nameFa: 'زرشکی',
    nameEn: 'Crimson',
    group: 'new',
    swatches: ['#0f0708', '#180c0e', '#ef4444', '#f97316'],
    primary: '#ef4444',
    primary2: '#f97316',
    chart1: '#dc2626',
    chart2: '#ea580c',
    chart3: '#d97706',
    chart4: '#0284c7',
    bg: '#0f0708',
    surface: '#180c0e',
    text: '#fef2f2',
    textMuted: '#c99499',
    border: 'rgba(248, 113, 113, 0.18)',
    lightBg: '#fef2f2',
    lightSurface: '#ffffff',
    lightText: '#450a0a',
    lightTextMuted: '#88393e',
    lightBorder: 'rgba(220, 38, 38, 0.16)',
  },
  {
    id: 'monochrome',
    nameFa: 'تک‌رنگ',
    nameEn: 'Slate Mono',
    group: 'new',
    isLight: true,
    swatches: ['#f4f5f7', '#ffffff', '#111827', '#475569'],
    primary: '#111827',
    primary2: '#475569',
    chart1: '#1e293b',
    chart2: '#64748b',
    chart3: '#059669',
    chart4: '#d97706',
    bg: '#0b0e14',
    surface: '#131720',
    text: '#f1f5f9',
    textMuted: '#94a3b8',
    border: 'rgba(226, 232, 240, 0.14)',
    lightBg: '#f4f5f7',
    lightSurface: '#ffffff',
    lightText: '#0f172a',
    lightTextMuted: '#526074',
    lightBorder: 'rgba(15, 23, 42, 0.12)',
  },
];

export function getThemeById(id: string): ThemeDefinition {
  return THEMES.find((t) => t.id === id) || THEMES.find((t) => t.id === 'aurora')!;
}

/**
 * Returns theme colors tuned accurately for the ACTIVE view's independent mode (light or dark).
 */
export function getEffectiveTheme(id: string, mode: ColorMode): ThemeDefinition {
  const base = getThemeById(id);
  const isLight = mode === 'light';
  return {
    ...base,
    isLight,
    bg: isLight ? base.lightBg : base.bg,
    surface: isLight ? base.lightSurface : base.surface,
    text: isLight ? base.lightText : base.text,
    textMuted: isLight ? base.lightTextMuted : base.textMuted,
    border: isLight ? base.lightBorder : base.border,
  };
}

/**
 * Applies synced theme ID + the ACTIVE view's independent light/dark mode.
 * Does NOT overwrite the other view's light/dark mode!
 */
export function applyThemeAndModeToDocument(themeId: string, mode: ColorMode) {
  const theme = getThemeById(themeId);
  const root = document.documentElement;
  root.setAttribute('data-theme', theme.id);
  root.classList.toggle('dark', mode === 'dark');
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  } catch {
    // ignore storage errors
  }
}

export function readInitialTheme(): string {
  try {
    const urlTheme = new URLSearchParams(window.location.search).get('theme');
    if (urlTheme && THEMES.some((t) => t.id === urlTheme)) return urlTheme;
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES.some((t) => t.id === saved)) return saved;
  } catch {
    // ignore
  }
  return 'aurora';
}

export function readInitialMode(storageKey: string, fallback: ColorMode = 'dark'): ColorMode {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  return fallback;
}

export function saveMode(storageKey: string, mode: ColorMode) {
  try {
    localStorage.setItem(storageKey, mode);
  } catch {
    // ignore
  }
}
