import { Download, Plus, Printer, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { evaluateSheetFormula } from '../../data/storage';
import type { SheetDocument } from '../../types/os';

interface SheetsAppProps {
  sheets: SheetDocument[];
  activeSheetId: string;
  onSelectSheet: (id: string) => void;
  onCreateSheet: () => void;
  onUpdateSheet: (sheet: SheetDocument) => void;
  onDeleteSheet: (id: string) => void;
  onPrintSheet: (title: string, html: string) => void;
}

const COL_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function SheetsApp({
  sheets,
  activeSheetId,
  onSelectSheet,
  onCreateSheet,
  onUpdateSheet,
  onDeleteSheet,
  onPrintSheet,
}: SheetsAppProps) {
  const current = sheets.find((s) => s.id === activeSheetId) ?? sheets[0];
  const [selectedCell, setSelectedCell] = useState<string>('D6');

  if (!current) return null;

  const updateCell = (cellKey: string, value: string) => {
    onUpdateSheet({
      ...current,
      cells: { ...current.cells, [cellKey]: value },
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const buildPrintableHtml = () => {
    const rowsHtml = Array.from({ length: current.rows }, (_, rIdx) => {
      const r = rIdx + 1;
      const cellsHtml = COL_LETTERS.slice(0, current.cols)
        .map((col) => {
          const key = `${col}${r}`;
          const raw = current.cells[key] ?? '';
          const val = raw.startsWith('=') ? evaluateSheetFormula(raw, current.cells) : raw;
          return `<td style="border:1px solid #cbd5e1;padding:6px 10px;text-align:${r === 1 ? 'center' : 'right'};${r === 1 ? 'font-weight:bold;background:#f8fafc' : ''}">${val}</td>`;
        })
        .join('');
      return `<tr>${cellsHtml}</tr>`;
    }).join('');
    return `<h1 style="margin-bottom:12px">${current.title}</h1><table style="width:100%;border-collapse:collapse;font-size:13px">${rowsHtml}</table>`;
  };

  const handleExportCsv = () => {
    const lines = Array.from({ length: current.rows }, (_, rIdx) => {
      const r = rIdx + 1;
      return COL_LETTERS.slice(0, current.cols)
        .map((col) => {
          const raw = current.cells[`${col}${r}`] ?? '';
          const val = raw.startsWith('=') ? evaluateSheetFormula(raw, current.cells) : raw;
          return `"${val.replace(/"/g, '""')}"`;
        })
        .join(',');
    });
    const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${current.title || 'sheet'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formulaValue = current.cells[selectedCell] ?? '';

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-[#0b1220]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <select
            value={current.id}
            onChange={(e) => onSelectSheet(e.target.value)}
            aria-label="اختيار جدول"
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {sheets.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onCreateSheet}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Plus className="h-3.5 w-3.5" />
            جدول جديد
          </button>

          {sheets.length > 1 && (
            <button
              type="button"
              onClick={() => onDeleteSheet(current.id)}
              title="حذف الجدول"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            تصدير CSV
          </button>
          <button
            type="button"
            onClick={() => onPrintSheet(current.title, buildPrintableHtml())}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <Printer className="h-3.5 w-3.5" />
            طباعة الجدول
          </button>
        </div>
      </div>

      {/* Formula bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/90">
        <span
          dir="ltr"
          className="inline-flex h-7 w-12 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {selectedCell}
        </span>
        <span className="font-mono text-xs text-slate-400">fx</span>
        <input
          type="text"
          dir="auto"
          value={formulaValue}
          onChange={(e) => updateCell(selectedCell, e.target.value)}
          placeholder="أدخل نصاً أو معادلة مثل =SUM(D2:D5) أو =B2*C2"
          className="h-7 flex-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs text-slate-900 focus:border-emerald-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>

      {/* Spreadsheet Grid */}
      <div className="os-scroll flex-1 overflow-auto p-3">
        <div className="mb-2 flex items-center justify-between">
          <input
            type="text"
            value={current.title}
            onChange={(e) =>
              onUpdateSheet({
                ...current,
                title: e.target.value,
                updatedAt: new Date().toISOString().slice(0, 10),
              })
            }
            className="bg-transparent text-sm font-bold text-slate-900 focus:outline-none dark:text-slate-100"
          />
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            يدعم الدوال: SUM · AVG · MAX · MIN والعمليات الحسابية
          </span>
        </div>

        <table className="w-full min-w-[600px] border-collapse overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800">
              <th className="w-10 border border-slate-200 py-1.5 text-center font-mono text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                #
              </th>
              {COL_LETTERS.slice(0, current.cols).map((col) => (
                <th
                  key={col}
                  className="border border-slate-200 px-2 py-1.5 text-center font-mono text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: current.rows }, (_, rIdx) => {
              const r = rIdx + 1;
              return (
                <tr key={r}>
                  <td className="tabular-nums border border-slate-200 bg-slate-50 text-center font-mono text-[11px] text-slate-500 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-400">
                    {r}
                  </td>
                  {COL_LETTERS.slice(0, current.cols).map((col) => {
                    const key = `${col}${r}`;
                    const raw = current.cells[key] ?? '';
                    const isSelected = selectedCell === key;
                    const displayValue =
                      !isSelected && raw.startsWith('=')
                        ? evaluateSheetFormula(raw, current.cells)
                        : raw;

                    return (
                      <td
                        key={key}
                        className={`border border-slate-200 p-0 dark:border-slate-700 ${
                          isSelected ? 'ring-2 ring-inset ring-emerald-500' : ''
                        } ${r === 1 ? 'bg-slate-50/70 font-semibold dark:bg-slate-800/40' : ''}`}
                      >
                        <input
                          type="text"
                          value={displayValue}
                          onFocus={() => setSelectedCell(key)}
                          onChange={(e) => updateCell(key, e.target.value)}
                          className="tabular-nums h-9 w-full bg-transparent px-2.5 text-xs text-slate-900 focus:outline-none dark:text-slate-100"
                        />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-1.5 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <span>محفوظ محلياً · آخر تعديل {current.updatedAt}</span>
        <span className="tabular-nums">
          {current.rows} صف × {current.cols} عمود
        </span>
      </div>
    </div>
  );
}
