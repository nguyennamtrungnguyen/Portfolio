import type { FieldErrors, Resolver } from 'react-hook-form';
import type { Locale } from '@/shared';

export interface ContactFormValues {
  fullName: string;
  email: string;
  phoneOrZalo: string;
  projectType: string;
  budget: string;
  message: string;
  /** Honeypot anti-spam field - must remain empty */
  botField: string;
}

export const defaultContactValues: ContactFormValues = {
  fullName: '',
  email: '',
  phoneOrZalo: '',
  projectType: 'website',
  budget: '',
  message: '',
  botField: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9+\-\s().]{7,20}$/;

export function createContactResolver(locale: Locale): Resolver<ContactFormValues> {
  return async (values) => {
    const errors: FieldErrors<ContactFormValues> = {};
    const name = values.fullName.trim();
    const email = values.email.trim();
    const phone = values.phoneOrZalo.trim();
    const message = values.message.trim();

    if (!name) {
      errors.fullName = {
        type: 'required',
        message: locale === 'vi' ? 'Vui lòng nhập họ tên của bạn.' : 'Please enter your name.',
      };
    } else if (name.length < 2) {
      errors.fullName = {
        type: 'minLength',
        message:
          locale === 'vi'
            ? 'Họ tên cần ít nhất 2 ký tự.'
            : 'Name must be at least 2 characters.',
      };
    } else if (name.length > 100) {
      errors.fullName = {
        type: 'maxLength',
        message:
          locale === 'vi'
            ? 'Họ tên không vượt quá 100 ký tự.'
            : 'Name must be under 100 characters.',
      };
    }

    if (!email) {
      errors.email = {
        type: 'required',
        message: locale === 'vi' ? 'Vui lòng nhập địa chỉ email.' : 'Please enter your email.',
      };
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = {
        type: 'pattern',
        message:
          locale === 'vi'
            ? 'Địa chỉ email chưa đúng định dạng.'
            : 'Please enter a valid email address.',
      };
    }

    if (phone && !PHONE_REGEX.test(phone)) {
      errors.phoneOrZalo = {
        type: 'pattern',
        message:
          locale === 'vi'
            ? 'Số điện thoại / Zalo chưa hợp lệ.'
            : 'Please enter a valid phone / Zalo number.',
      };
    }

    if (!values.projectType) {
      errors.projectType = {
        type: 'required',
        message: locale === 'vi' ? 'Vui lòng chọn loại dự án.' : 'Please select a project type.',
      };
    }

    if (!message) {
      errors.message = {
        type: 'required',
        message:
          locale === 'vi'
            ? 'Vui lòng mô tả ngắn gọn nội dung cần trao đổi.'
            : 'Please enter your project details or message.',
      };
    } else if (message.length < 10) {
      errors.message = {
        type: 'minLength',
        message:
          locale === 'vi'
            ? 'Nội dung cần ít nhất 10 ký tự để mình nắm rõ yêu cầu.'
            : 'Message should be at least 10 characters long.',
      };
    } else if (message.length > 2500) {
      errors.message = {
        type: 'maxLength',
        message:
          locale === 'vi'
            ? 'Nội dung không vượt quá 2500 ký tự.'
            : 'Message must be under 2500 characters.',
      };
    }

    const hasErrors = Object.keys(errors).length > 0;
    return {
      values: hasErrors ? {} : values,
      errors,
    };
  };
}
