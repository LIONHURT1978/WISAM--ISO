import { FileText, Printer, Search, Table2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AppId, SheetDocument, WordDocument } from '../types/os';
import { APP_CATALOG, AppIcon } from './AppIcon';

interface StartMenuProps {
  isOpen: boolean;
  docs: WordDocument[];
  sheets: SheetDocument[];
  estimatedIsoMb: number;
  onClose: () => void;
  onOpenApp: (id: AppId) => void;
  onOpenDoc: (docId: string) => void;
  onOpenSheet: (sheetId: string) => void;
  onQuickTestPrint: () => void;
}

export function StartMenu({
  isOpen,
  docs,
  sheets,
  estimatedIsoMb,
  onClose,
  onOpenApp,
  onOpenDoc,
  onOpenSheet,
  onQuickTestPrint,
}: StartMenuProps) {
  const [query, setQuery] = useState('');

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return APP_CATALOG;
    return APP_CATALOG.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.shortName.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-label="قائمة ابدأ"
        className="animate-menu-pop no-print fixed inset-x-3 bottom-16 z-50 mx-auto max-w-[540px] rounded-2xl border border-slate-200/90 bg-white/94 p-5 shadow-[0_24px_64px_rgba(15,23,42,0.22)] backdrop-blur-2xl dark:border-slate-700/80 dark:bg-[#0f172a]/94 dark:shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
      >
        {/* Search */}
        <div className="relative mb-5">
          <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن تطبيق، متصفح، أوفيس، طباعة..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/90 py-2.5 pl-4 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800"
          />
        </div>

        {/* Pinned Apps */}
        <div className="mb-5">
          <div className="mb-3 flex items-center justify-between px-1">
            <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              التطبيقات المثبتة
            </h3>
            <span className="tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
              إجمالي النسخة: {estimatedIsoMb} ميغا
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {filteredApps.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  onOpenApp(app.id);
                  onClose();
                }}
                className="flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition-colors hover:bg-slate-100/90 dark:hover:bg-slate-800/80"
              >
                <AppIcon id={app.id} size="lg" />
                <span className="line-clamp-1 text-xs font-medium text-slate-800 dark:text-slate-100">
                  {app.shortName}
                </span>
              </button>
            ))}
          </div>

          {filteredApps.length === 0 && (
            <p className="py-6 text-center text-xs text-slate-500">لا توجد نتائج مطابقة للبحث.</p>
          )}
        </div>

        {/* Recent Files */}
        <div className="border-t border-slate-200/80 pt-4 dark:border-slate-800">
          <h3 className="mb-2.5 px-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
            الملفات الأخيرة
          </h3>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {docs.slice(0, 2).map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => {
                  onOpenDoc(doc.id);
                  onClose();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-right transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/80"
              >
                <FileText className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-slate-800 dark:text-slate-100">
                    {doc.title}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    مستند · {doc.updatedAt}
                  </span>
                </span>
              </button>
            ))}

            {sheets.slice(0, 2).map((sheet) => (
              <button
                key={sheet.id}
                type="button"
                onClick={() => {
                  onOpenSheet(sheet.id);
                  onClose();
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-right transition-colors hover:bg-slate-100 dark:hover:bg-slate-800/80"
              >
                <Table2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-slate-800 dark:text-slate-100">
                    {sheet.title}
                  </span>
                  <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                    جدول · {sheet.updatedAt}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              onOpenApp('settings');
              onClose();
            }}
            className="text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            إعدادات النظام والمظهر
          </button>

          <button
            type="button"
            onClick={() => {
              onQuickTestPrint();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" />
            طباعة صفحة اختبار
          </button>
        </div>
      </div>
    </>
  );
}
