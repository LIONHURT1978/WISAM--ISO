export type AppId =
  | 'word'
  | 'sheets'
  | 'browser'
  | 'print'
  | 'files'
  | 'iso-builder'
  | 'settings';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WordDocument {
  id: string;
  title: string;
  contentHtml: string;
  updatedAt: string;
}

export interface SheetDocument {
  id: string;
  title: string;
  rows: number;
  cols: number;
  cells: Record<string, string>;
  updatedAt: string;
}

export interface PrintJob {
  id: string;
  title: string;
  sourceType: 'word' | 'sheet' | 'test';
  sourceId?: string;
  htmlSnapshot: string;
  paperSize: 'A4' | 'Letter' | 'A5';
  orientation: 'portrait' | 'landscape';
  copies: number;
  grayscale: boolean;
  printerName: string;
  createdAt: string;
  status: 'مكتملة' | 'قيد الإعداد';
}

export interface PrinterDevice {
  id: string;
  name: string;
  connection: string;
  driver: string;
  isDefault: boolean;
}

export interface DesktopSettings {
  theme: 'light' | 'dark';
  wallpaper: 'light-glass' | 'dark-lotus' | 'slate-horizon' | 'pearl-mist';
  defaultPrinterId: string;
  showDesktopIcons: boolean;
  accent: 'cobalt' | 'teal' | 'slate';
}

export interface IsoConfig {
  baseDistro: 'alpine-64' | 'debian-min';
  desktopEnv: 'icewm' | 'openbox-tint2' | 'xfce-lite';
  browser: 'falkon' | 'chromium-lite' | 'firefox-esr';
  officeSuite: 'abiword-gnumeric' | 'libreoffice-min' | 'web-pwa';
  includeCups: boolean;
  includeHpDriver: boolean;
  includeEpsonCanon: boolean;
  includeArabicFonts: boolean;
  includeWifiFirmware: boolean;
  compression: 'xz' | 'zstd';
}

export interface PrintPayload {
  title: string;
  html: string;
  paperSize: 'A4' | 'Letter' | 'A5';
  orientation: 'portrait' | 'landscape';
  grayscale: boolean;
}
