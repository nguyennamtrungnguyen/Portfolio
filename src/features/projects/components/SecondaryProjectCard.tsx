import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import type { SecondaryProject } from '@/data/projects';
import { useLanguage } from '@/app/providers/languageContext';
import { GitHubIcon } from '@/shared';

interface SecondaryProjectCardProps {
  project: SecondaryProject;
}

export function SecondaryProjectCard({ project }: SecondaryProjectCardProps) {
  const { t } = useLanguage();

  return (
    <a
      href={project.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="surface-card surface-card-hover rounded-2xl p-5 flex items-start justify-between gap-4 group h-full"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#38BDF8] mb-2">
          <FolderGit2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
            {t(project.tag)}
          </span>
        </div>
        <h4 className="font-mono text-sm sm:text-base font-semibold text-[#0F172A] dark:text-[#E2E8F0] group-hover:text-[#2563EB] dark:group-hover:text-[#38BDF8] transition-colors break-words">
          {project.name}
        </h4>
      </div>

      <span
        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 group-hover:bg-[#2563EB] group-hover:text-white transition-colors shrink-0"
        aria-hidden="true"
      >
        <span className="sr-only">GitHub</span>
        <GitHubIcon className="w-4 h-4 hidden" />
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </a>
  );
}
