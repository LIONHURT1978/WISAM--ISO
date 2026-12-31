import { Moon, Printer, Sun, Volume2, Wifi, LayoutGrid } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AppId, WindowState } from '../types/os';
import { AppIcon, getAppMeta } from './AppIcon';

interface TaskbarProps {
  windows: WindowState[];
  activeWindowId: AppId | null;
  startOpen: boolean;
  theme: 'light' | 'dark';
  estimatedIsoMb: number;
  printJobCount: number;
  onToggleStart: () => void;
  onTaskbarAppClick: (id: AppId) => void;
  onToggleTheme: () => void;
  onOpenPrint: () => void;
  onOpenIsoBuilder: () => void;
}

const PINNED_APPS: AppId[] = ['iso-builder', 'word', 'sheets', 'browser', 'print', 'files'];

export function Taskbar({
  windows,
  activeWindowId,
  startOpen,
  theme,
  estimatedIsoMb,
  printJobCount,
  onToggleStart,
  onTaskbarAppClick,
  onToggleTheme,
  onOpenPrint,
  onOpenIsoBuilder,
}: TaskbarProps) {
  const [now, setNow] = useState(() => new Date());
  const [quickPanelOpen, setQuickPanelOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const timeLabel = now.toLocaleTimeString('ar-SA', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dateLabel = now.toLocaleDateString('ar-SA', {
    day: 'numeric',
    month: 'short',
  });

  // Include any open app even if not pinned (e.g. settings)
  const extraOpen = windows
    .filter((w) => w.isOpen && !PINNED_APPS.includes(w.id))
    .map((w) => w.id);
  const taskbarApps = [...PINNED_APPS, ...extraOpen];

  return (
    <>
      {quickPanelOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setQuickPanelOpen(false)}
          aria-hidden="true"
        />
      )}

      {quickPanelOpen && (
        <div className="animate-menu-pop no-print fixed bottom-15 left-3 z-50 w-72 rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-xl backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/95">
          <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              لوحة الوصول السريع
            </span>
            <span className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
              {estimatedIsoMb} ميغا
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onToggleTheme();
                setQuickPanelOpen(false);
              }}
              className="flex flex-col items-start gap-2 rounded-lg border border-slate-200/90 bg-slate-50/90 p-3 text-right transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
              <span className="text-xs font-medium text-slate-800 dark:text-slate-100">
                {theme === 'dark' ? 'الوضع النهاري' : 'الوضع الداكن'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenPrint();
                setQuickPanelOpen(false);
              }}
              className="flex flex-col items-start gap-2 rounded-lg border border-slate-200/90 bg-slate-50/90 p-3 text-right transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:hover:bg-slate-800"
            >
              <Printer className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-medium text-slate-800 dark:text-slate-100">
                الطابعات ({printJobCount})
              </span>
            </button>
          </div>

          <div className="mt-3 space-y-2 border-t border-slate-200/80 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Wifi className="h-3.5 w-3.5 text-slate-500" />
                الشبكة المحلية
              </span>
              <span className="text-slate-500 dark:text-slate-400">متصل</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Volume2 className="h-3.5 w-3.5 text-slate-500" />
                الصوت
              </span>
              <span className="tabular-nums text-slate-500 dark:text-slate-400">75%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onOpenIsoBuilder();
              setQuickPanelOpen(false);
            }}
            className="mt-3 w-full rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
          >
            فتح مُنشئ نسخة ≤ 500 ميغا
          </button>
        </div>
      )}

      <footer className="no-print fixed inset-x-0 bottom-0 z-50 flex h-[52px] items-center justify-between border-t border-slate-200/80 bg-white/82 px-3 backdrop-blur-2xl dark:border-slate-700/70 dark:bg-[#0b1220]/84">
        {/* Right side (RTL start): Size budget summary */}
        <button
          type="button"
          onClick={onOpenIsoBuilder}
          className="hidden items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 transition-colors hover:bg-slate-200/70 sm:flex dark:text-slate-200 dark:hover:bg-slate-800/80"
          title="تخصيص حجم النسخة"
        >
          <span className="font-semibold text-slate-900 dark:text-slate-100">وسام</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span
            className={`tabular-nums font-medium ${
              estimatedIsoMb <= 500
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-red-600 dark:text-red-400'
            }`}
          >
            {estimatedIsoMb} / 500 ميغا
          </span>
        </button>

        {/* Center: Start button + Pinned & open apps */}
        <nav aria-label="شريط المهام" className="mx-auto flex items-center gap-1 sm:mx-0">
          <button
            type="button"
            onClick={onToggleStart}
            aria-label="قائمة ابدأ"
            aria-expanded={startOpen}
            title="قائمة ابدأ"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-150 ${
              startOpen
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-blue-600 hover:bg-slate-200/80 dark:text-blue-400 dark:hover:bg-slate-800'
            }`}
          >
            <LayoutGrid className="h-5 w-5" />
          </button>

          <span className="mx-1 h-5 w-px bg-slate-300/80 dark:bg-slate-700" aria-hidden="true" />

          {taskbarApps.map((id) => {
            const win = windows.find((w) => w.id === id);
            const meta = getAppMeta(id);
            const isOpen = Boolean(win?.isOpen);
            const isFocused = activeWindowId === id && win?.isOpen && !win.isMinimized;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onTaskbarAppClick(id)}
                title={meta.name}
                aria-label={meta.name}
                className={`relative inline-flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-150 ${
                  isFocused
                    ? 'bg-slate-200/90 dark:bg-slate-700/90'
                    : 'hover:bg-slate-200/60 dark:hover:bg-slate-800/80'
                }`}
              >
                <AppIcon id={id} size="sm" />
                {isOpen && (
                  <span
                    className={`absolute bottom-1 h-0.5 rounded-full transition-all ${
                      isFocused ? 'w-4 bg-blue-600 dark:bg-blue-400' : 'w-1.5 bg-slate-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Left side (RTL end): System tray + clock */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setQuickPanelOpen((v) => !v)}
            className="hidden h-9 items-center gap-2 rounded-lg px-2 text-slate-700 transition-colors hover:bg-slate-200/70 md:flex dark:text-slate-200 dark:hover:bg-slate-800/80"
            title="الإعدادات السريعة"
          >
            <Wifi className="h-3.5 w-3.5" />
            <Volume2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800/80"
            title={theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل للوضع الداكن'}
            aria-label={theme === 'dark' ? 'التبديل للوضع النهاري' : 'التبديل للوضع الداكن'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setQuickPanelOpen((v) => !v)}
            className="flex flex-col items-end rounded-lg px-2.5 py-1 text-left transition-colors hover:bg-slate-200/70 dark:hover:bg-slate-800/80"
          >
            <span className="tabular-nums text-[12px] font-semibold leading-tight text-slate-800 dark:text-slate-100">
              {timeLabel}
            </span>
            <span className="tabular-nums text-[10px] leading-tight text-slate-500 dark:text-slate-400">
              {dateLabel}
            </span>
          </button>
        </div>
      </footer>
    </>
  );
}
