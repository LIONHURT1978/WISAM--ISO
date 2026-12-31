import { useEffect, useMemo, useRef, useState } from 'react';
import { APP_CATALOG, AppIcon } from './components/AppIcon';
import { BrowserApp } from './components/apps/BrowserApp';
import { FilesApp } from './components/apps/FilesApp';
import { IsoBuilderApp } from './components/apps/IsoBuilderApp';
import { PrintCenterApp } from './components/apps/PrintCenterApp';
import { SettingsApp } from './components/apps/SettingsApp';
import { SheetsApp } from './components/apps/SheetsApp';
import { WordApp } from './components/apps/WordApp';
import { DesktopWindow } from './components/DesktopWindow';
import { StartMenu } from './components/StartMenu';
import { Taskbar } from './components/Taskbar';
import { calculateIsoSize, DEFAULT_ISO_CONFIG } from './data/isoOptions';
import {
  DEFAULT_DOCS,
  DEFAULT_PRINTERS,
  DEFAULT_SETTINGS,
  DEFAULT_SHEETS,
  loadDocs,
  loadIsoConfig,
  loadPrintJobs,
  loadSettings,
  loadSheets,
  resetAllStorage,
  sanitizeHtml,
  saveDocs,
  saveIsoConfig,
  savePrintJobs,
  saveSettings,
  saveSheets,
} from './data/storage';
import type {
  AppId,
  DesktopSettings,
  IsoConfig,
  PrintJob,
  PrintPayload,
  SheetDocument,
  WindowState,
  WordDocument,
} from './types/os';

const WALLPAPER_PATHS: Record<DesktopSettings['wallpaper'], string | null> = {
  'light-glass': '/src/assets/images/nasma_wallpaper_light_1798725344033.jpg',
  'dark-lotus': '/src/assets/images/nasma_wallpaper_dark_1798725344639.jpg',
  'slate-horizon': null,
  'pearl-mist': null,
};

function createInitialWindows(): WindowState[] {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const isoW = Math.min(980, Math.max(640, vw - 220));
  const isoH = Math.min(640, Math.max(460, vh - 120));

  return [
    {
      id: 'iso-builder',
      title: 'مُنشئ النسخة ≤ 500 ميغا',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 12,
      x: Math.max(24, Math.round((vw - isoW) / 2) - 44),
      y: Math.max(20, Math.round((vh - 52 - isoH) / 2)),
      width: isoW,
      height: isoH,
    },
    {
      id: 'word',
      title: 'محرر المستندات — Word Lite',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: Math.max(24, Math.round((vw - 880) / 2) - 20),
      y: 36,
      width: Math.min(900, vw - 80),
      height: Math.min(620, vh - 110),
    },
    {
      id: 'sheets',
      title: 'الجداول الحسابية — Sheets Lite',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: Math.max(24, Math.round((vw - 860) / 2) + 10),
      y: 52,
      width: Math.min(860, vw - 80),
      height: Math.min(580, vh - 120),
    },
    {
      id: 'browser',
      title: 'المتصفح الخفيف',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: Math.max(24, Math.round((vw - 920) / 2) - 10),
      y: 44,
      width: Math.min(920, vw - 80),
      height: Math.min(600, vh - 120),
    },
    {
      id: 'print',
      title: 'مركز الطباعة — CUPS',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: Math.max(24, Math.round((vw - 880) / 2)),
      y: 48,
      width: Math.min(880, vw - 80),
      height: Math.min(590, vh - 120),
    },
    {
      id: 'files',
      title: 'إدارة الملفات',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: Math.max(24, Math.round((vw - 780) / 2) + 20),
      y: 62,
      width: Math.min(780, vw - 80),
      height: Math.min(520, vh - 130),
    },
    {
      id: 'settings',
      title: 'الإعدادات',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      x: Math.max(24, Math.round((vw - 700) / 2)),
      y: 68,
      width: Math.min(700, vw - 80),
      height: Math.min(540, vh - 130),
    },
  ];
}

