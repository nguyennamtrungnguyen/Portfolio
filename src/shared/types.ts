export type Locale = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export function pickLocale(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
