import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BASE_DISTROS,
  BROWSERS,
  calculateIsoSize,
  DEFAULT_ISO_CONFIG,
  DESKTOP_ENVS,
  EXTRA_MODULES,
  generateBuildScript,
  generateGitHubWorkflow,
  ISO_LIMIT_MB,
  OFFICE_SUITES,
} from '../../data/isoOptions';
import type { IsoConfig } from '../../types/os';

interface IsoBuilderAppProps {
  config: IsoConfig;
  onChangeConfig: (next: IsoConfig) => void;
}

type BuilderTab = 'components' | 'github' | 'script' | 'usb-guide';

export function IsoBuilderApp({ config, onChangeConfig }: IsoBuilderAppProps) {
  const [tab, setTab] = useState<BuilderTab>('components');
  const [copied, setCopied] = useState<'script' | 'yaml' | null>(null);

  const calc = useMemo(() => calculateIsoSize(config), [config]);
  const script = useMemo(() => generateBuildScript(config), [config]);
  const workflowYaml = useMemo(() => generateGitHubWorkflow(config), [config]);
  const barPercent = Math.min(100, Math.round((calc.finalIsoMb / ISO_LIMIT_MB) * 100));

  const handleCopy = async (text: string, kind: 'script' | 'yaml') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 dark:bg-[#0b1220]">
      {/* Top summary strip */}
      <div className="border-b border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              مُنشئ نسخة نظام وسام (هدف ≤ 500 ميغا)
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              اختر مكونات نظام وسام ثم حمّل ملف GitHub Actions لبناء ملف ISO تلقائياً في السحابة
              مجاناً دون تثبيت Linux على جهازك.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeConfig(DEFAULT_ISO_CONFIG)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              الافتراضي
            </button>
            <button
              type="button"
              onClick={() =>
                handleDownloadFile(
                  workflowYaml,
                  'build-wisam-iso.yml',
                  'text/yaml;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              تحميل ملف GitHub (.yml)
            </button>
          </div>
        </div>

        {/* Live Size Meter */}
        <div className="mt-4 grid grid-cols-1 items-center gap-4 border-t border-slate-100 pt-4 sm:grid-cols-[1fr_auto] dark:border-slate-800">
          <div>
            <div className="mb-1.5 flex items-baseline justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                الحجم المضغوط المتوقع لملف ISO (SquashFS {config.compression.toUpperCase()})
              </span>
              <span
                className={`tabular-nums font-semibold ${
                  calc.isWithinLimit
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-red-600 dark:text-red-400'
                }`}
              >
                {calc.finalIsoMb} / {ISO_LIMIT_MB} ميغا ·{' '}
                {calc.isWithinLimit
                  ? `متبقٍ ${calc.remainingMb} ميغا`
                  : `تجاوز بمقدار ${Math.abs(calc.remainingMb)} ميغا`}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  calc.isWithinLimit ? 'bg-blue-600' : 'bg-red-600'
                }`}
                style={{ width: `${barPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs text-slate-600 dark:text-slate-400">
            <div>
              <div className="text-[11px] text-slate-500">الذاكرة عند التشغيل</div>
              <div className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                ~{calc.estimatedRamMb} ميغا RAM
              </div>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
            <div>
              <div className="text-[11px] text-slate-500">حزم البناء</div>
              <div className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                {calc.debianPackages.length} حزمة
              </div>
            </div>
          </div>
        </div>

        {/* Segmented tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit dark:bg-slate-800">
          {(
            [
              { id: 'components', label: 'اختيار المكونات' },
              { id: 'github', label: 'بناء سحابي عبر GitHub' },
              { id: 'script', label: 'سكربت Linux (.sh)' },
              { id: 'usb-guide', label: 'الحرق على USB' },
            ] as { id: BuilderTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === t.id
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Body */}
      <div className="os-scroll flex-1 overflow-y-auto p-5">
        {tab === 'components' && (
          <div className="mx-auto max-w-5xl space-y-6">
            <OptionGroup
              title="1. النواة والنظام الأساسي"
              options={BASE_DISTROS}
              selectedId={config.baseDistro}
              onSelect={(id) =>
                onChangeConfig({ ...config, baseDistro: id as IsoConfig['baseDistro'] })
              }
            />

            <OptionGroup
              title="2. واجهة سطح المكتب (شبيهة بويندوز)"
              options={DESKTOP_ENVS}
              selectedId={config.desktopEnv}
              onSelect={(id) =>
                onChangeConfig({ ...config, desktopEnv: id as IsoConfig['desktopEnv'] })
              }
            />

            <OptionGroup
              title="3. متصفح الإنترنت"
              options={BROWSERS}
              selectedId={config.browser}
              onSelect={(id) =>
                onChangeConfig({ ...config, browser: id as IsoConfig['browser'] })
              }
            />

            <OptionGroup
              title="4. حزمة الأوفيس وقارئ PDF"
              options={OFFICE_SUITES}
              selectedId={config.officeSuite}
              onSelect={(id) =>
                onChangeConfig({ ...config, officeSuite: id as IsoConfig['officeSuite'] })
              }
            />

            {/* Extras */}
            <section>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  5. الطباعة والخطوط العربية والشبكة
                </h3>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500">خوارزمية الضغط:</span>
                  <div className="flex items-center gap-1 rounded-md bg-slate-200/70 p-0.5 dark:bg-slate-800">
                    {(['xz', 'zstd'] as const).map((comp) => (
                      <button
                        key={comp}
                        type="button"
                        onClick={() => onChangeConfig({ ...config, compression: comp })}
                        className={`rounded px-2.5 py-1 font-mono text-[11px] font-medium ${
                          config.compression === comp
                            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {comp === 'xz' ? 'XZ (أصغر حجم)' : 'ZSTD (أسرع إقلاع)'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                {EXTRA_MODULES.map((mod) => {
                  const checked = config[mod.key];
                  return (
                    <label
                      key={mod.key}
                      className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            onChangeConfig({ ...config, [mod.key]: e.target.checked })
                          }
                          className="mt-1 h-4 w-4 rounded accent-blue-600"
                        />
                        <div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {mod.label}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {mod.description}
                          </div>
                        </div>
                      </div>
                      <span className="tabular-nums shrink-0 font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                        +{mod.isoMb} MB
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {tab === 'github' && (
          <div className="mx-auto max-w-4xl space-y-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-slate-100">
                خطوات بناء وتحميل ملف ISO تلقائياً على GitHub (مجاناً)
              </h3>
              <ol className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <li className="flex gap-2.5">
                  <span className="tabular-nums inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    1
                  </span>
                  <span>
                    أنشئ مستودعاً جديداً مجانياً على <span className="font-medium">github.com</span>{' '}
                    (بأي اسم مثل <code dir="ltr" className="font-mono">wisam-os</code>).
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="tabular-nums inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    2
                  </span>
                  <span>
                    اختر <span className="font-medium">Add file → Create new file</span> واكتب المسار{' '}
                    <code dir="ltr" className="font-mono text-blue-700 dark:text-blue-400">
                      .github/workflows/build-wisam-iso.yml
                    </code>{' '}
                    ثم الصق المحتوى أدناه واضغط <span className="font-medium">Commit changes</span>.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="tabular-nums inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    3
                  </span>
                  <span>
                    انتقل لتبويب <span className="font-medium">Actions</span>، واختر{' '}
                    <span className="font-medium">Build Wisam OS ISO</span> (أو اضغط{' '}
                    <span className="font-medium">Run workflow</span>). سيستغرق البناء نحو 8–12
                    دقيقة.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="tabular-nums inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    4
                  </span>
                  <span>
                    بعد ظهور علامة الصح الخضراء، انزل إلى قسم{' '}
                    <span className="font-medium">Artifacts</span> وحمّل{' '}
                    <code dir="ltr" className="font-mono">wisam-os-amd64-iso</code> لتحصل على ملف{' '}
                    <code dir="ltr" className="font-mono">wisam-os-amd64.iso</code> جاهز للحرق على
                    USB.
                  </span>
                </li>
              </ol>
              <p className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                تم تحديث ملف البناء ليستخدم{' '}
                <code dir="ltr" className="font-mono">
                  debootstrap + mksquashfs + grub-mkrescue
                </code>{' '}
                بدلاً من{' '}
                <code dir="ltr" className="font-mono">
                  live-build
                </code>{' '}
                لتفادي أخطاء مستودع الأمان ومؤشر{' '}
                <code dir="ltr" className="font-mono">
                  Contents
                </code>{' '}
                المشهورة على خوادم Ubuntu في GitHub Actions.
              </p>
            </div>

            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-slate-600 dark:text-slate-400" dir="ltr">
                  .github/workflows/build-wisam-iso.yml
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(workflowYaml, 'yaml')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {copied === 'yaml' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied === 'yaml' ? 'تم النسخ' : 'نسخ ملف YAML'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadFile(
                        workflowYaml,
                        'build-wisam-iso.yml',
                        'text/yaml;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    تحميل .yml
                  </button>
                </div>
              </div>

              <pre
                dir="ltr"
                className="os-scroll max-h-[420px] overflow-auto rounded-xl border border-slate-800 bg-[#0b1220] p-5 font-mono text-xs leading-relaxed text-slate-200"
              >
                {workflowYaml}
              </pre>
            </div>
          </div>
        )}

        {tab === 'script' && (
          <div className="mx-auto max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                سكربت محلي للتشغيل على Linux أو WSL2 · الحجم المتوقع{' '}
                <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                  {calc.finalIsoMb} MB
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(script, 'script')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {copied === 'script' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied === 'script' ? 'تم النسخ' : 'نسخ السكربت'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleDownloadFile(
                      script,
                      `build-wisam-os-${config.baseDistro}.sh`,
                      'text/x-shellscript;charset=utf-8'
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  تحميل .sh
                </button>
              </div>
            </div>

            <pre
              dir="ltr"
              className="os-scroll max-h-[500px] overflow-auto rounded-xl border border-slate-800 bg-[#0b1220] p-5 font-mono text-xs leading-relaxed text-slate-200"
            >
              {script}
            </pre>
          </div>
        )}

        {tab === 'usb-guide' && (
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-slate-100">
                خطوات حرق ملف wisam-os-amd64.iso على فلاش USB
              </h3>

              <ol className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex gap-3">
                  <span className="tabular-nums inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    1
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      فك ضغط الملف المُنزّل من GitHub Artifacts
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      ستحصل على ملف مضغوط يحتوي على <code dir="ltr" className="font-mono">wisam-os-amd64.iso</code>.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="tabular-nums inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    2
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      انسخه باستخدام Rufus أو Ventoy
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      اختر فلاش USB بحجم 1 جيجابايت أو أكثر ثم اختر ملف الـ ISO واضغط Start (أو
                      اسحبه مباشرة داخل فلاش Ventoy).
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="tabular-nums inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    3
                  </span>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      أقلع من الفلاش
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      أعد تشغيل الجهاز واضغط زر قائمة الإقلاع (F12 أو F9 أو Esc حسب نوع الجهاز)، ثم
                      اختر الفلاش وسيعمل نظام وسام مباشرة مع دعم العربية (Alt+Shift للتبديل بين
                      اللغتين).
                    </p>
                  </div>
                </li>
              </ol>

              <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                متطلبات التشغيل: معالج 64-bit · ذاكرة عشوائية 1 جيجابايت على الأقل (يُنصح بـ 2
                جيجابايت فأكثر).
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface OptionGroupProps {
  title: string;
  options: {
    id: string;
    label: string;
    description: string;
    isoMb: number;
    ramMb: number;
    recommended?: boolean;
  }[];
  selectedId: string;
  onSelect: (id: string) => void;
}

function OptionGroup({ title, options, selectedId, onSelect }: OptionGroupProps) {
  return (
    <section>
      <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">{title}</h3>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {options.map((opt) => {
          const active = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`flex flex-col items-start justify-between rounded-xl border p-4 text-right transition-colors ${
                active
                  ? 'border-blue-600 bg-blue-50/60 dark:border-blue-500 dark:bg-blue-950/35'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {opt.label}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {opt.description}
                </p>
              </div>
              <div className="mt-3 flex w-full items-center justify-between border-t border-slate-200/70 pt-2.5 text-[11px] dark:border-slate-800">
                <span className="tabular-nums font-mono font-semibold text-slate-800 dark:text-slate-200">
                  {opt.isoMb} MB · RAM {opt.ramMb} MB
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {active ? 'مُختار' : opt.recommended ? 'موصى به' : ''}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
