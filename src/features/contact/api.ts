import { profileData } from '@/data/profile';
import { budgetOptions, projectTypeOptions } from '@/data/services';
import type { ContactFormValues } from './schema';

export type SubmitChannel = 'web3forms' | 'formspree' | 'mailto' | 'honeypot';

export interface SubmitContactResult {
  channel: SubmitChannel;
  mailtoUrl?: string;
}

function isConfiguredEnv(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return (
    !lower.includes('your_') &&
    !lower.includes('example') &&
    !lower.includes('placeholder') &&
    trimmed !== 'xxx'
  );
}

function resolveOptionLabel(
  options: Array<{ value: string; label: { vi: string; en: string } }>,
  value: string,
): string {
  const match = options.find((opt) => opt.value === value);
  return match ? match.label.vi : value || 'Chưa chọn';
}

export function buildMailtoFallbackUrl(values: ContactFormValues): string {
  const projectLabel = resolveOptionLabel(projectTypeOptions, values.projectType);
  const budgetLabel = values.budget
    ? resolveOptionLabel(budgetOptions, values.budget)
    : 'Chưa xác định';

  const subject = `[Portfolio] Liên hệ ${projectLabel} – ${values.fullName.trim()}`;
  const bodyLines = [
    `Họ tên: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `SĐT / Zalo: ${values.phoneOrZalo.trim() || 'Không cung cấp'}`,
    `Loại dự án: ${projectLabel}`,
    `Ngân sách dự kiến: ${budgetLabel}`,
    '',
    'Nội dung trao đổi:',
    values.message.trim(),
  ];

  return `mailto:${profileData.contacts.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export async function submitContactForm(
  values: ContactFormValues,
): Promise<SubmitContactResult> {
  // Anti-spam honeypot check
  if (values.botField && values.botField.trim().length > 0) {
    return { channel: 'honeypot' };
  }

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const projectLabel = resolveOptionLabel(projectTypeOptions, values.projectType);
  const budgetLabel = values.budget
    ? resolveOptionLabel(budgetOptions, values.budget)
    : 'Chưa xác định';

  // Option 1: Web3Forms
  if (isConfiguredEnv(web3FormsKey)) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3FormsKey.trim(),
        subject: `[Portfolio] Liên hệ ${projectLabel} từ ${values.fullName.trim()}`,
        from_name: values.fullName.trim(),
        name: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phoneOrZalo.trim() || 'Không cung cấp',
        project_type: projectLabel,
        budget: budgetLabel,
        message: values.message.trim(),
        botcheck: '',
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!response.ok || !data?.success) {
      throw new Error(data?.message || 'Web3Forms request failed');
    }

    return { channel: 'web3forms' };
  }

  // Option 2: Formspree
  if (isConfiguredEnv(formspreeEndpoint)) {
    const endpoint = formspreeEndpoint.trim().startsWith('http')
      ? formspreeEndpoint.trim()
      : `https://formspree.io/f/${formspreeEndpoint.trim()}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: values.fullName.trim(),
        email: values.email.trim(),
        phoneOrZalo: values.phoneOrZalo.trim() || 'Không cung cấp',
        projectType: projectLabel,
        budget: budgetLabel,
        message: values.message.trim(),
      }),
    });

    if (!response.ok) {
      throw new Error('Formspree submission failed');
    }

    return { channel: 'formspree' };
  }

  // Fallback: Open user's email client via mailto:
  const mailtoUrl = buildMailtoFallbackUrl(values);
  const link = document.createElement('a');
  link.href = mailtoUrl;
  link.click();

  return { channel: 'mailto', mailtoUrl };
}
