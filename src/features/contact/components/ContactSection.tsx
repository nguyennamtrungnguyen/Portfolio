import { useLanguage } from '@/app/providers/languageContext';
import { Reveal, Section } from '@/shared';
import { ContactForm } from './ContactForm';
import { DirectContactPanel } from './DirectContactPanel';

export function ContactSection() {
  const { locale } = useLanguage();

  return (
    <Section
      id="contact"
      eyebrow={locale === 'vi' ? 'Liên hệ' : 'Get In Touch'}
      title={
        locale === 'vi'
          ? 'Trao đổi về dự án hoặc cơ hội thực tập'
          : "Let's discuss your project or internship opportunity"
      }
      subtitle={
        locale === 'vi'
          ? 'Điền thông tin bên dưới hoặc nhắn trực tiếp qua Zalo / Email để bắt đầu cuộc trò chuyện.'
          : 'Fill out the brief form below or message me directly on Zalo or Email.'
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
        <Reveal className="lg:col-span-5 flex">
          <div className="w-full">
            <DirectContactPanel />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
