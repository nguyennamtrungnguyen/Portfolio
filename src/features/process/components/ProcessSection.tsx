import { ArrowRight } from 'lucide-react';
import { processSteps } from '@/data/services';
import { useLanguage } from '@/app/providers/languageContext';
import { Reveal, Section } from '@/shared';

export function ProcessSection() {
  const { locale, t } = useLanguage();

  return (
    <Section
      id="process"
      eyebrow={locale === 'vi' ? 'Quy trình làm việc' : 'How We Work'}
      title={
        locale === 'vi'
          ? '4 bước phối hợp rõ ràng & minh bạch'
          : '4 clear & transparent collaboration steps'
      }
      subtitle={
        locale === 'vi'
          ? 'Giúp bạn nắm rõ phạm vi công việc và theo dõi sản phẩm trực quan qua từng giai đoạn.'
          : 'Keeping scope clear and progress visible with milestone demos from start to handover.'
      }
      subtleBg
    >
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {processSteps.map((step, index) => (
          <Reveal key={step.step} delay={index * 0.07} className="flex">
            <li className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col w-full relative">
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white font-mono text-sm font-bold shadow-sm shadow-blue-600/25">
                  {step.step}
                </span>

                {index < processSteps.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block w-4 h-4 text-slate-400 dark:text-slate-600"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#E2E8F0]">
                {t(step.title)}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(step.description)}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
