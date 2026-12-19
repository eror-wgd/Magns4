export type UserStatus = 'active' | 'paused' | 'expired' | 'exhausted';

export interface PanelUser {
  id: string;
  name: string;
  uuid: string;
  usedGb: number;
  limitGb: number;
  dailyUsedGb: number;
  dailyLimitGb: number;
  expiryDays: number | null; // null = unlimited (∞)
  status: UserStatus;
  activeConfigs: number;
  lastSeen: string;
  protocol: 'VLESS + Trojan' | 'VLESS' | 'Trojan';
  sparkline: { t: string; gb: number }[];
  configUsage: {
    config: string;
    region: string;
    flag: string;
    protocol: 'VLESS' | 'Trojan';
    usedGb: number;
    latencyMs: number;
    uri: string;
  }[];
  timeline7d: {
    day: string;
    vlessWs: number;
    trojanTls: number;
    vlessEch: number;
    fragment: number;
  }[];
  timeline24h: {
    hour: string;
    vlessWs: number;
    trojanTls: number;
    vlessEch: number;
    fragment: number;
  }[];
}

export interface RelayNode {
  id: string;
  country: string;
  flag: string;
  city: string;
  endpoint: string;
  latencyMs: number;
  uptime: number;
  status: 'healthy' | 'degraded' | 'quarantine';
  loadPct: number;
  aiSafe: boolean;
  trafficGb: number;
  history: { t: string; ms: number; err: number }[];
}

export interface PanelLog {
  id: string;
  time: string;
  level: 'info' | 'warn' | 'error' | 'ok';
  module: 'tunnel' | 'relays' | 'telegram' | 'subs' | 'd1';
  messageFa: string;
  messageEn: string;
}

