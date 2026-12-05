import {
  Blocks,
  ClipboardList,
  Code2,
  Database,
  FileSearch,
  GitBranch,
  Layers,
  Network,
  PenTool,
  Rocket,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { sdlcMethodologies, sdlcSteps, type SdlcIconKey } from '@/data/services';
import { useLanguage } from '@/app/providers/languageContext';
import { Badge, Reveal, Section } from '@/shared';

function renderSdlcIcon(icon: SdlcIconKey) {
  const className = 'w-4.5 h-4.5';
  switch (icon) {
    case 'requirements':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'analysis':
      return <FileSearch className={className} aria-hidden="true" />;
    case 'architecture':
      return <Network className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'figma':
      return <PenTool className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'integration':
      return <Blocks className={className} aria-hidden="true" />;
    case 'testing':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'deploy':
      return <Rocket className={className} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  const { locale, t } = useLanguage();

  return (
    <Section
      id="process"
      eyebrow={locale === 'vi' ? 'Quy trình kỹ thuật (SDLC)' : 'Software Engineering Process'}
      title={
        locale === 'vi'
          ? 'Quy trình phát triển phần mềm bài bản end-to-end'
          : 'Structured end-to-end software development lifecycle'
      }
      subtitle={
        locale === 'vi'
          ? 'Từ khâu thu thập yêu cầu, phân tích nghiệp vụ, thiết kế hệ thống – CSDL – Figma prototype đến lập trình, kiểm thử và triển khai.'
          : 'From requirement gathering, business analysis, system/DB design, and Figma prototyping to implementation, testing, and deployment.'
      }
      subtleBg
    >
      {/* 9-Step SDLC Grid */}
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sdlcSteps.map((item, index) => (
          <Reveal key={item.step} delay={index * 0.04} className="flex">
            <li className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6 flex flex-col w-full">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white font-mono text-xs font-bold shadow-xs shadow-blue-600/25">
                    {item.step}
                  </span>
                  <span className="p-2 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8]">
                    {renderSdlcIcon(item.icon)}
                  </span>
                </div>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                {t(item.title)}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(item.description)}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>

      {/* Software Development Models: Agile/Scrum & Waterfall */}
      <Reveal delay={0.12} className="mt-8 sm:mt-10">
        <div className="surface-card rounded-3xl p-6 sm:p-8 border-blue-500/20 dark:border-sky-400/20">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="p-2.5 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8]">
                <Workflow className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                  {locale === 'vi'
                    ? 'Mô hình & Phương pháp phát triển phần mềm'
                    : 'Software Development Models & Methodologies'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {locale === 'vi'
                    ? 'Linh hoạt áp dụng theo đặc thù bài toán, quy mô dự án và quy trình làm việc nhóm'
                    : 'Applied appropriately based on project scope, requirements stability, and team workflow'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {sdlcMethodologies.map((method) => (
              <div
                key={method.id}
                className="rounded-2xl bg-slate-100/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#38BDF8] min-w-0">
                    {method.id === 'agile' ? (
                      <GitBranch className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <h4 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                      {t(method.title)}
                    </h4>
                  </div>
                  <Badge variant="tech" className="whitespace-nowrap shrink-0">
                    {method.badge}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(method.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
