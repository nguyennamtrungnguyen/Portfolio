import { BookOpen, Calendar, Code2, Cpu, Download, Eye, GraduationCap, Smartphone } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useCvModal } from '@/app/providers/cvModalContext';
import { useLanguage } from '@/app/providers/languageContext';
import { Badge, Button, Reveal, Section } from '@/shared';

const highlightIcons = {
  backend: Cpu,
  'web-mobile': Smartphone,
  'ai-rag': Code2,
} as const;

export function AboutSection() {
  const { locale, t } = useLanguage();
  const { openCvModal } = useCvModal();

  return (
    <Section
      id="about"
      eyebrow={locale === 'vi' ? 'Giới thiệu' : 'About Me'}
      title={
        locale === 'vi'
          ? 'Nền tảng Kỹ thuật phần mềm & tư duy xây dựng sản phẩm'
          : 'Software Engineering foundation & product mindset'
      }
      subtitle={t(profileData.shortBio)}
      subtleBg
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Education & Overview Card */}
        <Reveal className="lg:col-span-5 flex">
          <div className="surface-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between w-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] text-xs font-mono font-semibold mb-5">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>{locale === 'vi' ? 'Học vấn' : 'Education'}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                {t(profileData.education.university)}
              </h3>

              <div className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-2.5">
                  <BookOpen
                    className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t(profileData.education.major)}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Calendar
                    className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t(profileData.education.graduation)}</span>
                </p>
              </div>

              <p className="mt-6 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {locale === 'vi'
                  ? 'Mình tập trung phát triển các tính năng hoàn chỉnh từ thiết kế cơ sở dữ liệu, xây dựng RESTful API / Microservices bằng Java Spring Boot cho đến giao diện người dùng với React và React Native.'
                  : 'I focus on delivering complete features from database modeling and Java Spring Boot RESTful APIs / Microservices up to responsive React web interfaces and React Native mobile apps.'}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-slate-800/80">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                {locale === 'vi' ? 'Định hướng vai trò' : 'Target Roles'}
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="tech">Backend Intern</Badge>
                <Badge variant="tech">Full-stack Intern</Badge>
                <Badge variant="tech">Mobile Intern</Badge>
                {profileData.availableForFreelance && <Badge variant="tech">Freelance</Badge>}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Button type="button" variant="secondary" size="sm" onClick={openCvModal}>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Xem bản CV đầy đủ' : 'Preview Full CV'}</span>
                </Button>
                <Button
                  href={profileData.cvUrl}
                  download={profileData.cvDownloadName}
                  variant="outline"
                  size="sm"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Tải PDF' : 'Download PDF'}</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Core Focus Pillars */}
        <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
          {profileData.focusHighlights.map((item, index) => {
            const IconComponent =
              highlightIcons[item.id as keyof typeof highlightIcons] ?? Code2;
            return (
              <Reveal key={item.id} delay={index * 0.07}>
                <div className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] shrink-0">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                        {t(item.title)}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                        {t(item.description)}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge key={tag} variant="neutral" className="font-mono">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
