import { useEffect, useMemo, useState } from 'react';
import { Globe, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { navItems, profileData } from '@/data/profile';
import { useLanguage } from '@/app/providers/languageContext';
import { useTheme } from '@/app/providers/themeContext';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn, scrollToSection } from '../utils/cn';
import { Button } from './Button';

export function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionIds = useMemo(() => [...navItems.map((item) => item.id), 'contact'], []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-200',
        scrolled || mobileOpen
          ? 'bg-[#F8FAFC]/88 dark:bg-[#0B1220]/88 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#2563EB] focus:text-white focus:font-semibold"
      >
        {locale === 'vi' ? 'Chuyển đến nội dung chính' : 'Skip to main content'}
      </a>

      <nav
        aria-label={locale === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4"
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="inline-flex items-center gap-2 sm:gap-2.5 group min-w-0"
        >
          <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl overflow-hidden ring-1 ring-blue-500/30 dark:ring-sky-400/35 shadow-sm shadow-blue-600/20 bg-[#0B1220] flex items-center justify-center shrink-0">
            <img
              src={profileData.logoUrl}
              alt={`${profileData.brandName} logo`}
              width={40}
              height={40}
              className="w-full h-full object-cover scale-125 group-hover:scale-[1.32] transition-transform duration-200"
            />
          </span>
          <span className="font-display font-bold text-[15px] sm:text-lg text-[#0F172A] dark:text-[#E2E8F0] tracking-tight truncate">
            Adrian <span className="text-[#2563EB] dark:text-[#38BDF8]">Nguyen</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'px-3.5 py-2 rounded-xl text-sm font-medium transition-colors',
                    isActive
                      ? 'text-[#2563EB] dark:text-[#38BDF8] bg-blue-50/90 dark:bg-blue-950/50 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60',
                  )}
                >
                  {t(item.label)}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Controls & CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'
            }
            className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-2 rounded-xl text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/70 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark
                ? locale === 'vi'
                  ? 'Chuyển sang giao diện sáng'
                  : 'Switch to light mode'
                : locale === 'vi'
                  ? 'Chuyển sang giao diện tối'
                  : 'Switch to dark mode'
            }
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 bg-slate-100/90 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/70 transition-colors"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
            )}
          </button>

          <Button
            href="#contact"
            size="sm"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden sm:inline-flex"
          >
            <span>{locale === 'vi' ? 'Liên hệ dự án' : 'Hire / Contact'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              mobileOpen
                ? locale === 'vi'
                  ? 'Đóng menu'
                  : 'Close menu'
                : locale === 'vi'
                  ? 'Mở menu'
                  : 'Open menu'
            }
            className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/70"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC]/98 dark:bg-[#0B1220]/98 backdrop-blur-xl"
        >
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    'px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-[#38BDF8] font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70',
                  )}
                >
                  {t(item.label)}
                </a>
              );
            })}
            <div className="pt-2 mt-1 border-t border-slate-200/70 dark:border-slate-800/70">
              <Button
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full"
              >
                <span>{locale === 'vi' ? 'Liên hệ dự án' : 'Hire / Contact'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
