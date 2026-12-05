import { featuredProjects, secondaryProjects } from '@/data/projects';
import { profileData } from '@/data/profile';
import { useLanguage } from '@/app/providers/languageContext';
import { Button, GitHubIcon, Reveal, Section } from '@/shared';
import { ProjectCard } from './ProjectCard';
import { SecondaryProjectCard } from './SecondaryProjectCard';
import { SpotlightProjectCard } from './SpotlightProjectCard';

export function ProjectsSection() {
  const { locale } = useLanguage();

  const spotlight = featuredProjects.find((p) => p.isSpotlight) ?? featuredProjects[0];
  const otherFeatured = featuredProjects.filter((p) => p.id !== spotlight?.id);

  return (
    <Section
      id="projects"
      eyebrow={locale === 'vi' ? 'Dự án tiêu biểu' : 'Featured Projects'}
      title={
        locale === 'vi'
          ? 'Sản phẩm đã xây dựng từ Backend đến Web & Mobile'
          : 'Projects built across Backend, Web & Mobile'
      }
      subtitle={
        locale === 'vi'
          ? 'Các dự án thực tế thể hiện khả năng thiết kế kiến trúc, làm việc nhóm và hoàn thiện tính năng end-to-end.'
          : 'Selected repositories showcasing system design, team leadership, and end-to-end implementation.'
      }
      subtleBg
    >
      {/* Spotlight Project (MeGo) */}
      {spotlight && (
        <Reveal className="mb-7 sm:mb-8">
          <SpotlightProjectCard project={spotlight} />
        </Reveal>
      )}

      {/* Other Primary Projects (JobLink & DailyZone) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
        {otherFeatured.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08} className="flex min-w-0">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {/* Secondary / Academic Repositories */}
      {secondaryProjects.length > 0 && (
        <div className="mt-12 sm:mt-14">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                {locale === 'vi' ? 'Dự án học tập & repo khác' : 'Other Repositories'}
              </h3>
              <Button
                href={profileData.contacts.githubUrl}
                variant="ghost"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start sm:self-auto"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>
                  {locale === 'vi' ? 'Xem toàn bộ trên GitHub' : 'View all on GitHub'}
                </span>
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {secondaryProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06} className="flex min-w-0">
                <SecondaryProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
