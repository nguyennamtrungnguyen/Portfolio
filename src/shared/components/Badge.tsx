import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'tech' | 'status' | 'accent' | 'neutral';
  pulse?: boolean;
  className?: string;
}

const badgeVariants = {
  tech: 'font-mono text-xs font-medium bg-blue-50/90 dark:bg-blue-950/55 text-[#1D4ED8] dark:text-sky-300 border border-blue-200/80 dark:border-blue-800/60 px-2.5 py-1 rounded-lg',
  status:
    'text-xs sm:text-sm font-semibold bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 dark:border-emerald-400/30 px-3.5 py-1.5 rounded-full',
  accent:
    'font-mono text-xs font-semibold uppercase tracking-wider bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] border border-blue-600/20 dark:border-sky-400/25 px-3 py-1 rounded-full',
  neutral:
    'text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70 px-2.5 py-1 rounded-lg',
};

export function Badge({
  children,
  variant = 'tech',
  pulse = false,
  className,
}: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', badgeVariants[variant], className)}>
      {pulse && (
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
        </span>
      )}
      {children}
    </span>
  );
}
