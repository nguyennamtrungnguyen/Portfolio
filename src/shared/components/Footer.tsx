import { ArrowUp, Download, Eye, Mail } from 'lucide-react';
import { navItems, profileData } from '@/data/profile';
import { useCvModal } from '@/app/providers/cvModalContext';
import { useLanguage } from '@/app/providers/languageContext';
import { FacebookIcon, GitHubIcon, LinkedInIcon, ZaloIcon } from '../icons/SocialIcons';
import { scrollToSection } from '../utils/cn';
import { Button } from './Button';

export function Footer() {
  const { locale, t } = useLanguage();
  const { openCvModal } = useCvModal();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      label: 'GitHub',
      href: profileData.contacts.githubUrl,
      icon: <GitHubIcon className="w-4 h-4" />,
    },
    {
      label: 'LinkedIn',
      href: profileData.contacts.linkedinUrl,
      icon: <LinkedInIcon className="w-4 h-4" />,
    },
    {
      label: 'Zalo',
      href: profileData.contacts.zaloUrl,
      icon: <ZaloIcon className="w-4 h-4" />,
    },
    {
      label: 'Facebook',
      href: profileData.contacts.facebookUrl,
      icon: <FacebookIcon className="w-4 h-4" />,
    },
    {
      label: 'Email',
      href: `mailto:${profileData.contacts.email}`,
      icon: <Mail className="w-4 h-4" aria-hidden="true" />,
    },
  ];

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#090F1C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {/* Top Footer CTA Strip */}
        <div className="surface-card rounded-2xl p-6 sm:p-8 mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8] mb-1.5">
              {locale === 'vi' ? 'Sẵn sàng đồng hành' : 'Ready to collaborate'}
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#E2E8F0]">
              {locale === 'vi'
                ? 'Đang tìm thực tập sinh Kỹ thuật phần mềm hoặc cần làm Website / App?'
                : 'Looking for a Software Engineering Intern or need a Web / Mobile project built?'}
            </h3>
          </div>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
            <Button
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              className="col-span-2 sm:col-span-1 w-full sm:w-auto"
            >
              {locale === 'vi' ? 'Liên hệ dự án' : 'Start a Conversation'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={openCvModal}
              className="w-full sm:w-auto px-3 sm:px-5"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Xem CV' : 'View CV'}</span>
            </Button>
            <Button
              href={profileData.cvUrl}
              download={profileData.cvDownloadName}
              variant="outline"
              className="w-full sm:w-auto px-3 sm:px-5"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Tải CV' : 'Download CV'}</span>
            </Button>
          </div>
        </div>

        {/* Middle Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200/70 dark:border-slate-800/70">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl overflow-hidden ring-1 ring-blue-500/30 dark:ring-sky-400/35 bg-[#0B1220] flex items-center justify-center shrink-0">
                <img
                  src={profileData.logoUrl}
                  alt={`${profileData.brandName} logo`}
                  width={36}
                  height={36}
                  loading="lazy"
                  className="w-full h-full object-cover scale-125"
                />
              </span>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base text-[#0F172A] dark:text-[#E2E8F0] leading-tight">
                  {profileData.brandName}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {profileData.name}
                </span>
              </div>
            </div>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 max-w-md">
              {t(profileData.education.university)} • {t(profileData.education.major)}
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-colors"
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Copyright & Socials */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left">
            © {currentYear} {profileData.name}.{' '}
            {locale === 'vi'
              ? 'Xây dựng với React, TypeScript & Tailwind CSS.'
              : 'Built with React, TypeScript & Tailwind CSS.'}
          </p>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="p-2.25 rounded-xl text-slate-600 dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-[#38BDF8] hover:bg-blue-50 dark:hover:bg-slate-800/80 border border-transparent hover:border-blue-200/70 dark:hover:border-slate-700 transition-colors"
              >
                {social.icon}
              </a>
            ))}

            <button
              type="button"
              onClick={() => scrollToSection('#hero')}
              aria-label={locale === 'vi' ? 'Cuộn lên đầu trang' : 'Back to top'}
              className="ml-1 p-2.25 rounded-xl text-slate-600 dark:text-slate-400 hover:text-[#2563EB] dark:hover:text-[#38BDF8] bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