export default function App() {
  const [windows, setWindows] = useState<WindowState[]>(createInitialWindows);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>('iso-builder');
  const [startOpen, setStartOpen] = useState(false);
  const zCounterRef = useRef(20);

  const [docs, setDocs] = useState<WordDocument[]>(loadDocs);
  const [activeDocId, setActiveDocId] = useState<string>(() => loadDocs()[0]?.id ?? 'doc-welcome');
  const [sheets, setSheets] = useState<SheetDocument[]>(loadSheets);
  const [activeSheetId, setActiveSheetId] = useState<string>(
    () => loadSheets()[0]?.id ?? 'sheet-budget'
  );
  const [printJobs, setPrintJobs] = useState<PrintJob[]>(loadPrintJobs);
  const [settings, setSettings] = useState<DesktopSettings>(loadSettings);
  const [isoConfig, setIsoConfig] = useState<IsoConfig>(loadIsoConfig);
  const [printPayload, setPrintPayload] = useState<PrintPayload | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [wallpaperFailed, setWallpaperFailed] = useState(false);

  const isoCalc = useMemo(() => calculateIsoSize(isoConfig), [isoConfig]);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  useEffect(() => {
    saveDocs(docs);
  }, [docs]);

  useEffect(() => {
    saveSheets(sheets);
  }, [sheets]);

  useEffect(() => {
    savePrintJobs(printJobs);
  }, [printJobs]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveIsoConfig(isoConfig);
  }, [isoConfig]);

  useEffect(() => {
    setWallpaperFailed(false);
  }, [settings.wallpaper]);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2600);
  };

  const focusWindow = (id: AppId) => {
    zCounterRef.current += 1;
    const z = zCounterRef.current;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: true, isMinimized: false, zIndex: z } : w))
    );
    setActiveWindowId(id);
  };

  const openApp = (id: AppId) => {
    setStartOpen(false);
    focusWindow(id);
  };

  const handleTaskbarClick = (id: AppId) => {
    setStartOpen(false);
    const target = windows.find((w) => w.id === id);
    if (!target || !target.isOpen || target.isMinimized) {
      focusWindow(id);
    } else if (activeWindowId === id) {
      setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
      setActiveWindowId(null);
    } else {
      focusWindow(id);
    }
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isOpen: false } : w)));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const toggleMaximizeWindow = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  };

  const moveWindow = (id: AppId, x: number, y: number) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x, y } : w)));
  };

  const handleToggleTheme = () => {
    setSettings((prev) => {
      const nextTheme = prev.theme === 'dark' ? 'light' : 'dark';
      let nextWallpaper = prev.wallpaper;
      if (nextTheme === 'dark' && prev.wallpaper === 'light-glass') {
        nextWallpaper = 'dark-lotus';
      } else if (nextTheme === 'light' && prev.wallpaper === 'dark-lotus') {
        nextWallpaper = 'light-glass';
      }
      return { ...prev, theme: nextTheme, wallpaper: nextWallpaper };
    });
  };

  const triggerRealPrint = (payload: PrintPayload) => {
    setPrintPayload(payload);
    window.setTimeout(() => {
      window.print();
    }, 90);
  };

  const handleExecutePrintJob = (job: Omit<PrintJob, 'id' | 'createdAt' | 'status'>) => {
    const newJob: PrintJob = {
      ...job,
      id: `print-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      status: 'مكتملة',
    };
    setPrintJobs((prev) => [newJob, ...prev]);
    notify(`جارٍ إرسال «${job.title}» إلى الطابعة`);
    triggerRealPrint({
      title: job.title,
      html: job.htmlSnapshot,
      paperSize: job.paperSize,
      orientation: job.orientation,
      grayscale: job.grayscale,
    });
  };

  const handleQuickTestPrint = () => {
    const printer =
      DEFAULT_PRINTERS.find((p) => p.id === settings.defaultPrinterId) ?? DEFAULT_PRINTERS[0];
    handleExecutePrintJob({
      title: 'صفحة اختبار الطباعة — وسام',
      sourceType: 'test',
      htmlSnapshot: `<div style="text-align:center;padding:32px 0"><h1>صفحة اختبار الطابعة</h1><p>تم إرسال هذه الصفحة عبر نظام وسام باستخدام الطابعة: ${printer.name}</p></div>`,
      paperSize: 'A4',
      orientation: 'portrait',
      copies: 1,
      grayscale: false,
      printerName: printer.name,
    });
  };

  const handleCreateDoc = () => {
    const newDoc: WordDocument = {
      id: `doc-${Date.now()}`,
      title: `مستند جديد ${docs.length + 1}`,
      contentHtml: '<h1>عنوان المستند</h1><p>ابدأ الكتابة هنا...</p>',
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setDocs((prev) => [newDoc, ...prev]);
    setActiveDocId(newDoc.id);
  };

  const handleUpdateDoc = (updated: WordDocument) => {
    setDocs((prev) => prev.map((d) => (d.id === updated.id ? updated : d)));
  };

  const handleDeleteDoc = (id: string) => {
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== id);
      if (activeDocId === id && next[0]) setActiveDocId(next[0].id);
      return next;
    });
  };

  const handleCreateSheet = () => {
    const newSheet: SheetDocument = {
      id: `sheet-${Date.now()}`,
      title: `جدول جديد ${sheets.length + 1}`,
      rows: 10,
      cols: 6,
      cells: { A1: 'البند', B1: 'القيمة', A2: 'بند 1', B2: '0' },
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setSheets((prev) => [newSheet, ...prev]);
    setActiveSheetId(newSheet.id);
  };

  const handleUpdateSheet = (updated: SheetDocument) => {
    setSheets((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleDeleteSheet = (id: string) => {
    setSheets((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (activeSheetId === id && next[0]) setActiveSheetId(next[0].id);
      return next;
    });
  };

  const handleResetDesktop = () => {
    resetAllStorage();
    setDocs(DEFAULT_DOCS);
    setActiveDocId(DEFAULT_DOCS[0].id);
    setSheets(DEFAULT_SHEETS);
    setActiveSheetId(DEFAULT_SHEETS[0].id);
    setPrintJobs([]);
    setSettings(DEFAULT_SETTINGS);
    setIsoConfig(DEFAULT_ISO_CONFIG);
    notify('تمت إعادة ضبط سطح المكتب إلى الإعدادات الأصلية');
  };

  const wallpaperUrl = WALLPAPER_PATHS[settings.wallpaper];
  const fallbackBgClass =
    settings.wallpaper === 'slate-horizon' || settings.theme === 'dark'
      ? 'bg-gradient-to-br from-[#071120] via-[#0e203b] to-[#08101c]'
      : 'bg-gradient-to-br from-[#eef4fb] via-[#dde8f5] to-[#f4f7fb]';

  const renderWindowContent = (id: AppId) => {
    switch (id) {
      case 'iso-builder':
        return <IsoBuilderApp config={isoConfig} onChangeConfig={setIsoConfig} />;
      case 'word':
        return (
          <WordApp
            docs={docs}
            activeDocId={activeDocId}
            onSelectDoc={setActiveDocId}
            onCreateDoc={handleCreateDoc}
            onUpdateDoc={handleUpdateDoc}
            onDeleteDoc={handleDeleteDoc}
            onPrintDoc={(title, html) =>
              handleExecutePrintJob({
                title,
                sourceType: 'word',
                htmlSnapshot: html,
                paperSize: 'A4',
                orientation: 'portrait',
                copies: 1,
                grayscale: false,
                printerName:
                  DEFAULT_PRINTERS.find((p) => p.id === settings.defaultPrinterId)?.name ??
                  DEFAULT_PRINTERS[0].name,
              })
            }
          />
        );
      case 'sheets':
        return (
          <SheetsApp
            sheets={sheets}
            activeSheetId={activeSheetId}
            onSelectSheet={setActiveSheetId}
            onCreateSheet={handleCreateSheet}
            onUpdateSheet={handleUpdateSheet}
            onDeleteSheet={handleDeleteSheet}
            onPrintSheet={(title, html) =>
              handleExecutePrintJob({
                title,
                sourceType: 'sheet',
                htmlSnapshot: html,
                paperSize: 'A4',
                orientation: 'landscape',
                copies: 1,
                grayscale: false,
                printerName:
                  DEFAULT_PRINTERS.find((p) => p.id === settings.defaultPrinterId)?.name ??
                  DEFAULT_PRINTERS[0].name,
              })
            }
          />
        );
      case 'browser':
        return <BrowserApp />;
      case 'print':
        return (
          <PrintCenterApp
            docs={docs}
            sheets={sheets}
            printJobs={printJobs}
            defaultPrinterId={settings.defaultPrinterId}
            onExecutePrint={handleExecutePrintJob}
            onClearJobs={() => {
              setPrintJobs([]);
              notify('تم مسح سجل الطباعة');
            }}
          />
        );
      case 'files':
        return (
          <FilesApp
            docs={docs}
            sheets={sheets}
            printJobs={printJobs}
            isoCalc={isoCalc}
            onOpenDoc={(docId) => {
              setActiveDocId(docId);
              openApp('word');
            }}
            onOpenSheet={(sheetId) => {
              setActiveSheetId(sheetId);
              openApp('sheets');
            }}
            onOpenPrint={() => openApp('print')}
            onOpenIsoBuilder={() => openApp('iso-builder')}
          />
        );
      case 'settings':
        return (
          <SettingsApp
            settings={settings}
            estimatedIsoMb={isoCalc.finalIsoMb}
            onUpdateSettings={setSettings}
            onResetDesktop={handleResetDesktop}
          />
        );
    }
  };

  return (
    <>
      {/* Main Desktop Environment */}
      <main className={`no-print relative h-screen w-screen overflow-hidden ${fallbackBgClass}`}>
        {/* Wallpaper image layer */}
        {wallpaperUrl && !wallpaperFailed && (
          <img
            src={wallpaperUrl}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setWallpaperFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Subtle legibility veil for desktop icon labels */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/30 via-transparent to-transparent dark:from-black/35"
        />

        {/* Desktop Icons (RTL right column) */}
        {settings.showDesktopIcons && (
          <div className="absolute right-4 top-4 bottom-16 z-10 flex flex-col flex-wrap content-start gap-2">
            {APP_CATALOG.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => openApp(app.id)}
                className="flex w-[88px] flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-center transition-colors hover:bg-white/45 active:scale-[0.98] dark:hover:bg-slate-900/45"
              >
                <AppIcon id={app.id} size="lg" />
                <span className="line-clamp-2 text-[11px] font-semibold leading-snug text-slate-900 drop-shadow-[0_1px_2px_rgba(255,255,255,0.85)] dark:text-slate-100 dark:drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                  {app.shortName}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Floating Windows */}
        {windows.map((win) => (
          <DesktopWindow
            key={win.id}
            win={win}
            isActive={activeWindowId === win.id}
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
            onMinimize={() => minimizeWindow(win.id)}
            onToggleMaximize={() => toggleMaximizeWindow(win.id)}
            onMove={(x, y) => moveWindow(win.id, x, y)}
          >
            {renderWindowContent(win.id)}
          </DesktopWindow>
        ))}

        {/* Start Menu */}
        <StartMenu
          isOpen={startOpen}
          docs={docs}
          sheets={sheets}
          estimatedIsoMb={isoCalc.finalIsoMb}
          onClose={() => setStartOpen(false)}
          onOpenApp={openApp}
          onOpenDoc={(docId) => {
            setActiveDocId(docId);
            openApp('word');
          }}
          onOpenSheet={(sheetId) => {
            setActiveSheetId(sheetId);
            openApp('sheets');
          }}
          onQuickTestPrint={handleQuickTestPrint}
        />

        {/* Bottom Taskbar */}
        <Taskbar
          windows={windows}
          activeWindowId={activeWindowId}
          startOpen={startOpen}
          theme={settings.theme}
          estimatedIsoMb={isoCalc.finalIsoMb}
          printJobCount={printJobs.length}
          onToggleStart={() => setStartOpen((v) => !v)}
          onTaskbarAppClick={handleTaskbarClick}
          onToggleTheme={handleToggleTheme}
          onOpenPrint={() => openApp('print')}
          onOpenIsoBuilder={() => openApp('iso-builder')}
        />

        {/* Transient Toast Notification */}
        {toast && (
          <div
            role="status"
            className="animate-menu-pop fixed left-4 top-4 z-[999] rounded-xl border border-slate-200 bg-white/95 px-4 py-2.5 text-xs font-medium text-slate-900 shadow-lg backdrop-blur-lg dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100"
          >
            {toast}
          </div>
        )}
      </main>

      {/* Dedicated Hidden Sheet Used Strictly By Browser Print */}
      {printPayload && (
        <article
          dir="rtl"
          className={`print-only-sheet ${printPayload.grayscale ? 'print-grayscale' : ''}`}
        >
          <div
            className="word-editor-surface"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(printPayload.html) }}
          />
        </article>
      )}
    </>
  );
}
