import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useLanguage } from '@/app/providers/languageContext';
import {
  Badge,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  ZaloIcon,
} from '@/shared';

export function DirectContactPanel() {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = profileData.contacts.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const quickChannels = [
    {
      name: 'Zalo',
      detail: profileData.contacts.phone,
      href: profileData.contacts.zaloUrl,
      icon: <ZaloIcon className="w-5 h-5" />,
      highlight: true,
    },
    {
      name: 'Email',
      detail: profileData.contacts.email,
      href: `mailto:${profileData.contacts.email}`,
      icon: <Mail className="w-5 h-5" aria-hidden="true" />,
      highlight: false,
    },
    {
      name: 'LinkedIn',
      detail: 'Nguyễn Nam Trung Nguyên',
      href: profileData.contacts.linkedinUrl,
      icon: <LinkedInIcon className="w-5 h-5" />,
      highlight: false,
    },
    {
      name: 'GitHub',
      detail: '@nguyennamtrungnguyen',
      href: profileData.contacts.githubUrl,
      icon: <GitHubIcon className="w-5 h-5" />,
      highlight: false,
    },
    {
      name: 'Facebook',
      detail: 'trungnguyen1501.05',
      href: profileData.contacts.facebookUrl,
      icon: <FacebookIcon className="w-5 h-5" />,
      highlight: false,
    },
  ];

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full">
      <div>
        {profileData.availableForFreelance && (
          <div className="mb-4">
            <Badge variant="status" pulse>
              {t(profileData.freelanceBadge)}
            </Badge>
          </div>
        )}

        <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#E2E8F0]">
          {locale === 'vi' ? 'Liên hệ trực tiếp nhanh' : 'Quick Direct Channels'}
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {locale === 'vi'
            ? 'Bạn có thể nhắn trực tiếp qua Zalo hoặc gửi Email. Mình sẽ phản hồi sớm nhất có thể.'
            : 'Reach out directly via Zalo or Email. I will get back to you as soon as possible.'}
        </p>

        {/* Email Copy Box */}
        <div className="mt-5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 p-3.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Email
            </p>
            <p className="text-xs sm:text-sm font-mono font-medium text-[#0F172A] dark:text-[#E2E8F0] truncate">
              {profileData.contacts.email}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={locale === 'vi' ? 'Sao chép địa chỉ email' : 'Copy email address'}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-[#2563EB] dark:text-[#38BDF8] border border-slate-200 dark:border-slate-700 hover:border-[#2563EB]/50 transition-colors shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                <span>{locale === 'vi' ? 'Đã chép' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Contact Links */}
        <div className="mt-5 space-y-2.5">
          {quickChannels.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className={
                channel.highlight
                  ? 'flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm shadow-blue-600/25 transition-all group'
                  : 'flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/60 hover:bg-blue-50/80 dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800 hover:border-[#2563EB]/40 dark:hover:border-[#38BDF8]/40 transition-all group'
              }
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={
                    channel.highlight
                      ? 'p-2 rounded-xl bg-white/15 text-white shrink-0'
                      : 'p-2 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] shrink-0'
                  }
                >
                  {channel.icon}
                </span>
                <div className="min-w-0">
                  <p
                    className={
                      channel.highlight
                        ? 'text-sm font-bold text-white'
                        : 'text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]'
                    }
                  >
                    {channel.name}
                  </p>
                  <p
                    className={
                      channel.highlight
                        ? 'text-xs font-mono text-blue-100 truncate'
                        : 'text-xs font-mono text-slate-500 dark:text-slate-400 truncate'
                    }
                  >
                    {channel.detail}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                className={
                  channel.highlight
                    ? 'w-4 h-4 text-white shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform'
                    : 'w-4 h-4 text-slate-400 group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform'
                }
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
