import { ArrowUpRight, ExternalLink, Layers, Sparkles, Users } from 'lucide-react';
import type { FeaturedProject } from '@/data/projects';
import { useLanguage } from '@/app/providers/languageContext';
import { Badge, Button, GitHubIcon } from '@/shared';

interface SpotlightProjectCardProps {
  project: FeaturedProject;
}

export function SpotlightProjectCard({ project }: SpotlightProjectCardProps) {
  const { locale, t } = useLanguage();

  return (
    <article className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8 lg:p-10 border-blue-500/25 dark:border-sky-400/25 relative overflow-hidden">
      {/* Subtle Blue Accent Glow */}
      <div
        className="absolute -top-28 -right-28 w-72 h-72 rounded-full bg-[#2563EB]/10 dark:bg-[#38BDF8]/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Optional Preview Image - strictly hidden when not provided */}
      {project.imageUrl && (
        <div className="mb-7 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800">
          <img
            src={project.imageUrl}
            alt={project.imageAlt ? t(project.imageAlt) : project.name}
            loading="lazy"
            className="w-full max-h-80 object-cover"
          />
        </div>
      )}

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#2563EB] text-white shadow-xs shadow-blue-600/25">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Dự án nổi bật nhất' : 'Featured Spotlight'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70">
              <Users className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#38BDF8]" aria-hidden="true" />
              <span>{t(project.team)}</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] dark:text-[#E2E8F0] tracking-tight">
            {project.name}{' '}
            <span className="font-semibold text-lg sm:text-xl text-slate-600 dark:text-slate-300 block sm:inline mt-1 sm:mt-0">
              – {t(project.subtitle)}
            </span>
          </h3>

          <p className="mt-2.5 text-sm font-mono font-semibold text-[#2563EB] dark:text-[#38BDF8]">
            {locale === 'vi' ? 'Vai trò:' : 'Role:'} {t(project.role)}
          </p>

          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t(project.description)}
          </p>

          <div className="mt-6">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="tech">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>{locale === 'vi' ? 'Xem mã nguồn GitHub' : 'View on GitHub'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>

            {project.demoUrl && (
              <Button
                href={project.demoUrl}
                variant="outline"
                size="md"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Live Demo</span>
              </Button>
            )}
          </div>
        </div>

        {/* Right Microservices Architecture Summary */}
        {project.architectureHighlights && project.architectureHighlights.length > 0 && (
          <div className="lg:col-span-5 w-full">
            <div className="rounded-2xl bg-slate-100/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8] mb-4">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>
                  {locale === 'vi' ? 'Điểm nhấn kiến trúc hệ thống' : 'System Architecture Highlights'}
                </span>
              </div>

              <div className="space-y-3">
                {project.architectureHighlights.map((item) => (
                  <div
                    key={item.label.en}
                    className="rounded-xl bg-white/90 dark:bg-slate-950/60 border border-slate-200/75 dark:border-slate-800/90 p-3.5"
                  >
                    <p className="text-xs font-mono font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                      {t(item.label)}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {t(item.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
