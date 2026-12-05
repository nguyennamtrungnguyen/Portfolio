import { useState } from 'react';
import {
  ArrowRight,
  Download,
  Eye,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { profileData } from '@/data/profile';
import { useCvModal } from '@/app/providers/cvModalContext';
import { useLanguage } from '@/app/providers/languageContext';
import {
  Badge,
  Button,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  Reveal,
  ZaloIcon,
  scrollToSection,
} from '@/shared';

export function HeroSection() {
  const { locale, t } = useLanguage();
  const { openCvModal } = useCvModal();
  const [imgError, setImgError] = useState(false);

  const socialItems = [
    {
      label: 'GitHub',
      href: profileData.contacts.githubUrl,
      icon: <GitHubIcon className="w-4.5 h-4.5" />,
    },
    {
      label: 'LinkedIn',
      href: profileData.contacts.linkedinUrl,
      icon: <LinkedInIcon className="w-4.5 h-4.5" />,
    },
    {
      label: 'Zalo',
      href: profileData.contacts.zaloUrl,
      icon: <ZaloIcon className="w-4.5 h-4.5" />,
    },
    {
      label: 'Facebook',
      href: profileData.contacts.facebookUrl,
      icon: <FacebookIcon className="w-4.5 h-4.5" />,
    },
    {
      label: 'Email',
      href: `mailto:${profileData.contacts.email}`,
      icon: <Mail className="w-4.5 h-4.5" aria-hidden="true" />,
    },
  ];

  return (
    <section
      id="hero"
      aria-label={locale === 'vi' ? 'Giới thiệu mở đầu' : 'Hero introduction'}
      className="relative pt-28 pb-20 sm:pt-34 sm:pb-24 lg:pt-38 lg:pb-28 overflow-hidden hero-mesh"
    >
      <div className="absolute inset-0 subtle-grid pointer-events-none opacity-70" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
                {profileData.availableForFreelance && (
                  <Badge variant="status" pulse className="text-xs px-3 py-1.25">
                    {t(profileData.freelanceBadge)}
                  </Badge>
                )}
                <Badge variant="accent" className="text-[11px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-xl sm:rounded-full">
                  {t(profileData.internshipBadge)}
                </Badge>
              </div>

              <p className="text-sm sm:text-base font-mono font-medium text-[#2563EB] dark:text-[#38BDF8] mb-2.5">
                {locale === 'vi' ? 'Xin chào, mình là' : "Hi, I'm"}
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-[#0F172A] dark:text-[#E2E8F0] leading-[1.12]">
                <span className="text-gradient-blue">{profileData.name}</span>
              </h1>

              <p className="mt-4 text-lg sm:text-xl font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                {t(profileData.role)}
              </p>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                {t(profileData.shortBio)}
              </p>

              {/* Primary CTAs: Clean 2x2 grid on mobile, inline flex on sm+ */}
              <div className="mt-7 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                <Button
                  href="#contact"
                  size="lg"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="col-span-2 sm:col-span-1 w-full sm:w-auto"
                >
                  <span>{locale === 'vi' ? 'Liên hệ dự án' : 'Contact for Project'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Button>

                <Button
                  href="#projects"
                  variant="secondary"
                  size="lg"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#projects');
                  }}
                  className="col-span-2 sm:col-span-1 w-full sm:w-auto"
                >
                  <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Xem dự án' : 'View Projects'}</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={openCvModal}
                  className="w-full sm:w-auto px-3 sm:px-6"
                >
                  <Eye className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Xem CV' : 'View CV'}</span>
                </Button>

                <Button
                  href={profileData.cvUrl}
                  download={profileData.cvDownloadName}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto px-3 sm:px-6"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Tải CV' : 'Download CV'}</span>
                </Button>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                  {locale === 'vi' ? 'Kết nối:' : 'Connect:'}
                </span>
                <div className="flex items-center gap-2">
                  {socialItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      aria-label={item.label}
                      title={item.label}
                      className="p-2.5 rounded-xl surface-card hover:border-[#2563EB]/50 dark:hover:border-[#38BDF8]/50 text-slate-600 dark:text-slate-300 hover:text-[#2563EB] dark:hover:text-[#38BDF8] transition-all hover:-translate-y-0.5"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Developer Snapshot Card */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="surface-card rounded-3xl p-6 sm:p-7 relative overflow-hidden">
                <div
                  className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-[#2563EB]/12 dark:bg-[#38BDF8]/12 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Profile Header */}
                <div className="flex items-center gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800/80">
                  {!imgError && profileData.avatarUrl ? (
                    <img
                      src={profileData.avatarUrl}
                      alt={`Ảnh đại diện của ${profileData.name}`}
                      width={68}
                      height={68}
                      onError={() => setImgError(true)}
                      className="w-16 h-16 sm:w-17 sm:h-17 rounded-2xl object-cover ring-2 ring-[#2563EB]/25 dark:ring-[#38BDF8]/30 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
                      {profileData.initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h2 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0] leading-snug">
                      {profileData.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-start gap-1.5 mt-1">
                      <GraduationCap
                        className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{t(profileData.education.university)}</span>
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                      {t(profileData.education.major)} • 2027
                    </p>
                  </div>
                </div>

                {/* Technical Profile Pillars */}
                <div className="py-5 space-y-3.5">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5">
                      <Terminal className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Backend &amp; AI
                      </p>
                      <p className="text-sm font-medium text-[#0F172A] dark:text-[#E2E8F0]">
                        Java, Spring Boot, Spring Cloud Gateway, Spring AI (RAG)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Web &amp; Mobile
                      </p>
                      <p className="text-sm font-medium text-[#0F172A] dark:text-[#E2E8F0]">
                        React, Redux Toolkit, TypeScript, Tailwind CSS, React Native, Expo
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {locale === 'vi' ? 'Mục tiêu hiện tại' : 'Current Focus'}
                      </p>
                      <p className="text-sm font-medium text-[#0F172A] dark:text-[#E2E8F0]">
                        {locale === 'vi'
                          ? 'Thực tập Software Engineering & Nhận dự án Freelance Web/App'
                          : 'Software Engineering Internship & Freelance Web/Mobile Projects'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Code-style footer tag */}
                <div className="rounded-2xl bg-slate-100/90 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2">
                  <span className="truncate">
                    <span className="text-[#2563EB] dark:text-[#38BDF8]">stack</span>: &quot;End-to-End
                    Web &amp; Mobile&quot;
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-blue-600/10 dark:bg-sky-400/15 text-[#2563EB] dark:text-[#38BDF8] font-semibold shrink-0">
                    IUH &apos;27
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
