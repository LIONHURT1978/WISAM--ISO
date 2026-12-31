import { ArrowLeft, ArrowRight, Bookmark, ExternalLink, Home, RotateCw, Search } from 'lucide-react';
import { useState } from 'react';

interface BookmarkItem {
  title: string;
  url: string;
  note: string;
  embeddable: boolean;
}

const BOOKMARKS: BookmarkItem[] = [
  {
    title: 'ويكيبيديا العربية',
    url: 'https://ar.wikipedia.org/wiki/الصفحة_الرئيسية',
    note: 'موسوعة مفتوحة متوافقة مع العرض المدمج',
    embeddable: true,
  },
  {
    title: 'خريطة OpenStreetMap',
    url: 'https://www.openstreetmap.org/export/embed.html?bbox=35.5%2C21.0%2C48.5%2C29.5&layer=mapnik',
    note: 'خريطة خفيفة وسريعة',
    embeddable: true,
  },
  {
    title: 'Microsoft 365 Web',
    url: 'https://www.office.com',
    note: 'Word و Excel السحابي (يفتح في تبويب مستقل)',
    embeddable: false,
  },
  {
    title: 'Google Docs',
    url: 'https://docs.google.com',
    note: 'تحرير مستندات وجداول عبر المتصفح',
    embeddable: false,
  },
  {
    title: 'Alpine Linux الرسمي',
    url: 'https://alpinelinux.org',
    note: 'الأساس الموصى به لنسخة أقل من 500 ميغا',
    embeddable: false,
  },
];

export function BrowserApp() {
  const [urlInput, setUrlInput] = useState('wisam://home');
  const [currentUrl, setCurrentUrl] = useState('wisam://home');
  const [history, setHistory] = useState<string[]>(['wisam://home']);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const navigateTo = (target: string) => {
    const trimmed = target.trim();
    if (!trimmed) return;
    let normalized = trimmed;
    if (normalized !== 'wisam://home' && !/^https?:\/\//i.test(normalized)) {
      if (normalized.includes('.') && !normalized.includes(' ')) {
        normalized = `https://${normalized}`;
      } else {
        normalized = `https://ar.wikipedia.org/wiki/${encodeURIComponent(normalized)}`;
      }
    }
    const nextHist = history.slice(0, historyIdx + 1);
    nextHist.push(normalized);
    setHistory(nextHist);
    setHistoryIdx(nextHist.length - 1);
    setCurrentUrl(normalized);
    setUrlInput(normalized);
  };

  const canGoBack = historyIdx > 0;
  const canGoForward = historyIdx < history.length - 1;

  const currentBookmark = BOOKMARKS.find((b) => currentUrl.startsWith(b.url.slice(0, 26)));
  const isHome = currentUrl === 'wisam://home';
  const isKnownBlocked =
    !isHome &&
    currentBookmark &&
    !currentBookmark.embeddable;

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-[#0b1220]">
      {/* Browser Address Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-1" dir="ltr">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={() => {
              if (!canGoBack) return;
              const next = historyIdx - 1;
              setHistoryIdx(next);
              setCurrentUrl(history[next]);
              setUrlInput(history[next]);
            }}
            aria-label="رجوع"
            className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={!canGoForward}
            onClick={() => {
              if (!canGoForward) return;
              const next = historyIdx + 1;
              setHistoryIdx(next);
              setCurrentUrl(history[next]);
              setUrlInput(history[next]);
            }}
            aria-label="تقدم"
            className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-35 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label="تحديث"
            className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => navigateTo('wisam://home')}
            aria-label="الرئيسية"
            className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Home className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigateTo(urlInput);
          }}
          className="flex flex-1 items-center gap-2"
        >
          <input
            type="text"
            dir="ltr"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            aria-label="شريط العنوان"
            className="h-8 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-800 focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            انتقال
          </button>
        </form>

        {!isHome && (
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            title="فتح في نافذة متصفح كاملة"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">خارجي</span>
          </a>
        )}
      </div>

      {/* Bookmarks Strip */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200/80 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/60">
        {BOOKMARKS.map((bm) => (
          <button
            key={bm.title}
            type="button"
            onClick={() => navigateTo(bm.url)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:bg-slate-200/80 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Bookmark className="h-3 w-3 text-blue-600 dark:text-blue-400" />
            {bm.title}
          </button>
        ))}
      </div>

      {/* Viewport */}
      <div className="relative flex-1 overflow-hidden">
        {isHome ? (
          <div className="os-scroll flex h-full flex-col items-center overflow-y-auto px-6 py-12">
            <div className="w-full max-w-xl">
              <h2 className="mb-2 text-center text-2xl font-bold text-slate-900 dark:text-slate-100">
                المتصفح الخفيف
              </h2>
              <p className="mb-6 text-center text-sm text-slate-600 dark:text-slate-400">
                مصمم لاستهلاك أقل قدر من الذاكرة مع وصول سريع لخدمات الأوفيس السحابية والمواقع
                المعرفية.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigateTo(searchQuery);
                }}
                className="relative mb-8"
              >
                <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث في ويكيبيديا العربية أو أدخل رابط موقع..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-24 pr-11 text-sm text-slate-900 shadow-sm focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  بحث
                </button>
              </form>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BOOKMARKS.map((bm) => (
                  <button
                    key={bm.url}
                    type="button"
                    onClick={() => navigateTo(bm.url)}
                    className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60 dark:hover:bg-slate-800/80"
                  >
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {bm.title}
                    </span>
                    <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {bm.note}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : isKnownBlocked ? (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              {currentBookmark?.title}
            </h3>
            <p className="mb-5 max-w-md text-sm text-slate-600 dark:text-slate-400">
              هذا الموقع يمنع عرضه داخل إطار فرعي لأسباب أمنية (X-Frame-Options). في نظام وسام
              الفعلي سيفتح مباشرة داخل Chromium أو Falkon بكامل المزايا، ويمكنك الآن فتحه في نافذة
              متصفح مستقلة.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <ExternalLink className="h-4 w-4" />
                فتح الموقع مباشرة
              </a>
              <button
                type="button"
                onClick={() => navigateTo('wisam://home')}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                العودة للرئيسية
              </button>
            </div>
          </div>
        ) : (
          <iframe
            key={`${currentUrl}-${reloadKey}`}
            src={currentUrl}
            title="المتصفح الخفيف"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            className="h-full w-full border-0 bg-white"
          />
        )}
      </div>
    </div>
  );
}
