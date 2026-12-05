import type { ReactNode } from 'react';
import { cn } from '../utils/cn';
import { Badge } from './Badge';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  subtleBg?: boolean;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  subtleBg = false,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(
        'py-20 sm:py-24 lg:py-28 relative',
        subtleBg && 'bg-slate-100/70 dark:bg-slate-900/45 border-y border-slate-200/60 dark:border-slate-800/60',
        className,
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 sm:mb-14">
            {eyebrow && (
              <div className="mb-3">
                <Badge variant="accent">{eyebrow}</Badge>
              </div>
            )}
            <h2
              id={`${id}-heading`}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] dark:text-[#E2E8F0] tracking-tight"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-3.5 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
