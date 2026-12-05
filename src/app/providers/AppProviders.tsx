import type { ReactNode } from 'react';
import { CvModalProvider } from './CvModalProvider';
import { LanguageProvider } from './LanguageProvider';
import { ThemeProvider } from './ThemeProvider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CvModalProvider>{children}</CvModalProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
