import { Minus, Square, Copy, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { WindowState } from '../types/os';
import { AppIcon } from './AppIcon';

interface DesktopWindowProps {
  win: WindowState;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
  children: ReactNode;
}

export function DesktopWindow({
  win,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: DesktopWindowProps) {
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!win.isOpen || win.isMinimized) return null;

  const effectiveMaximized = win.isMaximized || isMobile;

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (effectiveMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxX = Math.max(0, window.innerWidth - 220);
    const maxY = Math.max(0, window.innerHeight - 100);
    const nextX = Math.min(Math.max(-win.width + 200, dragRef.current.origX + dx), maxX);
    const nextY = Math.min(Math.max(8, dragRef.current.origY + dy), maxY);
    onMove(nextX, nextY);
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    dragRef.current = null;
  };

  const containerStyle = effectiveMaximized
    ? {
        zIndex: win.zIndex,
        top: 0,
        left: 0,
        right: 0,
        bottom: 52,
      }
    : {
        zIndex: win.zIndex,
        top: win.y,
        left: win.x,
        width: win.width,
        height: win.height,
        maxWidth: 'calc(100vw - 16px)',
        maxHeight: 'calc(100vh - 68px)',
      };

  return (
    <section
      role="dialog"
      aria-label={win.title}
      onMouseDown={onFocus}
      style={containerStyle}
      className={`animate-window-open fixed flex flex-col overflow-hidden border transition-shadow duration-150 ${
        effectiveMaximized ? 'rounded-none border-x-0 border-t-0' : 'rounded-xl'
      } ${
        isActive
          ? 'border-slate-300/90 shadow-[0_18px_48px_rgba(15,23,42,0.2)] dark:border-slate-600/80 dark:shadow-[0_20px_54px_rgba(0,0,0,0.55)]'
          : 'border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.1)] dark:border-slate-700/70'
      } bg-white/95 backdrop-blur-xl dark:bg-[#0f172a]/95`}
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize();
        }}
        className={`flex h-10 shrink-0 items-center justify-between gap-3 border-b px-3 ${
          isActive
            ? 'border-slate-200/90 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-900/90'
            : 'border-slate-200/60 bg-slate-100/75 dark:border-slate-800/70 dark:bg-slate-900/70'
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <AppIcon id={win.id} size="sm" />
          <span className="truncate text-[13px] font-semibold text-slate-800 dark:text-slate-100">
            {win.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1" dir="ltr">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            title="إغلاق"
            className="inline-flex h-7 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-red-600 hover:text-white dark:text-slate-300 dark:hover:bg-red-600 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          {!isMobile && (
            <button
              type="button"
              onClick={onToggleMaximize}
              aria-label={win.isMaximized ? 'استعادة الحجم' : 'تكبير'}
              title={win.isMaximized ? 'استعادة الحجم' : 'تكبير'}
              className="inline-flex h-7 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/90 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {win.isMaximized ? (
                <Copy className="h-3 w-3" />
              ) : (
                <Square className="h-3 w-3" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onMinimize}
            aria-label="تصغير"
            title="تصغير"
            className="inline-flex h-7 w-9 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-200/90 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="relative flex-1 overflow-hidden bg-white dark:bg-[#0f172a]">{children}</div>
    </section>
  );
}