export const INITIAL_USERS: PanelUser[] = [
  {
    id: 'u-1',
    name: 'آرش کریمی',
    uuid: '9f4a21c8-7d13-4b88-9a10-5a700a8b',
    usedGb: 38.4,
    limitGb: 56.0,
    dailyUsedGb: 2.1,
    dailyLimitGb: 6.0,
    expiryDays: 24,
    status: 'active',
    activeConfigs: 8,
    lastSeen: '۲ دقیقه پیش',
    protocol: 'VLESS + Trojan',
    sparkline: [
      { t: '00', gb: 0.42 },
      { t: '04', gb: 0.25 },
      { t: '08', gb: 0.78 },
      { t: '12', gb: 1.42 },
      { t: '16', gb: 1.18 },
      { t: '20', gb: 1.85 },
      { t: '22', gb: 1.32 },
      { t: '24', gb: 0.96 },
    ],
    configUsage: [
      { config: 'DE · Frankfurt WS-TLS', region: 'Germany', flag: '🇩🇪', protocol: 'VLESS', usedGb: 14.2, latencyMs: 68, uri: 'vless://9f4a21c8-7d13-4b88-9a10-5a700a8b@edge.mgnos.workers.dev:443?encryption=none&security=tls&type=ws#DE-Frankfurt' },
      { config: 'NL · Amsterdam ECH', region: 'Netherlands', flag: '🇳🇱', protocol: 'VLESS', usedGb: 9.8, latencyMs: 74, uri: 'vless://9f4a21c8-7d13-4b88-9a10-5a700a8b@nl.mgnos.workers.dev:443?encryption=none&security=tls&type=ws&ech=1#NL-Amsterdam' },
      { config: 'FI · Helsinki Trojan', region: 'Finland', flag: '🇫🇮', protocol: 'Trojan', usedGb: 6.9, latencyMs: 82, uri: 'trojan://9f4a21c8-7d13-4b88-9a10-5a700a8b@fi.mgnos.workers.dev:443?security=tls&type=ws#FI-Helsinki' },
      { config: 'US · Ashburn AI-Safe', region: 'USA', flag: '🇺🇸', protocol: 'VLESS', usedGb: 4.5, latencyMs: 128, uri: 'vless://9f4a21c8-7d13-4b88-9a10-5a700a8b@us.mgnos.workers.dev:443?security=tls&type=ws#US-Ashburn' },
      { config: 'GB · London Fragment', region: 'UK', flag: '🇬🇧', protocol: 'Trojan', usedGb: 3.0, latencyMs: 89, uri: 'trojan://9f4a21c8-7d13-4b88-9a10-5a700a8b@uk.mgnos.workers.dev:443?security=tls&type=ws#GB-London' },
    ],
    timeline7d: [
      { day: 'شنبه', vlessWs: 2.4, trojanTls: 1.1, vlessEch: 1.4, fragment: 0.7 },
      { day: 'یکشنبه', vlessWs: 2.8, trojanTls: 1.4, vlessEch: 1.1, fragment: 0.9 },
      { day: 'دوشنبه', vlessWs: 1.9, trojanTls: 0.8, vlessEch: 1.6, fragment: 0.5 },
      { day: 'سه‌شنبه', vlessWs: 3.2, trojanTls: 1.5, vlessEch: 2.0, fragment: 1.1 },
      { day: 'چهارشنبه', vlessWs: 2.7, trojanTls: 1.3, vlessEch: 1.8, fragment: 0.8 },
      { day: 'پنجشنبه', vlessWs: 3.6, trojanTls: 1.9, vlessEch: 2.2, fragment: 1.3 },
      { day: 'جمعه', vlessWs: 2.9, trojanTls: 1.2, vlessEch: 1.7, fragment: 1.0 },
    ],
    timeline24h: [
      { hour: '00:00', vlessWs: 0.14, trojanTls: 0.08, vlessEch: 0.09, fragment: 0.04 },
      { hour: '03:00', vlessWs: 0.09, trojanTls: 0.05, vlessEch: 0.06, fragment: 0.02 },
      { hour: '06:00', vlessWs: 0.18, trojanTls: 0.09, vlessEch: 0.12, fragment: 0.05 },
      { hour: '09:00', vlessWs: 0.42, trojanTls: 0.21, vlessEch: 0.28, fragment: 0.12 },
      { hour: '12:00', vlessWs: 0.58, trojanTls: 0.29, vlessEch: 0.36, fragment: 0.18 },
      { hour: '15:00', vlessWs: 0.49, trojanTls: 0.24, vlessEch: 0.31, fragment: 0.15 },
      { hour: '18:00', vlessWs: 0.67, trojanTls: 0.34, vlessEch: 0.41, fragment: 0.21 },
      { hour: '21:00', vlessWs: 0.74, trojanTls: 0.39, vlessEch: 0.45, fragment: 0.24 },
      { hour: '23:00', vlessWs: 0.51, trojanTls: 0.25, vlessEch: 0.30, fragment: 0.14 },
    ],
  },
  {
    id: 'u-2',
    name: 'سارا محمدی',
    uuid: '4d20c91e-1a55-4f21-b120-8c341f92',
    usedGb: 14.8,
    limitGb: 40.0,
    dailyUsedGb: 0.85,
    dailyLimitGb: 4.0,
    expiryDays: null,
    status: 'active',
    activeConfigs: 6,
    lastSeen: '۱۴ دقیقه پیش',
    protocol: 'VLESS',
    sparkline: [
      { t: '00', gb: 0.15 },
      { t: '04', gb: 0.12 },
      { t: '08', gb: 0.34 },
      { t: '12', gb: 0.58 },
      { t: '16', gb: 0.62 },
      { t: '20', gb: 0.48 },
      { t: '22', gb: 0.71 },
      { t: '24', gb: 0.55 },
    ],
    configUsage: [
      { config: 'NL · Amsterdam ECH', region: 'Netherlands', flag: '🇳🇱', protocol: 'VLESS', usedGb: 6.4, latencyMs: 72, uri: 'vless://4d20c91e-1a55-4f21-b120-8c341f92@nl.mgnos.workers.dev:443#NL-Amsterdam' },
      { config: 'DE · Frankfurt WS-TLS', region: 'Germany', flag: '🇩🇪', protocol: 'VLESS', usedGb: 5.2, latencyMs: 65, uri: 'vless://4d20c91e-1a55-4f21-b120-8c341f92@de.mgnos.workers.dev:443#DE-Frankfurt' },
      { config: 'SG · Singapore Edge', region: 'Singapore', flag: '🇸🇬', protocol: 'VLESS', usedGb: 3.2, latencyMs: 142, uri: 'vless://4d20c91e-1a55-4f21-b120-8c341f92@sg.mgnos.workers.dev:443#SG-Singapore' },
    ],
    timeline7d: [
      { day: 'شنبه', vlessWs: 1.1, trojanTls: 0.4, vlessEch: 0.8, fragment: 0.3 },
      { day: 'یکشنبه', vlessWs: 1.3, trojanTls: 0.3, vlessEch: 0.9, fragment: 0.2 },
      { day: 'دوشنبه', vlessWs: 0.9, trojanTls: 0.2, vlessEch: 0.6, fragment: 0.4 },
      { day: 'سه‌شنبه', vlessWs: 1.5, trojanTls: 0.5, vlessEch: 1.0, fragment: 0.3 },
      { day: 'چهارشنبه', vlessWs: 1.2, trojanTls: 0.4, vlessEch: 0.7, fragment: 0.2 },
      { day: 'پنجشنبه', vlessWs: 1.7, trojanTls: 0.6, vlessEch: 1.1, fragment: 0.5 },
      { day: 'جمعه', vlessWs: 1.4, trojanTls: 0.4, vlessEch: 0.9, fragment: 0.3 },
    ],
    timeline24h: [
      { hour: '00:00', vlessWs: 0.08, trojanTls: 0.02, vlessEch: 0.04, fragment: 0.02 },
      { hour: '06:00', vlessWs: 0.11, trojanTls: 0.04, vlessEch: 0.07, fragment: 0.03 },
      { hour: '12:00', vlessWs: 0.28, trojanTls: 0.09, vlessEch: 0.17, fragment: 0.08 },
      { hour: '18:00', vlessWs: 0.35, trojanTls: 0.11, vlessEch: 0.22, fragment: 0.10 },
      { hour: '23:00', vlessWs: 0.21, trojanTls: 0.07, vlessEch: 0.14, fragment: 0.06 },
    ],
  },
  {
    id: 'u-3',
    name: 'مهدی رضایی',
    uuid: '7a11e402-98c1-44d0-8200-1e4a9b77',
    usedGb: 0.0,
    limitGb: 56.0,
    dailyUsedGb: 0.0,
    dailyLimitGb: 5.0,
    expiryDays: null,
    status: 'active',
    activeConfigs: 8,
    lastSeen: 'تازه ساخته‌شده',
    protocol: 'VLESS + Trojan',
    sparkline: [
      { t: '00', gb: 0.08 },
      { t: '04', gb: 0.05 },
      { t: '08', gb: 0.09 },
      { t: '12', gb: 0.07 },
      { t: '16', gb: 0.11 },
      { t: '20', gb: 0.08 },
      { t: '22', gb: 0.09 },
      { t: '24', gb: 0.06 },
    ],
    configUsage: [
      { config: 'DE · Frankfurt WS-TLS', region: 'Germany', flag: '🇩🇪', protocol: 'VLESS', usedGb: 0.0, latencyMs: 67, uri: 'vless://7a11e402-98c1-44d0-8200-1e4a9b77@de.mgnos.workers.dev:443#DE-Frankfurt' },
      { config: 'NL · Amsterdam ECH', region: 'Netherlands', flag: '🇳🇱', protocol: 'VLESS', usedGb: 0.0, latencyMs: 75, uri: 'vless://7a11e402-98c1-44d0-8200-1e4a9b77@nl.mgnos.workers.dev:443#NL-Amsterdam' },
    ],
    timeline7d: [
      { day: 'شنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'یکشنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'دوشنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'سه‌شنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'چهارشنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'پنجشنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'جمعه', vlessWs: 0.02, trojanTls: 0.01, vlessEch: 0, fragment: 0 },
    ],
    timeline24h: [
      { hour: '00:00', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { hour: '12:00', vlessWs: 0.01, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { hour: '23:00', vlessWs: 0.02, trojanTls: 0.01, vlessEch: 0, fragment: 0 },
    ],
  },
  {
    id: 'u-4',
    name: 'نگار حسینی',
    uuid: '2b88f19c-5e01-43ba-a710-4f99d211',
    usedGb: 47.6,
    limitGb: 50.0,
    dailyUsedGb: 3.9,
    dailyLimitGb: 4.0,
    expiryDays: 3,
    status: 'active',
    activeConfigs: 5,
    lastSeen: 'هم‌اکنون آنلاین',
    protocol: 'Trojan',
    sparkline: [
      { t: '00', gb: 1.2 },
      { t: '04', gb: 1.8 },
      { t: '08', gb: 2.1 },
      { t: '12', gb: 2.9 },
      { t: '16', gb: 3.4 },
      { t: '20', gb: 3.8 },
      { t: '22', gb: 3.2 },
      { t: '24', gb: 3.9 },
    ],
    configUsage: [
      { config: 'FI · Helsinki Trojan', region: 'Finland', flag: '🇫🇮', protocol: 'Trojan', usedGb: 22.1, latencyMs: 80, uri: 'trojan://2b88f19c-5e01-43ba-a710-4f99d211@fi.mgnos.workers.dev:443#FI-Helsinki' },
      { config: 'GB · London Fragment', region: 'UK', flag: '🇬🇧', protocol: 'Trojan', usedGb: 16.3, latencyMs: 91, uri: 'trojan://2b88f19c-5e01-43ba-a710-4f99d211@uk.mgnos.workers.dev:443#GB-London' },
      { config: 'FR · Paris Edge', region: 'France', flag: '🇫🇷', protocol: 'Trojan', usedGb: 9.2, latencyMs: 86, uri: 'trojan://2b88f19c-5e01-43ba-a710-4f99d211@fr.mgnos.workers.dev:443#FR-Paris' },
    ],
    timeline7d: [
      { day: 'شنبه', vlessWs: 1.8, trojanTls: 3.2, vlessEch: 0.9, fragment: 1.2 },
      { day: 'یکشنبه', vlessWs: 2.1, trojanTls: 3.6, vlessEch: 1.0, fragment: 1.4 },
      { day: 'دوشنبه', vlessWs: 1.4, trojanTls: 2.9, vlessEch: 0.8, fragment: 1.1 },
      { day: 'سه‌شنبه', vlessWs: 2.5, trojanTls: 4.1, vlessEch: 1.3, fragment: 1.6 },
      { day: 'چهارشنبه', vlessWs: 2.2, trojanTls: 3.8, vlessEch: 1.1, fragment: 1.5 },
      { day: 'پنجشنبه', vlessWs: 2.8, trojanTls: 4.4, vlessEch: 1.4, fragment: 1.8 },
      { day: 'جمعه', vlessWs: 2.0, trojanTls: 3.5, vlessEch: 1.0, fragment: 1.3 },
    ],
    timeline24h: [
      { hour: '00:00', vlessWs: 0.18, trojanTls: 0.36, vlessEch: 0.12, fragment: 0.14 },
      { hour: '06:00', vlessWs: 0.25, trojanTls: 0.44, vlessEch: 0.16, fragment: 0.19 },
      { hour: '12:00', vlessWs: 0.42, trojanTls: 0.82, vlessEch: 0.28, fragment: 0.35 },
      { hour: '18:00', vlessWs: 0.56, trojanTls: 0.98, vlessEch: 0.34, fragment: 0.41 },
      { hour: '23:00', vlessWs: 0.48, trojanTls: 0.91, vlessEch: 0.30, fragment: 0.38 },
    ],
  },
  {
    id: 'u-5',
    name: 'امیرحسین نادری',
    uuid: 'c5391d44-6b20-4d9f-91c2-3b17e640',
    usedGb: 22.1,
    limitGb: 80.0,
    dailyUsedGb: 0.0,
    dailyLimitGb: 8.0,
    expiryDays: 42,
    status: 'paused',
    activeConfigs: 8,
    lastSeen: '۳ روز پیش',
    protocol: 'VLESS + Trojan',
    sparkline: [
      { t: '00', gb: 0.8 },
      { t: '04', gb: 0.6 },
      { t: '08', gb: 0.4 },
      { t: '12', gb: 0.15 },
      { t: '16', gb: 0.0 },
      { t: '20', gb: 0.0 },
      { t: '22', gb: 0.0 },
      { t: '24', gb: 0.0 },
    ],
    configUsage: [
      { config: 'DE · Frankfurt WS-TLS', region: 'Germany', flag: '🇩🇪', protocol: 'VLESS', usedGb: 12.6, latencyMs: 70, uri: 'vless://c5391d44-6b20-4d9f-91c2-3b17e640@de.mgnos.workers.dev:443#DE-Frankfurt' },
      { config: 'JP · Tokyo Edge', region: 'Japan', flag: '🇯🇵', protocol: 'Trojan', usedGb: 9.5, latencyMs: 162, uri: 'trojan://c5391d44-6b20-4d9f-91c2-3b17e640@jp.mgnos.workers.dev:443#JP-Tokyo' },
    ],
    timeline7d: [
      { day: 'شنبه', vlessWs: 1.9, trojanTls: 1.2, vlessEch: 0.8, fragment: 0.4 },
      { day: 'یکشنبه', vlessWs: 1.4, trojanTls: 0.9, vlessEch: 0.5, fragment: 0.3 },
      { day: 'دوشنبه', vlessWs: 0.8, trojanTls: 0.4, vlessEch: 0.2, fragment: 0.1 },
      { day: 'سه‌شنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'چهارشنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'پنجشنبه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { day: 'جمعه', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
    ],
    timeline24h: [
      { hour: '00:00', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { hour: '12:00', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
      { hour: '23:00', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
    ],
  },
  {
    id: 'u-6',
    name: 'الهام کاظمی',
    uuid: 'e81f05a9-2c71-40ef-9f12-7c82a015',
    usedGb: 30.0,
    limitGb: 30.0,
    dailyUsedGb: 2.5,
    dailyLimitGb: 2.5,
    expiryDays: 11,
    status: 'exhausted',
    activeConfigs: 4,
    lastSeen: '۴۵ دقیقه پیش',
    protocol: 'VLESS',
    sparkline: [
      { t: '00', gb: 1.4 },
      { t: '04', gb: 1.9 },
      { t: '08', gb: 2.4 },
      { t: '12', gb: 2.6 },
      { t: '16', gb: 2.1 },
      { t: '20', gb: 1.7 },
      { t: '22', gb: 0.9 },
      { t: '24', gb: 0.2 },
    ],
    configUsage: [
      { config: 'NL · Amsterdam ECH', region: 'Netherlands', flag: '🇳🇱', protocol: 'VLESS', usedGb: 18.2, latencyMs: 74, uri: 'vless://e81f05a9-2c71-40ef-9f12-7c82a015@nl.mgnos.workers.dev:443#NL-Amsterdam' },
      { config: 'US · Ashburn AI-Safe', region: 'USA', flag: '🇺🇸', protocol: 'VLESS', usedGb: 11.8, latencyMs: 132, uri: 'vless://e81f05a9-2c71-40ef-9f12-7c82a015@us.mgnos.workers.dev:443#US-Ashburn' },
    ],
    timeline7d: [
      { day: 'شنبه', vlessWs: 2.2, trojanTls: 0.4, vlessEch: 1.4, fragment: 0.6 },
      { day: 'یکشنبه', vlessWs: 2.6, trojanTls: 0.5, vlessEch: 1.7, fragment: 0.8 },
      { day: 'دوشنبه', vlessWs: 2.4, trojanTls: 0.3, vlessEch: 1.5, fragment: 0.7 },
      { day: 'سه‌شنبه', vlessWs: 3.0, trojanTls: 0.6, vlessEch: 1.9, fragment: 0.9 },
      { day: 'چهارشنبه', vlessWs: 2.1, trojanTls: 0.4, vlessEch: 1.3, fragment: 0.5 },
      { day: 'پنجشنبه', vlessWs: 1.5, trojanTls: 0.2, vlessEch: 0.9, fragment: 0.3 },
      { day: 'جمعه', vlessWs: 0.3, trojanTls: 0.1, vlessEch: 0.1, fragment: 0.1 },
    ],
    timeline24h: [
      { hour: '00:00', vlessWs: 0.42, trojanTls: 0.08, vlessEch: 0.22, fragment: 0.09 },
      { hour: '06:00', vlessWs: 0.38, trojanTls: 0.05, vlessEch: 0.18, fragment: 0.06 },
      { hour: '12:00', vlessWs: 0.21, trojanTls: 0.02, vlessEch: 0.11, fragment: 0.03 },
      { hour: '18:00', vlessWs: 0.06, trojanTls: 0, vlessEch: 0.02, fragment: 0.01 },
      { hour: '23:00', vlessWs: 0, trojanTls: 0, vlessEch: 0, fragment: 0 },
    ],
  },
];

export const PANEL_TRAFFIC_SERIES = [
  { time: '00:00', vless: 24.5, trojan: 14.2, ech: 11.4, connections: 112 },
  { time: '02:00', vless: 18.2, trojan: 10.6, ech: 9.2, connections: 86 },
  { time: '04:00', vless: 14.8, trojan: 8.9, ech: 7.5, connections: 64 },
  { time: '06:00', vless: 21.4, trojan: 12.1, ech: 10.8, connections: 98 },
  { time: '08:00', vless: 38.6, trojan: 22.4, ech: 19.6, connections: 164 },
  { time: '10:00', vless: 52.3, trojan: 29.8, ech: 25.1, connections: 218 },
  { time: '12:00', vless: 68.9, trojan: 38.4, ech: 31.8, connections: 274 },
  { time: '14:00', vless: 61.2, trojan: 34.9, ech: 28.4, connections: 251 },
  { time: '16:00', vless: 74.6, trojan: 42.1, ech: 35.6, connections: 296 },
  { time: '18:00', vless: 89.4, trojan: 49.5, ech: 41.2, connections: 348 },
  { time: '20:00', vless: 96.2, trojan: 53.8, ech: 46.9, connections: 382 },
  { time: '22:00', vless: 82.7, trojan: 46.1, ech: 39.4, connections: 324 },
];

export const RELAYS: RelayNode[] = [
  {
    id: 'r-de',
    country: 'آلمان',
    flag: '🇩🇪',
    city: 'Frankfurt',
    endpoint: 'fra-01.edge-relay.net:443',
    latencyMs: 68,
    uptime: 99.94,
    status: 'healthy',
    loadPct: 48,
    aiSafe: true,
    trafficGb: 412.6,
    history: [
      { t: '1', ms: 66, err: 0 }, { t: '2', ms: 71, err: 0 }, { t: '3', ms: 64, err: 0 },
      { t: '4', ms: 74, err: 1 }, { t: '5', ms: 69, err: 0 }, { t: '6', ms: 67, err: 0 }, { t: '7', ms: 68, err: 0 },
    ],
  },
  {
    id: 'r-nl',
    country: 'هلند',
    flag: '🇳🇱',
    city: 'Amsterdam',
    endpoint: 'ams-02.edge-relay.net:443',
    latencyMs: 74,
    uptime: 99.88,
    status: 'healthy',
    loadPct: 62,
    aiSafe: true,
    trafficGb: 358.2,
    history: [
      { t: '1', ms: 78, err: 0 }, { t: '2', ms: 75, err: 0 }, { t: '3', ms: 72, err: 0 },
      { t: '4', ms: 81, err: 0 }, { t: '5', ms: 76, err: 0 }, { t: '6', ms: 73, err: 0 }, { t: '7', ms: 74, err: 0 },
    ],
  },
  {
    id: 'r-fi',
    country: 'فنلاند',
    flag: '🇫🇮',
    city: 'Helsinki',
    endpoint: 'hel-01.edge-relay.net:443',
    latencyMs: 82,
    uptime: 99.72,
    status: 'healthy',
    loadPct: 39,
    aiSafe: false,
    trafficGb: 214.9,
    history: [
      { t: '1', ms: 86, err: 0 }, { t: '2', ms: 84, err: 0 }, { t: '3', ms: 80, err: 0 },
      { t: '4', ms: 90, err: 1 }, { t: '5', ms: 85, err: 0 }, { t: '6', ms: 83, err: 0 }, { t: '7', ms: 82, err: 0 },
    ],
  },
  {
    id: 'r-us',
    country: 'آمریکا',
    flag: '🇺🇸',
    city: 'Ashburn',
    endpoint: 'iad-04.edge-relay.net:443',
    latencyMs: 128,
    uptime: 99.15,
    status: 'degraded',
    loadPct: 74,
    aiSafe: true,
    trafficGb: 186.4,
    history: [
      { t: '1', ms: 118, err: 0 }, { t: '2', ms: 126, err: 1 }, { t: '3', ms: 145, err: 2 },
      { t: '4', ms: 134, err: 1 }, { t: '5', ms: 129, err: 0 }, { t: '6', ms: 131, err: 1 }, { t: '7', ms: 128, err: 0 },
    ],
  },
  {
    id: 'r-sg',
    country: 'سنگاپور',
    flag: '🇸🇬',
    city: 'Singapore',
    endpoint: 'sin-03.edge-relay.net:443',
    latencyMs: 214,
    uptime: 94.3,
    status: 'quarantine',
    loadPct: 12,
    aiSafe: false,
    trafficGb: 64.1,
    history: [
      { t: '1', ms: 148, err: 1 }, { t: '2', ms: 192, err: 3 }, { t: '3', ms: 268, err: 5 },
      { t: '4', ms: 245, err: 4 }, { t: '5', ms: 230, err: 3 }, { t: '6', ms: 220, err: 2 }, { t: '7', ms: 214, err: 2 },
    ],
  },
  {
    id: 'r-gb',
    country: 'انگلیس',
    flag: '🇬🇧',
    city: 'London',
    endpoint: 'lhr-02.edge-relay.net:443',
    latencyMs: 89,
    uptime: 99.81,
    status: 'healthy',
    loadPct: 51,
    aiSafe: true,
    trafficGb: 195.8,
    history: [
      { t: '1', ms: 92, err: 0 }, { t: '2', ms: 88, err: 0 }, { t: '3', ms: 90, err: 0 },
      { t: '4', ms: 95, err: 0 }, { t: '5', ms: 87, err: 0 }, { t: '6', ms: 91, err: 0 }, { t: '7', ms: 89, err: 0 },
    ],
  },
];

export const LOG_SERIES = [
  { bucket: '00:00', ok: 124, info: 38, warn: 6, error: 1 },
  { bucket: '04:00', ok: 98, info: 24, warn: 4, error: 0 },
  { bucket: '08:00', ok: 186, info: 52, warn: 11, error: 2 },
  { bucket: '12:00', ok: 264, info: 74, warn: 14, error: 3 },
  { bucket: '16:00', ok: 242, info: 68, warn: 9, error: 1 },
  { bucket: '20:00', ok: 312, info: 86, warn: 17, error: 4 },
];

export const INITIAL_LOGS: PanelLog[] = [
  { id: 'l-1', time: '22:14:08', level: 'ok', module: 'relays', messageFa: 'رله fra-01 تست عمیق TLS را با تأخیر 68ms با موفقیت گذراند.', messageEn: 'Relay fra-01 passed deep TLS probe in 68ms.' },
  { id: 'l-2', time: '22:11:42', level: 'warn', module: 'relays', messageFa: 'رله sin-03 به دلیل ۵ خطای متوالی برای ۱۵ دقیقه قرنطینه شد.', messageEn: 'Relay sin-03 quarantined for 15m after 5 consecutive errors.' },
  { id: 'l-3', time: '22:08:19', level: 'info', module: 'telegram', messageFa: 'ادمین از طریق دکمه رنگی «افزایش حجم» ۱۰ گیگابایت به آرش کریمی افزود.', messageEn: 'Admin added +10GB to Arash Karimi via colored Telegram inline button.' },
  { id: 'l-4', time: '22:04:55', level: 'ok', module: 'subs', messageFa: 'همگام‌سازی تم شیشه‌ای برای اشتراک سارا محمدی با موفقیت اعمال شد.', messageEn: 'Synced glass theme applied to Sara Mohammadi subscription link.' },
  { id: 'l-5', time: '21:58:11', level: 'error', module: 'tunnel', messageFa: 'خطای هندشیک WebSocket از IP مبدا 185.143.x.x (پروتکل VLESS).', messageEn: 'WebSocket handshake timeout from 185.143.x.x (VLESS).' },
  { id: 'l-6', time: '21:51:30', level: 'info', module: 'd1', messageFa: 'پشتیبان‌گیری خودکار جداول کاربران و مصرف در دیتابیس D1 کامل شد.', messageEn: 'Automated D1 snapshot for users & usage completed.' },
];

export const WORKER_METRICS_SERIES = [
  { time: '00:00', cpuMs: 4.2, subreq: 14, d1Ms: 2.8, memMb: 34 },
  { time: '04:00', cpuMs: 3.1, subreq: 10, d1Ms: 2.1, memMb: 31 },
  { time: '08:00', cpuMs: 6.4, subreq: 22, d1Ms: 3.9, memMb: 42 },
  { time: '12:00', cpuMs: 8.8, subreq: 31, d1Ms: 5.2, memMb: 49 },
  { time: '16:00', cpuMs: 7.9, subreq: 28, d1Ms: 4.6, memMb: 46 },
  { time: '20:00', cpuMs: 9.6, subreq: 36, d1Ms: 5.8, memMb: 54 },
  { time: '22:00', cpuMs: 7.1, subreq: 25, d1Ms: 4.1, memMb: 44 },
];

export const SYSTEM_RADAR_DATA = [
  { metric: 'سرعت TLS', score: 94, avg: 78 },
  { metric: 'پایداری رله', score: 96, avg: 82 },
  { metric: 'عبور AI', score: 91, avg: 70 },
  { metric: 'کش D1', score: 89, avg: 75 },
  { metric: 'پاسخ ساب', score: 97, avg: 84 },
  { metric: 'آپتایم', score: 99, avg: 90 },
];

export const BOT_ACTIVITY_SERIES = [
  { day: 'شنبه', commands: 142, inlineClicks: 284, alerts: 18 },
  { day: 'یکشنبه', commands: 168, inlineClicks: 319, alerts: 12 },
  { day: 'دوشنبه', commands: 154, inlineClicks: 298, alerts: 21 },
  { day: 'سه‌شنبه', commands: 212, inlineClicks: 416, alerts: 15 },
  { day: 'چهارشنبه', commands: 196, inlineClicks: 382, alerts: 9 },
  { day: 'پنجشنبه', commands: 244, inlineClicks: 492, alerts: 14 },
  { day: 'جمعه', commands: 188, inlineClicks: 364, alerts: 11 },
];

export const FORECAST_SERIES = [
  { day: 'روز ۱', actual: 18.4, forecast: 18.4, limit: 350 },
  { day: 'روز ۵', actual: 64.2, forecast: 62.0, limit: 350 },
  { day: 'روز ۱۰', actual: 118.5, forecast: 116.0, limit: 350 },
  { day: 'روز ۱۵', actual: 152.9, forecast: 158.0, limit: 350 },
  { day: 'روز ۲۰', actual: null, forecast: 214.0, limit: 350 },
  { day: 'روز ۲۵', actual: null, forecast: 268.0, limit: 350 },
  { day: 'روز ۳۰', actual: null, forecast: 318.0, limit: 350 },
];
