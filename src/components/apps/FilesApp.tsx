import { FileText, HardDrive, Printer, Table2 } from 'lucide-react';
import { useState } from 'react';
import { ISO_LIMIT_MB } from '../../data/isoOptions';
import type { IsoCalculation } from '../../data/isoOptions';
import type { PrintJob, SheetDocument, WordDocument } from '../../types/os';

interface FilesAppProps {
  docs: WordDocument[];
  sheets: SheetDocument[];
  printJobs: PrintJob[];
  isoCalc: IsoCalculation;
  onOpenDoc: (id: string) => void;
  onOpenSheet: (id: string) => void;
  onOpenPrint: () => void;
  onOpenIsoBuilder: () => void;
}

type FolderKey = 'all' | 'docs' | 'sheets' | 'system';

export function FilesApp({
  docs,
  sheets,
  printJobs,
  isoCalc,
  onOpenDoc,
  onOpenSheet,
  onOpenPrint,
  onOpenIsoBuilder,
}: FilesAppProps) {
  const [folder, setFolder] = useState<FolderKey>('all');

  const usedPercent = Math.min(100, Math.round((isoCalc.finalIsoMb / ISO_LIMIT_MB) * 100));

  return (
    <div className="flex h-full flex-col bg-slate-50 md:flex-row dark:bg-[#0b1220]">
      {/* Sidebar */}
      <aside className="flex w-full shrink-0 gap-1 overflow-x-auto border-b border-slate-200 bg-white p-3 md:w-52 md:flex-col md:border-b-0 md:border-l dark:border-slate-800 dark:bg-slate-900">
        {(
          [
            { id: 'all', label: 'كل الملفات' },
            { id: 'docs', label: `المستندات (${docs.length})` },
            { id: 'sheets', label: `الجداول (${sheets.length})` },
            { id: 'system', label: 'قرص النظام (500 ميغا)' },
          ] as { id: FolderKey; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFolder(item.id)}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-right text-xs font-medium transition-colors ${
              folder === item.id
                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {item.label}
          </button>
        ))}

        <div className="mt-auto hidden border-t border-slate-200 pt-3 md:block dark:border-slate-800">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <HardDrive className="h-3.5 w-3.5" />
              النظام
            </span>
            <span className="tabular-nums font-medium">{isoCalc.finalIsoMb} ميغا</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className={`h-full rounded-full ${
                isoCalc.isWithinLimit ? 'bg-blue-600' : 'bg-red-600'
              }`}
              style={{ width: `${usedPercent}%` }}
            />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="os-scroll flex-1 overflow-y-auto p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {folder === 'all'
              ? 'ملفاتي ومجلدات النظام'
              : folder === 'docs'
                ? 'المستندات النصية'
                : folder === 'sheets'
                  ? 'الجداول الحسابية'
                  : 'توزيع مساحة نسخة النظام'}
          </h2>
          <button
            type="button"
            onClick={onOpenIsoBuilder}
            className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            تعديل حزم النظام
          </button>
        </div>

        {folder === 'system' ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  الحجم المضغوط المتوقع لملف ISO
                </span>
                <span className="tabular-nums text-lg font-bold text-slate-900 dark:text-slate-100">
                  {isoCalc.finalIsoMb} / {ISO_LIMIT_MB} ميغا
                </span>
              </div>
              <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all ${
                    isoCalc.isWithinLimit ? 'bg-blue-600' : 'bg-red-600'
                  }`}
                  style={{ width: `${usedPercent}%` }}
                />
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {isoCalc.breakdown.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="text-slate-700 dark:text-slate-300">{row.label}</span>
                    <span className="tabular-nums font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                      {row.mb} MB
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">الاسم</th>
                  <th className="px-4 py-2.5 font-semibold">النوع</th>
                  <th className="px-4 py-2.5 font-semibold">التاريخ</th>
                  <th className="px-4 py-2.5 text-left font-semibold">فتح</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(folder === 'all' || folder === 'docs') &&
                  docs.map((doc) => (
                    <tr
                      key={doc.id}
                      className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                        <span className="inline-flex items-center gap-2">
                          <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          {doc.title}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">مستند نصي</td>
                      <td className="tabular-nums px-4 py-3 text-slate-500 dark:text-slate-400">
                        {doc.updatedAt}
                      </td>
                      <td className="px-4 py-3 text-left">
                        <button
                          type="button"
                          onClick={() => onOpenDoc(doc.id)}
                          className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          تحرير
                        </button>
                      </td>
                    </tr>
                  ))}

                {(folder === 'all' || folder === 'sheets') &&
                  sheets.map((sheet) => (
                    <tr
                      key={sheet.id}
                      className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                        <span className="inline-flex items-center gap-2">
                          <Table2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          {sheet.title}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">جدول حسابي</td>
                      <td className="tabular-nums px-4 py-3 text-slate-500 dark:text-slate-400">
                        {sheet.updatedAt}
                      </td>
                      <td className="px-4 py-3 text-left">
                        <button
                          type="button"
                          onClick={() => onOpenSheet(sheet.id)}
                          className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                        >
                          فتح
                        </button>
                      </td>
                    </tr>
                  ))}

                {folder === 'all' && printJobs.length > 0 && (
                  <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                      <span className="inline-flex items-center gap-2">
                        <Printer className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                        سجل الطباعة ({printJobs.length} مهمة)
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">مركز الطباعة</td>
                    <td className="tabular-nums px-4 py-3 text-slate-500 dark:text-slate-400">
                      {printJobs[0]?.createdAt}
                    </td>
                    <td className="px-4 py-3 text-left">
                      <button
                        type="button"
                        onClick={onOpenPrint}
                        className="font-semibold text-slate-700 hover:underline dark:text-slate-300"
                      >
                        عرض
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
