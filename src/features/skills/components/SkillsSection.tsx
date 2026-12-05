import { skillCategories } from '@/data/skills';
import { useLanguage } from '@/app/providers/languageContext';
import { CategoryIcon, Reveal, Section, SkillIcon } from '@/shared';

export function SkillsSection() {
  const { locale, t } = useLanguage();

  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title={
        locale === 'vi'
          ? 'Công nghệ sử dụng trong các dự án thực tế'
          : 'Technologies used across real-world projects'
      }
      subtitle={
        locale === 'vi'
          ? 'Nhóm công nghệ phục vụ phát triển ứng dụng end-to-end từ Backend, Web, Mobile đến Cơ sở dữ liệu và DevOps.'
          : 'Organized by engineering domain for building end-to-end Backend, Web, Mobile, Database, and DevOps solutions.'
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {skillCategories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.05} className="flex">
            <article className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col w-full">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                    <CategoryIcon name={category.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                      {t(category.title)}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {t(category.subtitle)}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {category.skills.length}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2 mt-auto" aria-label={t(category.title)}>
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-medium bg-blue-50/80 dark:bg-slate-800/85 text-slate-800 dark:text-slate-200 border border-blue-200/70 dark:border-slate-700/80 hover:border-[#2563EB]/50 dark:hover:border-[#38BDF8]/50 transition-colors"
                  >
                    <SkillIcon
                      name={skill.icon}
                      className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#38BDF8] shrink-0"
                    />
                    <span>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
