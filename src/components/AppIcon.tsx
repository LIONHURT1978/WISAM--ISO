import {
  FileText,
  FolderOpen,
  Globe,
  HardDriveDownload,
  Printer,
  Settings,
  Table2,
} from 'lucide-react';
import type { AppId } from '../types/os';

export interface AppMeta {
  id: AppId;
  name: string;
  shortName: string;
  subtitle: string;
  sizeNote: string;
  bgClass: string;
}

export const APP_CATALOG: AppMeta[] = [
  {
    id: 'iso-builder',
    name: 'مُنشئ النسخة ≤ 500 ميغا',
    shortName: 'مُنشئ ISO',
    subtitle: 'تخصيص وتوليد سكربت Linux ISO شبيه بويندوز',
    sizeNote: 'أداة النظام',
    bgClass: 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white',
  },
  {
    id: 'word',
    name: 'محرر المستندات',
    shortName: 'المستندات',
    subtitle: 'Word خفيف مع دعم العربية والطباعة',
    sizeNote: 'AbiWord · 24 ميغا',
    bgClass: 'bg-gradient-to-br from-sky-600 to-blue-700 text-white',
  },
  {
    id: 'sheets',
    name: 'الجداول الحسابية',
    shortName: 'الجداول',
    subtitle: 'معادلات وميزانيات وتصدير CSV',
    sizeNote: 'Gnumeric · 15 ميغا',
    bgClass: 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white',
  },
  {
    id: 'browser',
    name: 'المتصفح الخفيف',
    shortName: 'المتصفح',
    subtitle: 'تصفح الويب والمفضلة والبحث السريع',
    sizeNote: 'Chromium / Falkon',
    bgClass: 'bg-gradient-to-br from-cyan-600 to-blue-600 text-white',
  },
  {
    id: 'print',
    name: 'مركز الطباعة',
    shortName: 'الطباعة',
    subtitle: 'CUPS وطباعة مباشرة بدون تعريفات ثقيلة',
    sizeNote: 'IPP · 24 ميغا',
    bgClass: 'bg-gradient-to-br from-slate-600 to-slate-800 text-white',
  },
  {
    id: 'files',
    name: 'إدارة الملفات',
    shortName: 'الملفات',
    subtitle: 'تصفح المستندات والجداول وتوزيع المساحة',
    sizeNote: 'PCManFM',
    bgClass: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white',
  },
  {
    id: 'settings',
    name: 'الإعدادات',
    shortName: 'الإعدادات',
    subtitle: 'المظهر، الخلفية، والطابعة الافتراضية',
    sizeNote: 'النظام',
    bgClass: 'bg-gradient-to-br from-slate-500 to-slate-700 text-white',
  },
];

export function getAppMeta(id: AppId): AppMeta {
  return APP_CATALOG.find((a) => a.id === id) ?? APP_CATALOG[0];
}

interface AppIconProps {
  id: AppId;
  size?: 'sm' | 'md' | 'lg';
}

export function AppIcon({ id, size = 'md' }: AppIconProps) {
  const meta = getAppMeta(id);
  const boxClass =
    size === 'sm'
      ? 'h-6 w-6 rounded-md'
      : size === 'lg'
        ? 'h-11 w-11 rounded-xl shadow-sm'
        : 'h-9 w-9 rounded-lg shadow-sm';
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : size === 'lg' ? 'h-5 w-5' : 'h-4.5 w-4.5';

  const IconComponent = (() => {
    switch (id) {
      case 'word':
        return FileText;
      case 'sheets':
        return Table2;
      case 'browser':
        return Globe;
      case 'print':
        return Printer;
      case 'files':
        return FolderOpen;
      case 'iso-builder':
        return HardDriveDownload;
      case 'settings':
        return Settings;
    }
  })();

  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${boxClass} ${meta.bgClass}`}>
      <IconComponent className={iconClass} strokeWidth={2} />
    </span>
  );
}
