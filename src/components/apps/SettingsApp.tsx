import { RotateCcw } from 'lucide-react';
import { DEFAULT_PRINTERS } from '../../data/storage';
import type { DesktopSettings } from '../../types/os';

interface SettingsAppProps {
  settings: DesktopSettings;
  estimatedIsoMb: number;
  onUpdateSettings: (next: DesktopSettings) => void;
  onResetDesktop: () => void;
}

const WALLPAPER_OPTIONS: {
  id: DesktopSettings['wallpaper'];
  label: string;
  previewStyle: string;
  imageSrc?: string;
}[] = [
  {
    id: 'light-glass',
    label: 'زجاج وسام النهاري',
    previewStyle: 'bg-slate-100',
    imageSrc: '/src/assets/images/nasma_wallpaper_light_1798725344033.jpg',
  },
  {
    id: 'dark-lotus',
    label: 'زهرة الزجاج الداكنة',
    previewStyle: 'bg-slate-900',
    imageSrc: '/src/assets/images/nasma_wallpaper_dark_1798725344639.jpg',
  },
  {
    id: 'slate-horizon',
    label: 'أفق أزرق هادئ',
    previewStyle: 'bg-gradient-to-br from-slate-800 via-blue-950 to-slate-900',
  },
  {
    id: 'pearl-mist',
    label: 'ضباب لؤلؤي فاتح',
    previewStyle: 'bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200',
  },
];

export function SettingsApp({
  settings,
  estimatedIsoMb,
  onUpdateSettings,
  onResetDesktop,
}: SettingsAppProps) {
  return (
    <div className="os-scroll h-full overflow-y-auto bg-slate-50 p-6 dark:bg-[#0b1220]">
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">إعدادات النظام</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            تخصيص المظهر والخلفية والطابعة الافتراضية لسطح مكتب نظام وسام.
          </p>
        </div>

        {/* Theme */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">المظهر</h3>
          <div className="flex items-center gap-2 rounded-lg bg-slate-100 p-1 w-fit dark:bg-slate-800">
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  theme: 'light',
                  wallpaper:
                    settings.wallpaper === 'dark-lotus' ? 'light-glass' : settings.wallpaper,
                })
              }
              className={`rounded-md px-4 py-1.5 text-xs font-medium transition-colors ${
                settings.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              الوضع النهاري
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  theme: 'dark',
                  wallpaper:
                    settings.wallpaper === 'light-glass' ? 'dark-lotus' : settings.wallpaper,
                })
              }
              className={`rounded-md px-4 py-1.5 text-xs font-medium transition-colors ${
                settings.theme === 'dark'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              الوضع الداكن
            </button>
          </div>
        </section>

        {/* Wallpaper */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            خلفية سطح المكتب
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {WALLPAPER_OPTIONS.map((wp) => {
              const active = settings.wallpaper === wp.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, wallpaper: wp.id })}
                  className={`overflow-hidden rounded-lg border text-right transition-colors ${
                    active
                      ? 'border-blue-600 ring-2 ring-blue-600/25'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <div className={`relative h-16 w-full ${wp.previewStyle}`}>
                    {wp.imageSrc && (
                      <img
                        src={wp.imageSrc}
                        alt={wp.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="px-2 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200">
                    {wp.label}
                  </div>
                </button>
              );
            })}
          </div>

          <label className="mt-4 flex cursor-pointer items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
              إظهار أيقونات سطح المكتب
            </span>
            <input
              type="checkbox"
              checked={settings.showDesktopIcons}
              onChange={(e) =>
                onUpdateSettings({ ...settings, showDesktopIcons: e.target.checked })
              }
              className="h-4 w-4 rounded accent-blue-600"
            />
          </label>
        </section>

        {/* Printer */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            الطابعة الافتراضية
          </h3>
          <select
            value={settings.defaultPrinterId}
            onChange={(e) =>
              onUpdateSettings({ ...settings, defaultPrinterId: e.target.value })
            }
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {DEFAULT_PRINTERS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.driver})
              </option>
            ))}
          </select>
        </section>

        {/* About & Reset */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-600 dark:text-slate-400">
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                وسام — بيئة المكتب الخفيف
              </div>
              <div className="tabular-nums mt-0.5">
                حجم النسخة المخصصة: {estimatedIsoMb} / 500 ميغا · جميع ملفاتك محفوظة محلياً على جهازك
              </div>
            </div>

            <button
              type="button"
              onClick={onResetDesktop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              إعادة ضبط البيانات
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
