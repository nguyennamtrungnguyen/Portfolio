import { useCallback, useEffect, useState } from 'react';
import { submitContactForm, type SubmitContactResult } from '../api';
import type { ContactFormValues } from '../schema';

const COOLDOWN_SECONDS = 45;
const STORAGE_LAST_SENT_KEY = 'portfolio-contact-last-sent';

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

function getRemainingCooldown(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_LAST_SENT_KEY);
    if (!raw) return 0;
    const elapsedSeconds = Math.floor((Date.now() - Number(raw)) / 1000);
    return Math.max(0, COOLDOWN_SECONDS - elapsedSeconds);
  } catch {
    return 0;
  }
}

export function useContactSubmit() {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [result, setResult] = useState<SubmitContactResult | null>(null);
  const [cooldown, setCooldown] = useState<number>(getRemainingCooldown);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const handleSubmitForm = useCallback(
    async (values: ContactFormValues, onReset: () => void) => {
      if (cooldown > 0) return;

      setStatus('submitting');
      try {
        const res = await submitContactForm(values);
        setResult(res);
        setStatus('success');

        try {
          window.sessionStorage.setItem(STORAGE_LAST_SENT_KEY, String(Date.now()));
        } catch {
          // ignore storage errors
        }
        setCooldown(COOLDOWN_SECONDS);
        onReset();
      } catch {
        setStatus('error');
      }
    },
    [cooldown],
  );

  const resetFeedback = useCallback(() => {
    setStatus('idle');
    setResult(null);
  }, []);

  return {
    status,
    result,
    cooldown,
    handleSubmitForm,
    resetFeedback,
  };
}
