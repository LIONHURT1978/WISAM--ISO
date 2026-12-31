import type {
  DesktopSettings,
  IsoConfig,
  PrinterDevice,
  PrintJob,
  SheetDocument,
  WordDocument,
} from '../types/os';
import { DEFAULT_ISO_CONFIG } from './isoOptions';

const STORAGE_KEYS = {
  docs: 'nasma_docs_v1',
  sheets: 'nasma_sheets_v1',
  prints: 'nasma_prints_v1',
  settings: 'nasma_settings_v1',
  iso: 'nasma_iso_v1',
};

export const DEFAULT_PRINTERS: PrinterDevice[] = [
  {
    id: 'ipp-default',
    name: 'طابعة الشبكة / USB التلقائية (IPP Everywhere)',
    connection: 'USB / شبكة محلية',
    driver: 'Driverless IPP 2.0',
    isDefault: true,
  },
  {
    id: 'hp-laser',
    name: 'HP LaserJet Pro MFP',
    connection: 'USB 2.0',
    driver: 'HPLIP Core (خفيف)',
    isDefault: false,
  },
  {
    id: 'pdf-export',
    name: 'حفظ كملف PDF للطباعة',
    connection: 'ملف محلي',
    driver: 'CUPS PDF Writer',
    isDefault: false,
  },
];

export const DEFAULT_DOCS: WordDocument[] = [
  {
    id: 'doc-welcome',
    title: 'خطاب رسمي تجريبي',
    updatedAt: '2026-12-31',
    contentHtml: `<h1>بسم الله الرحمن الرحيم</h1>
<p>السادة الكرام / <strong>قسم الإدارة والشؤون المكتبية</strong></p>
<p>تحية طيبة وبعد،</p>
<p>نرفق لكم هذا المستند التجريبي المُنشأ عبر <strong>محرر وسام الخفيف</strong> ضمن نظام مكتب سريع يعمل باستهلاك منخفض للذاكرة ويدعم اللغة العربية الكاملة من اليمين إلى اليسار والطباعة المباشرة على ورق A4.</p>
<h2>أبرز مميزات هذه النسخة</h2>
<ul>
  <li>تشغيل فوري للمتصفح وقراءة ملفات PDF ومستندات الأوفيس.</li>
  <li>طباعة مباشرة للطابعات الحديثة عبر معيار IPP بدون تعريفات ضخمة.</li>
  <li>إمكانية توليد سكربت بناء نسخة ISO حقيقية قابلة للإقلاع بحجم أقل من 500 ميغا.</li>
</ul>
<p>وتفضلوا بقبول فائق الاحترام والتقدير.</p>
<p>الاسم: ...................... &nbsp;&nbsp;&nbsp; التوقيع: ......................</p>`,
  },
  {
    id: 'doc-notes',
    title: 'ملاحظات المكتب اليومية',
    updatedAt: '2026-12-30',
    contentHtml: `<h1>قائمة مهام المكتب اليومية</h1>
<p>مراجعة الفواتير الشهرية وتجهيز التقارير للطباعة.</p>
<ol>
  <li>تحديث جدول المصروفات في برنامج الجداول الحسابية.</li>
  <li>التأكد من اتصال طابعة الشبكة وورق A4.</li>
  <li>حفظ نسخة احتياطية من المستندات المهمة.</li>
</ol>`,
  },
];

export const DEFAULT_SHEETS: SheetDocument[] = [
  {
    id: 'sheet-budget',
    title: 'مصروفات المكتب الشهرية',
    rows: 12,
    cols: 6,
    updatedAt: '2026-12-31',
    cells: {
      A1: 'البند',
      B1: 'الكمية',
      C1: 'السعر',
      D1: 'الإجمالي',
      A2: 'ورق طباعة A4',
      B2: '5',
      C2: '18',
      D2: '=B2*C2',
      A3: 'حبر طابعة أسود',
      B3: '2',
      C3: '115',
      D3: '=B3*C3',
      A4: 'أقلام ومستلزمات',
      B4: '1',
      C4: '45',
      D4: '=B4*C4',
      A5: 'اشتراك إنترنت',
      B5: '1',
      C5: '180',
      D5: '=B5*C5',
      A6: 'المجموع الكلي',
      D6: '=SUM(D2:D5)',
      A7: 'متوسط البند',
      D7: '=AVG(D2:D5)',
    },
  },
];

