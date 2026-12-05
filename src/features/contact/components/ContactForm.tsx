import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { AlertCircle, CheckCircle2, Clock, Loader2, Mail, Send } from 'lucide-react';
import { budgetOptions, projectTypeOptions } from '@/data/services';
import { profileData } from '@/data/profile';
import { useLanguage } from '@/app/providers/languageContext';
import { Button, cn } from '@/shared';
import { useContactSubmit } from '../hooks/useContactSubmit';
import {
  createContactResolver,
  defaultContactValues,
  type ContactFormValues,
} from '../schema';

export function ContactForm() {
  const { locale, t } = useLanguage();
  const resolver = useMemo(() => createContactResolver(locale), [locale]);
  const { status, result, cooldown, handleSubmitForm } = useContactSubmit();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: defaultContactValues,
    resolver,
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit(async (values) => {
    await handleSubmitForm(values, () => reset(defaultContactValues));
  });

  const inputBaseClass =
    'w-full rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-900/90 text-[#0F172A] dark:text-[#E2E8F0] placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]/35';
  const inputNormalBorder =
    'border-slate-200 dark:border-slate-700/85 hover:border-slate-300 dark:hover:border-slate-600 focus:border-[#2563EB] dark:focus:border-[#38BDF8]';
  const inputErrorBorder =
    'border-red-500 dark:border-red-400 focus:border-red-500 focus:ring-red-500/25';

  const isSubmitting = status === 'submitting';

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="surface-card rounded-3xl p-6 sm:p-8 space-y-5"
      aria-label={locale === 'vi' ? 'Biểu mẫu liên hệ dự án' : 'Project contact form'}
    >
      {/* Honeypot anti-spam field - hidden from real users and zero layout width */}
      <div
        className="absolute w-0 h-0 overflow-hidden opacity-0 pointer-events-none -z-10"
        aria-hidden="true"
      >
        <label htmlFor="contact-bot-field">Leave this field empty</label>
        <input
          id="contact-bot-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="w-0 h-0 p-0 border-0"
          {...register('botField')}
        />
      </div>

      {/* Row 1: Name & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0] mb-1.5"
          >
            {locale === 'vi' ? 'Họ tên' : 'Full Name'}{' '}
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            placeholder={locale === 'vi' ? 'Nguyễn Văn A' : 'Your name'}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={cn(
              inputBaseClass,
              errors.fullName ? inputErrorBorder : inputNormalBorder,
            )}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p
              id="error-fullName"
              role="alert"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName.message}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0] mb-1.5"
          >
            Email{' '}
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={cn(inputBaseClass, errors.email ? inputErrorBorder : inputNormalBorder)}
            {...register('email')}
          />
          {errors.email && (
            <p
              id="error-email"
              role="alert"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email.message}</span>
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Phone/Zalo & Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="contact-phoneOrZalo"
            className="block text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0] mb-1.5"
          >
            {locale === 'vi' ? 'SĐT / Zalo' : 'Phone / Zalo'}{' '}
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              ({locale === 'vi' ? 'không bắt buộc' : 'optional'})
            </span>
          </label>
          <input
            id="contact-phoneOrZalo"
            type="tel"
            autoComplete="tel"
            placeholder="09xx xxx xxx"
            aria-invalid={Boolean(errors.phoneOrZalo)}
            aria-describedby={errors.phoneOrZalo ? 'error-phoneOrZalo' : undefined}
            className={cn(
              inputBaseClass,
              errors.phoneOrZalo ? inputErrorBorder : inputNormalBorder,
            )}
            {...register('phoneOrZalo')}
          />
          {errors.phoneOrZalo && (
            <p
              id="error-phoneOrZalo"
              role="alert"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phoneOrZalo.message}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-projectType"
            className="block text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0] mb-1.5"
          >
            {locale === 'vi' ? 'Loại dự án' : 'Project Type'}{' '}
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id="contact-projectType"
            aria-invalid={Boolean(errors.projectType)}
            className={cn(
              inputBaseClass,
              errors.projectType ? inputErrorBorder : inputNormalBorder,
            )}
            {...register('projectType')}
          >
            {projectTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {t(option.label)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 3: Estimated Budget (Optional) */}
      <div>
        <label
          htmlFor="contact-budget"
          className="block text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0] mb-1.5"
        >
          {locale === 'vi' ? 'Ngân sách dự kiến' : 'Estimated Budget'}{' '}
          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
            ({locale === 'vi' ? 'không bắt buộc' : 'optional'})
          </span>
        </label>
        <select
          id="contact-budget"
          className={cn(inputBaseClass, inputNormalBorder)}
          {...register('budget')}
        >
          {budgetOptions.map((option) => (
            <option key={option.value || 'unset'} value={option.value}>
              {t(option.label)}
            </option>
          ))}
        </select>
      </div>

      {/* Row 4: Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0] mb-1.5"
        >
          {locale === 'vi' ? 'Nội dung trao đổi' : 'Project Details / Message'}{' '}
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder={
            locale === 'vi'
              ? 'Mô tả ngắn gọn về ý tưởng, tính năng mong muốn hoặc vị trí thực tập...'
              : 'Briefly describe your project goals, desired features, or internship opportunity...'
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={cn(
            inputBaseClass,
            'resize-y min-h-28',
            errors.message ? inputErrorBorder : inputNormalBorder,
          )}
          {...register('message')}
        />
        {errors.message && (
          <p
            id="error-message"
            role="alert"
            className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message.message}</span>
          </p>
        )}
      </div>

      {/* Status Messages */}
      <div aria-live="polite">
        {status === 'success' && result?.channel === 'mailto' && (
          <div
            role="status"
            className="rounded-2xl p-4 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80 text-sm text-slate-800 dark:text-slate-200 flex items-start gap-3"
          >
            <Mail className="w-5 h-5 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                {locale === 'vi'
                  ? 'Đã mở ứng dụng Email với nội dung điền sẵn!'
                  : 'Opened your Email app with pre-filled details!'}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {locale === 'vi'
                  ? 'Bạn chỉ cần bấm Gửi trong ứng dụng email. Nếu trình duyệt chưa tự mở, bấm vào liên kết bên dưới:'
                  : 'Simply click Send in your mail client. If it did not open automatically, click below:'}
              </p>
              {result.mailtoUrl && (
                <a
                  href={result.mailtoUrl}
                  className="inline-flex items-center gap-1.5 mt-2 font-semibold text-xs text-[#2563EB] dark:text-[#38BDF8] underline"
                >
                  {locale === 'vi' ? 'Gửi qua Email ngay' : 'Open Mail client'}
                </a>
              )}
            </div>
          </div>
        )}

        {status === 'success' && result?.channel !== 'mailto' && (
          <div
            role="status"
            className="rounded-2xl p-4 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/70 text-sm text-emerald-900 dark:text-emerald-200 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                {locale === 'vi'
                  ? 'Gửi tin nhắn thành công!'
                  : 'Message sent successfully!'}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm opacity-90">
                {t(profileData.responseCommitment)}.
              </p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="rounded-2xl p-4 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/70 text-sm text-red-900 dark:text-red-200 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">
                {locale === 'vi'
                  ? 'Không thể gửi biểu mẫu lúc này.'
                  : 'Could not submit the form right now.'}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm opacity-90">
                {locale === 'vi' ? (
                  <>
                    Vui lòng gửi trực tiếp tới{' '}
                    <a
                      href={`mailto:${profileData.contacts.email}`}
                      className="underline font-semibold"
                    >
                      {profileData.contacts.email}
                    </a>{' '}
                    hoặc nhắn qua Zalo.
                  </>
                ) : (
                  <>
                    Please email me directly at{' '}
                    <a
                      href={`mailto:${profileData.contacts.email}`}
                      className="underline font-semibold"
                    >
                      {profileData.contacts.email}
                    </a>{' '}
                    or message via Zalo.
                  </>
                )}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Submit & Response Commitment */}
      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0" aria-hidden="true" />
          <span>{t(profileData.responseCommitment)}.</span>
        </p>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting || cooldown > 0}
          className="w-full sm:w-auto shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Đang gửi...' : 'Sending...'}</span>
            </>
          ) : cooldown > 0 ? (
            <span>
              {locale === 'vi' ? `Gửi lại sau ${cooldown}s` : `Wait ${cooldown}s`}
            </span>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{locale === 'vi' ? 'Gửi thông tin' : 'Send Message'}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
