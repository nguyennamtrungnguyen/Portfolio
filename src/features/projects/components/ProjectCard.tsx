import { ArrowUpRight, ExternalLink, UserCheck } from 'lucide-react';
import type { FeaturedProject } from '@/data/projects';
import { useLanguage } from '@/app/providers/languageContext';
import { Badge, Button, GitHubIcon } from '@/shared';

interface ProjectCardProps {
  project: FeaturedProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { locale, t } = useLanguage();

  return (
    <article className="surface-card surface-card-hover rounded-3xl p-6 sm:p-7 flex flex-col h-full">
      {/* Optional Image - hidden if not provided */}
      {project.imageUrl && (
        <div className="mb-5 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800">
          <img
            src={project.imageUrl}
            alt={project.imageAlt ? t(project.imageAlt) : project.name}
            loading="lazy"
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#2563EB] dark:text-[#38BDF8]">
          <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t(project.role)}</span>
        </span>
        <Badge variant="neutral">{t(project.team)}</Badge>
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#E2E8F0] tracking-tight">
        {project.name}
      </h3>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
        {t(project.subtitle)}
      </p>

      <p className="mt-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
        {t(project.description)}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <Badge key={tech} variant="tech">
            {tech}
          </Badge>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-3 mt-auto">
        <Button
          href={project.githubUrl}
          variant="secondary"
          size="sm"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon className="w-4 h-4" />
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>

        {project.demoUrl && (
          <Button
            href={project.demoUrl}
            variant="outline"
            size="sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{locale === 'vi' ? 'Xem Demo' : 'Live Demo'}</span>
          </Button>
        )}
      </div>
    </article>
  );
}
