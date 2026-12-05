import { ArrowRight, Bot, CheckCircle2, Globe, Server, Smartphone } from 'lucide-react';
import { processSteps, servicesData, type ServiceIconKey } from '@/data/services';
import { useLanguage } from '@/app/providers/languageContext';
import { Badge, Reveal, Section, scrollToSection } from '@/shared';

function renderServiceIcon(icon: ServiceIconKey) {
  const className = 'w-5 h-5';
  switch (icon) {
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const { locale, t } = useLanguage();

  return (
    <Section
      id="services"
      eyebrow={locale === 'vi' ? 'Dịch vụ Freelance' : 'Freelance Services'}
      title={
        locale === 'vi'
          ? 'Giải pháp phần mềm nhận triển khai'
          : 'Software solutions I can build for you'
      }
      subtitle={
        locale === 'vi'
          ? 'Tập trung vào các hạng mục mình đã trực tiếp thực hiện qua dự án thực tế: rõ ràng, dễ bảo trì và đúng nhu cầu sử dụng.'
          : 'Focused strictly on capabilities proven across my hands-on projects—clean code, maintainable architecture, and practical value.'
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
        {servicesData.map((service, index) => (
          <Reveal key={service.id} delay={index * 0.07} className="flex">
            <article className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8 flex flex-col w-full">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/10 dark:bg-sky-400/12 text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center mb-5">
                {renderServiceIcon(service.icon)}
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                {t(service.title)}
              </h3>

              <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(service.description)}
              </p>

              <ul className="mt-5 space-y-2.5 flex-1">
                {service.deliverables.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {service.techBadges.map((tech) => (
                    <Badge key={tech} variant="neutral" className="font-mono">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#38BDF8] hover:underline shrink-0"
                >
                  <span>{locale === 'vi' ? 'Trao đổi ngay' : 'Discuss project'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Compact 4-Step Freelance Collaboration Flow */}
      <Reveal delay={0.12} className="mt-10 sm:mt-12">
        <div className="surface-card rounded-3xl p-6 sm:p-8">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#38BDF8] mb-2">
            {locale === 'vi' ? 'Quy trình hợp tác dự án Freelance' : 'Freelance Collaboration Flow'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/75 dark:border-slate-800 p-4"
              >
                <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-[#38BDF8]">
                  {locale === 'vi' ? `Bước ${step.step}` : `Step ${step.step}`}
                </span>
                <h4 className="mt-1 text-sm font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                  {t(step.title)}
                </h4>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(step.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
