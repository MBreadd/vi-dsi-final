import React from 'react';

interface SlideShellProps {
  kicker: string;
  title: string;
  subtitle?: string;
  rightBadge?: React.ReactNode;
  children: React.ReactNode;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  kicker,
  title,
  subtitle,
  rightBadge,
  children,
}) => {
  return (
    <div className="h-full w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-4 flex flex-col gap-3 min-h-0 overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-2.5 shrink-0">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-widest text-blue-700 mb-0.5">
            {kicker}
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-display leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>
        {rightBadge && <div className="shrink-0">{rightBadge}</div>}
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
    </div>
  );
};
