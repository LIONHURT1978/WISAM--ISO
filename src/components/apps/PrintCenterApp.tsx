import { CheckCircle2, Printer, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_PRINTERS, evaluateSheetFormula, sanitizeHtml } from '../../data/storage';
import type { PrintJob, SheetDocument, WordDocument } from '../../types/os';

interface PrintCenterAppProps {
  docs: WordDocument[];
  sheets: SheetDocument[];
  printJobs: PrintJob[];
  defaultPrinterId: string;
  onExecutePrint: (job: Omit<PrintJob, 'id' | 'createdAt' | 'status'>) => void;
  onClearJobs: () => void;
}

export function PrintCenterApp({
  docs,
  sheets,
  printJobs,
  defaultPrinterId,
  onExecutePrint,
  onClearJobs,
}: PrintCenterAppProps) {
  const [selectedSource, setSelectedSource] = useState<string>(
    docs[0] ? `word:${docs[0].id}` : 'test'
  );
  const [printerId, setPrinterId] = useState(defaultPrinterId);
  const [paperSize, setPaperSize] = useState<'A4' | 'Letter' | 'A5'>('A4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [copies, setCopies] = useState(1);
  const [grayscale, setGrayscale] = useState(false);

  const activePrinter =
    DEFAULT_PRINTERS.find((p) => p.id === printerId) ?? DEFAULT_PRINTERS[0];

  const getPreview = (): { title: string; html: string; type: 'word' | 'sheet' | 'test' } => {
    if (selectedSource === 'test') {
      return {
        type: 'test',
        title: 'صفحة اختبار الطابعة — وسام',
        html: `<div style="text-align:center;padding:24px 0">
          <h1 style="font-size:24px;margin-bottom:8px">صفحة اختبار الطباعة</h1>
          <p style="color:#475569;margin-bottom:20px">إذا ظهرت هذه الصفحة بوضوح، فإن الطابعة متصلة وجاهزة للعمل مع نظام وسام.</p>
          <table style="width:100%;border-collapse:collapse;font-size:13px;margin:20px 0">
            <tr><th style="border:1px solid #cbd5e1;padding:8px;text-align:right;background:#f8fafc">نظام الطباعة</th><td style="border:1px solid #cbd5e1;padding:8px;text-align:right">CUPS + IPP Everywhere (Driverless)</td></tr>
            <tr><th style="border:1px solid #cbd5e1;padding:8px;text-align:right;background:#f8fafc">الطابعة المختارة</th><td style="border:1px solid #cbd5e1;padding:8px;text-align:right">${activePrinter.name}</td></tr>
            <tr><th style="border:1px solid #cbd5e1;padding:8px;text-align:right;background:#f8fafc">مقاس الورق</th><td style="border:1px solid #cbd5e1;padding:8px;text-align:right">${paperSize} · ${orientation === 'portrait' ? 'عمودي' : 'أفقي'}</td></tr>
            <tr><th style="border:1px solid #cbd5e1;padding:8px;text-align:right;background:#f8fafc">دعم الخط العربي</th><td style="border:1px solid #cbd5e1;padding:8px;text-align:right">متصل وواضح من اليمين إلى اليسار (RTL)</td></tr>
          </table>
        </div>`,
      };
    }

    if (selectedSource.startsWith('word:')) {
      const id = selectedSource.replace('word:', '');
      const doc = docs.find((d) => d.id === id);
      if (doc) {
        return { type: 'word', title: doc.title, html: doc.contentHtml };
      }
    }

    if (selectedSource.startsWith('sheet:')) {
      const id = selectedSource.replace('sheet:', '');
      const sheet = sheets.find((s) => s.id === id);
      if (sheet) {
        const cols = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, sheet.cols);
        const rowsHtml = Array.from({ length: sheet.rows }, (_, i) => {
          const r = i + 1;
          return `<tr>${cols
            .map((c) => {
              const raw = sheet.cells[`${c}${r}`] ?? '';
              const val = raw.startsWith('=') ? evaluateSheetFormula(raw, sheet.cells) : raw;
              return `<td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right">${val}</td>`;
            })
            .join('')}</tr>`;
        }).join('');
        return {
          type: 'sheet',
          title: sheet.title,
          html: `<h1>${sheet.title}</h1><table style="width:100%;border-collapse:collapse;font-size:13px">${rowsHtml}</table>`,
        };
      }
    }

    return {
      type: 'test',
      title: 'صفحة اختبار الطباعة',
      html: '<p>اختر مستنداً للمعاينة والطباعة.</p>',
    };
  };

  const preview = getPreview();

  const handlePrint = () => {
    onExecutePrint({
      title: preview.title,
      sourceType: preview.type,
      htmlSnapshot: preview.html,
      paperSize,
      orientation,
      copies,
      grayscale,
      printerName: activePrinter.name,
    });
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 md:flex-row dark:bg-[#0b1220]">
      {/* Controls column */}
      <div className="os-scroll flex w-full shrink-0 flex-col gap-5 overflow-y-auto border-b border-slate-200 bg-white p-5 md:w-80 md:border-b-0 md:border-l dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">مركز الطباعة</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            يدعم الطابعات الحديثة مباشرة عبر IPP دون الحاجة لتعريفات ضخمة.
          </p>
        </div>

        <div className="space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              المستند المطلوب طباعته
            </span>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="test">صفحة اختبار الطابعة</option>
              <optgroup label="المستندات (Word Lite)">
                {docs.map((d) => (
                  <option key={d.id} value={`word:${d.id}`}>
                    {d.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="الجداول (Sheets Lite)">
                {sheets.map((s) => (
                  <option key={s.id} value={`sheet:${s.id}`}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200">
              الطابعة
            </span>
            <select
              value={printerId}
              onChange={(e) => setPrinterId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {DEFAULT_PRINTERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
              {activePrinter.connection} · {activePrinter.driver}
            </span>
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                المقاس
              </span>
              <select
                value={paperSize}
                onChange={(e) => setPaperSize(e.target.value as 'A4' | 'Letter' | 'A5')}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="A4">A4</option>
                <option value="Letter">Letter</option>
                <option value="A5">A5</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-200">
                الاتجاه
              </span>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as 'portrait' | 'landscape')}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="portrait">عمودي</option>
                <option value="landscape">أفقي</option>
              </select>
            </label>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
              عدد النسخ
            </span>
            <input
              type="number"
              min={1}
              max={20}
              value={copies}
              onChange={(e) => setCopies(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
              className="tabular-nums w-16 rounded-md border border-slate-200 bg-white px-2 py-1 text-center text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
              طباعة أبيض وأسود (توفير الحبر)
            </span>
            <input
              type="checkbox"
              checked={grayscale}
              onChange={(e) => setGrayscale(e.target.checked)}
              className="h-4 w-4 rounded accent-blue-600"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <Printer className="h-4 w-4" />
          تنفيذ الطباعة الآن
        </button>

        {/* Recent Print Queue */}
        <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              سجل الطباعة ({printJobs.length})
            </span>
            {printJobs.length > 0 && (
              <button
                type="button"
                onClick={onClearJobs}
                className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-red-600"
              >
                <Trash2 className="h-3 w-3" />
                مسح
              </button>
            )}
          </div>

          {printJobs.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              لا توجد مهام طباعة سابقة بعد.
            </p>
          ) : (
            <div className="space-y-2">
              {printJobs.slice(0, 5).map((job) => (
                <div
                  key={job.id}
                  className="flex items-start justify-between gap-2 rounded-lg border border-slate-200/80 px-2.5 py-2 dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-100">
                      {job.title}
                    </div>
                    <div className="tabular-nums text-[10px] text-slate-500 dark:text-slate-400">
                      {job.paperSize} · {job.copies} نسخة · {job.createdAt}
                    </div>
                  </div>
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Live Preview */}
      <div className="os-scroll flex-1 overflow-y-auto p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            معاينة الصفحة قبل الطباعة
          </span>
          <span className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
            {paperSize} · {orientation === 'portrait' ? 'عمودي' : 'أفقي'} ·{' '}
            {grayscale ? 'رمادي' : 'ملون'}
          </span>
        </div>

        <div
          className={`mx-auto rounded-lg border border-slate-300 bg-white p-8 text-slate-900 shadow-md transition-all dark:border-slate-700 ${
            orientation === 'landscape' ? 'max-w-[760px]' : 'max-w-[540px]'
          } ${grayscale ? 'grayscale' : ''}`}
          dir="rtl"
        >
          <div
            className="word-editor-surface text-sm"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(preview.html) }}
          />
        </div>
      </div>
    </div>
  );
}
