import React from 'react';
import { Check, Palette, Sparkles } from 'lucide-react';
import { THEMES, ThemeDefinition } from '../data/themes';
import { Modal } from './Modal';

interface ThemePickerModalProps {
  open: boolean;
  onClose: () => void;
  activeThemeId: string;
  onSelectTheme: (id: string) => void;
  isFa: boolean;
}

export function ThemePickerModal({
  open,
  onClose,
  activeThemeId,
  onSelectTheme,
  isFa,
}: ThemePickerModalProps) {
  const groups: { key: ThemeDefinition['group']; titleFa: string; titleEn: string; descFa: string; descEn: string }[] = [
    {
      key: 'glass',
      titleFa: 'تم‌های شیشه‌ای (جدید در ۴.۰.۰)',
      titleEn: 'Glassmorphic Themes (New in v4.0.0)',
      descFa: 'شفافیت واقعی با محوشدگی پس‌زمینه و هماهنگی کامل در پنل و ساب',
      descEn: 'True frosted glass blur synced across Panel and Subscription portal',
    },
    {
      key: 'new',
      titleFa: '۱۵ تم جدید نسخه ۴.۰.۰',
      titleEn: '15 New v4.0.0 Themes',
      descFa: 'طراحی‌شده برای نمودارهای خطی، کارت کاربران و صفحه ساب',
      descEn: 'Tuned for high-contrast line charts, user cards, and sub portal',
    },
    {
      key: 'original',
      titleFa: 'تم‌های کلاسیک Mgnos',
      titleEn: 'Classic Mgnos Themes',
      descFa: 'پنج تم پایه نسخه ۳ به همراه رنگ‌بندی نمودارها',
      descEn: 'Original 5 themes upgraded with coordinated chart palettes',
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidth="max-w-3xl"
      title={isFa ? 'انتخاب تم پنل و ساب (۲۲ تم یکپارچه)' : 'Panel & Subscription Themes (22 Synced)'}
      subtitle={
        isFa
          ? 'با تغییر تم در این بخش، فقط پالت رنگی بین پنل و ساب همگام می‌شود؛ حالت تاریک یا روشن هر کدام کاملاً مستقل است.'
          : 'Only the color theme syncs between Panel and Subscription portal; Light/Dark mode stays independent on each.'
      }
    >
      <div className="space-y-6">
        {groups.map((group) => {
          const items = THEMES.filter((t) => t.group === group.key);
          return (
            <section key={group.key}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <h4 className="flex items-center gap-1.5 text-sm font-bold" style={{ color: 'var(--text)' }}>
                    {group.key === 'glass' ? (
                      <Sparkles className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                    ) : (
                      <Palette className="h-4 w-4" style={{ color: 'var(--primary)' }} />
                    )}
                    {isFa ? group.titleFa : group.titleEn}
                  </h4>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {isFa ? group.descFa : group.descEn}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                {items.map((t) => {
                  const selected = t.id === activeThemeId;
                  return (
                    <button
                      key={t.id}
                      onClick={() => onSelectTheme(t.id)}
                      className="flex flex-col gap-2.5 rounded-xl border p-3 text-start transition-transform hover:-translate-y-0.5 cursor-pointer"
                      style={{
                        background: selected ? 'var(--surface-alt)' : 'var(--surface-inset)',
                        borderColor: selected ? 'var(--primary)' : 'var(--border)',
                        boxShadow: selected ? '0 0 0 1px var(--primary)' : 'none',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold" style={{ color: 'var(--text)' }}>
                          {isFa ? t.nameFa : t.nameEn}
                        </span>
                        {selected && (
                          <span
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                            style={{ background: 'var(--primary)', color: 'var(--on-primary)' }}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {t.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-4 flex-1 rounded-md border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                        <span className="font-mono">{t.id}</span>
                        <span>{t.isLight ? (isFa ? 'روشن' : 'Light') : isFa ? 'تاریک' : 'Dark'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </Modal>
  );
}
