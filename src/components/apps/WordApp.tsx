import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Download,
  FilePlus2,
  Heading1,
  Italic,
  List,
  ListOrdered,
  Printer,
  Trash2,
  Underline,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { WordDocument } from '../../types/os';

interface WordAppProps {
  docs: WordDocument[];
  activeDocId: string;
  onSelectDoc: (id: string) => void;
  onCreateDoc: () => void;
  onUpdateDoc: (doc: WordDocument) => void;
  onDeleteDoc: (id: string) => void;
  onPrintDoc: (title: string, html: string) => void;
}

const TEMPLATES = [
  {
    label: 'خطاب رسمي',
    html: `<h1>خطاب رسمي</h1><p>التاريخ: ${new Date().toISOString().slice(0, 10)}</p><p>السادة / <strong>الجهة المستلمة</strong> المحترمين</p><p>السلام عليكم ورحمة الله وبركاته،</p><p>الموضوع: <strong>...................................</strong></p><p>نود إفادتكم بـ ....................................................................</p><p>وتفضلوا بقبول فائق الاحترام.</p>`,
  },
  {
    label: 'فاتورة بسيطة',
    html: `<h1>فاتورة مبيعات</h1><p>رقم الفاتورة: <strong>1001</strong> · التاريخ: ${new Date().toISOString().slice(0, 10)}</p><table><thead><tr><th>البند</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody><tr><td>خدمة / منتج 1</td><td>1</td><td>100</td><td>100</td></tr><tr><td>خدمة / منتج 2</td><td>2</td><td>50</td><td>100</td></tr></tbody></table><p><strong>المجموع النهائي: 200</strong></p>`,
  },
];

export function WordApp({
  docs,
  activeDocId,
  onSelectDoc,
  onCreateDoc,
  onUpdateDoc,
  onDeleteDoc,
  onPrintDoc,
}: WordAppProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const currentDoc = docs.find((d) => d.id === activeDocId) ?? docs[0];
  const [savedLabel, setSavedLabel] = useState('محفوظ محلياً');

  useEffect(() => {
    if (editorRef.current && currentDoc) {
      if (editorRef.current.innerHTML !== currentDoc.contentHtml) {
        editorRef.current.innerHTML = currentDoc.contentHtml;
      }
    }
  }, [currentDoc?.id]);

  const applyFormat = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    handleContentChange();
  };

  const handleContentChange = () => {
    if (!currentDoc || !editorRef.current) return;
    const html = editorRef.current.innerHTML;
    setSavedLabel('جارٍ الحفظ...');
    onUpdateDoc({
      ...currentDoc,
      contentHtml: html,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    window.setTimeout(() => setSavedLabel('محفوظ محلياً'), 250);
  };

  const handleExportDoc = () => {
    if (!currentDoc) return;
    const htmlContent = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="UTF-8" /><title>${currentDoc.title}</title><style>body{font-family:Arial,sans-serif;line-height:1.8;padding:32px;color:#0f172a}table{border-collapse:collapse;width:100%}th,td{border:1px solid #cbd5e1;padding:6px 10px;text-align:right}</style></head><body>${editorRef.current?.innerHTML ?? currentDoc.contentHtml}</body></html>`;
    const blob = new Blob([htmlContent], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentDoc.title || 'document'}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const applyTemplate = (html: string) => {
    if (!currentDoc || !editorRef.current) return;
    editorRef.current.innerHTML = html;
    onUpdateDoc({
      ...currentDoc,
      contentHtml: html,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const wordCount = currentDoc
    ? (currentDoc.contentHtml
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .split(' ')
        .filter(Boolean).length)
    : 0;

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-[#0b1220]">
      {/* Ribbon toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={onCreateDoc}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            مستند جديد
          </button>

          <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

          <button
            type="button"
            onClick={() => applyFormat('formatBlock', 'h1')}
            title="عنوان رئيسي"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Heading1 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('bold')}
            title="عريض"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Bold className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('italic')}
            title="مائل"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Italic className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('underline')}
            title="تسطير"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Underline className="h-4 w-4" />
          </button>

          <span className="mx-1 h-5 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

          <button
            type="button"
            onClick={() => applyFormat('justifyRight')}
            title="محاذاة لليمين"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <AlignRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('justifyCenter')}
            title="توسيط"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <AlignCenter className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('justifyLeft')}
            title="محاذاة لليسار"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <AlignLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('insertUnorderedList')}
            title="قائمة نقطية"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => applyFormat('insertOrderedList')}
            title="قائمة مرقمة"
            className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ListOrdered className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleExportDoc}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            تصدير Word
          </button>
          <button
            type="button"
            onClick={() =>
              currentDoc &&
              onPrintDoc(currentDoc.title, editorRef.current?.innerHTML ?? currentDoc.contentHtml)
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Printer className="h-3.5 w-3.5" />
            طباعة
          </button>
        </div>
      </div>

      {/* Main split: Docs sidebar + A4 Page */}
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 flex-col border-l border-slate-200 bg-white/80 p-3 md:flex dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            المستندات المحفوظة
          </div>
          <div className="os-scroll flex-1 space-y-1 overflow-y-auto">
            {docs.map((doc) => {
              const active = doc.id === currentDoc?.id;
              return (
                <div
                  key={doc.id}
                  className={`group flex items-center justify-between rounded-lg px-2.5 py-2 transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDoc(doc.id)}
                    className="min-w-0 flex-1 text-right"
                  >
                    <span className="block truncate text-xs font-medium">{doc.title}</span>
                    <span className="tabular-nums block text-[10px] opacity-75">
                      {doc.updatedAt}
                    </span>
                  </button>
                  {docs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteDoc(doc.id)}
                      aria-label="حذف المستند"
                      className="rounded p-1 text-slate-400 opacity-0 transition-opacity hover:text-red-600 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
            <div className="mb-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              قوالب جاهزة
            </div>
            <div className="space-y-1">
              {TEMPLATES.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() => applyTemplate(tpl.html)}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-right text-xs text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="os-scroll flex-1 overflow-y-auto p-4 sm:p-6">
          {currentDoc && (
            <div className="mx-auto max-w-[720px]">
              <input
                type="text"
                value={currentDoc.title}
                onChange={(e) =>
                  onUpdateDoc({
                    ...currentDoc,
                    title: e.target.value,
                    updatedAt: new Date().toISOString().slice(0, 10),
                  })
                }
                aria-label="عنوان المستند"
                className="mb-3 w-full bg-transparent text-base font-bold text-slate-900 focus:outline-none dark:text-slate-100"
                placeholder="عنوان المستند..."
              />
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={handleContentChange}
                dir="rtl"
                className="word-editor-surface min-h-[460px] rounded-xl border border-slate-200/90 bg-white p-8 text-[15px] leading-relaxed text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}
        </div>
      </div>

      {/* Footer info bar */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-1.5 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <span>
          {savedLabel} · <span className="tabular-nums">{wordCount}</span> كلمة
        </span>
        <span>صفحة A4 · اتجاه RTL</span>
      </div>
    </div>
  );
}