export const DEFAULT_SETTINGS: DesktopSettings = {
  theme: 'light',
  wallpaper: 'light-glass',
  defaultPrinterId: 'ipp-default',
  showDesktopIcons: true,
  accent: 'cobalt',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadDocs(): WordDocument[] {
  return safeRead<WordDocument[]>(STORAGE_KEYS.docs, DEFAULT_DOCS);
}

export function saveDocs(docs: WordDocument[]): void {
  safeWrite(STORAGE_KEYS.docs, docs);
}

export function loadSheets(): SheetDocument[] {
  return safeRead<SheetDocument[]>(STORAGE_KEYS.sheets, DEFAULT_SHEETS);
}

export function saveSheets(sheets: SheetDocument[]): void {
  safeWrite(STORAGE_KEYS.sheets, sheets);
}

export function loadPrintJobs(): PrintJob[] {
  return safeRead<PrintJob[]>(STORAGE_KEYS.prints, []);
}

export function savePrintJobs(jobs: PrintJob[]): void {
  safeWrite(STORAGE_KEYS.prints, jobs);
}

export function loadSettings(): DesktopSettings {
  return safeRead<DesktopSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(settings: DesktopSettings): void {
  safeWrite(STORAGE_KEYS.settings, settings);
}

export function loadIsoConfig(): IsoConfig {
  return safeRead<IsoConfig>(STORAGE_KEYS.iso, DEFAULT_ISO_CONFIG);
}

export function saveIsoConfig(config: IsoConfig): void {
  safeWrite(STORAGE_KEYS.iso, config);
}

export function resetAllStorage(): void {
  Object.values(STORAGE_KEYS).forEach((k) => {
    try {
      localStorage.removeItem(k);
    } catch {
      // Ignore
    }
  });
}

export function evaluateSheetFormula(
  expr: string,
  cells: Record<string, string>,
  depth = 0
): string {
  if (!expr || !expr.startsWith('=')) return expr;
  if (depth > 6) return '#ERR';

  const raw = expr.slice(1).trim().toUpperCase();

  const resolveRef = (ref: string): number => {
    const val = cells[ref] ?? '0';
    const resolved = val.startsWith('=')
      ? evaluateSheetFormula(val, cells, depth + 1)
      : val;
    const num = Number(resolved);
    return Number.isFinite(num) ? num : 0;
  };

  const expandRange = (start: string, end: string): number[] => {
    const m1 = start.match(/^([A-Z]+)(\d+)$/);
    const m2 = end.match(/^([A-Z]+)(\d+)$/);
    if (!m1 || !m2) return [];
    const c1 = m1[1].charCodeAt(0) - 65;
    const c2 = m2[1].charCodeAt(0) - 65;
    const r1 = parseInt(m1[2], 10);
    const r2 = parseInt(m2[2], 10);
    const values: number[] = [];
    for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
      for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
        values.push(resolveRef(`${String.fromCharCode(65 + c)}${r}`));
      }
    }
    return values;
  };

  const fnMatch = raw.match(/^(SUM|AVG|MAX|MIN)\(([A-Z]+\d+):([A-Z]+\d+)\)$/);
  if (fnMatch) {
    const [, fn, start, end] = fnMatch;
    const nums = expandRange(start, end);
    if (nums.length === 0) return '0';
    if (fn === 'SUM') return formatNumber(nums.reduce((a, b) => a + b, 0));
    if (fn === 'AVG') return formatNumber(nums.reduce((a, b) => a + b, 0) / nums.length);
    if (fn === 'MAX') return formatNumber(Math.max(...nums));
    if (fn === 'MIN') return formatNumber(Math.min(...nums));
  }

  // Replace cell refs with numeric values for safe arithmetic evaluation
  const substituted = raw.replace(/\b([A-Z]+\d+)\b/g, (match) => String(resolveRef(match)));
  if (!/^[0-9+\-*/().\s]+$/.test(substituted)) {
    return '#ERR';
  }
  try {
    // Safe arithmetic-only evaluation
    const result = computeArithmetic(substituted);
    if (!Number.isFinite(result)) return '#ERR';
    return formatNumber(result);
  } catch {
    return '#ERR';
  }
}

function formatNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, '');
}

// Minimal recursive-descent arithmetic parser (avoids eval/Function)
function computeArithmetic(input: string): number {
  const s = input.replace(/\s+/g, '');
  let pos = 0;

  function parseExpression(): number {
    let val = parseTerm();
    while (pos < s.length && (s[pos] === '+' || s[pos] === '-')) {
      const op = s[pos++];
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parseFactor();
    while (pos < s.length && (s[pos] === '*' || s[pos] === '/')) {
      const op = s[pos++];
      const right = parseFactor();
      val = op === '*' ? val * right : val / right;
    }
    return val;
  }

  function parseFactor(): number {
    if (s[pos] === '+') {
      pos++;
      return parseFactor();
    }
    if (s[pos] === '-') {
      pos++;
      return -parseFactor();
    }
    if (s[pos] === '(') {
      pos++;
      const val = parseExpression();
      if (s[pos] !== ')') throw new Error('Unmatched paren');
      pos++;
      return val;
    }
    const match = s.slice(pos).match(/^\d+(\.\d+)?/);
    if (!match) throw new Error('Unexpected token');
    pos += match[0].length;
    return parseFloat(match[0]);
  }

  const res = parseExpression();
  if (pos !== s.length) throw new Error('Unexpected trailing input');
  return res;
}

export function sanitizeHtml(html: string): string {
  if (typeof window === 'undefined' || !html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const blocked = doc.querySelectorAll('script, iframe, object, embed, link, meta, style');
  blocked.forEach((el) => el.remove());

  const all = doc.body.querySelectorAll('*');
  all.forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith('on') || (name === 'href' && val.startsWith('javascript:'))) {
        el.removeAttribute(attr.name);
      }
    });
  });
  return doc.body.innerHTML;
}

