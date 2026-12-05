import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm shadow-blue-600/25 hover:shadow-md hover:shadow-blue-600/35 border border-transparent',
  secondary:
    'bg-blue-600/10 hover:bg-blue-600/16 text-[#1D4ED8] dark:bg-sky-400/12 dark:hover:bg-sky-400/20 dark:text-[#38BDF8] border border-blue-600/20 dark:border-sky-400/25',
  outline:
    'bg-white/75 dark:bg-slate-900/60 hover:bg-blue-50/80 dark:hover:bg-slate-800/80 text-[#0F172A] dark:text-[#E2E8F0] border border-slate-200/90 dark:border-slate-700/80 hover:border-[#2563EB]/45 dark:hover:border-[#38BDF8]/45',
  ghost:
    'bg-transparent hover:bg-slate-200/60 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs font-semibold rounded-xl gap-1.5',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-xl gap-2',
  lg: 'px-6 py-3.25 text-sm sm:text-base font-semibold rounded-2xl gap-2.5',
};

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props;

  const hasCustomDisplay =
    typeof className === 'string' &&
    /\b(hidden|flex|inline-flex|block|inline-block|grid)\b/.test(className);

  const classes = cn(
    !hasCustomDisplay && 'inline-flex',
    'items-center justify-center transition-all duration-200 active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none cursor-pointer select-none',
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
