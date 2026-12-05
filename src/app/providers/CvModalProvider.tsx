import { lazy, Suspense, useCallback, useMemo, useState, type ReactNode } from 'react';
import { CvModalContext } from './cvModalContext';

const LazyCvViewerModal = lazy(() =>
  import('@/shared/components/CvViewerModal').then((m) => ({ default: m.CvViewerModal })),
);

export function CvModalProvider({ children }: { children: ReactNode }) {
  const [isCvOpen, setIsCvOpen] = useState(false);

  const openCvModal = useCallback(() => setIsCvOpen(true), []);
  const closeCvModal = useCallback(() => setIsCvOpen(false), []);

  const value = useMemo(
    () => ({
      isCvOpen,
      openCvModal,
      closeCvModal,
    }),
    [isCvOpen, openCvModal, closeCvModal],
  );

  return (
    <CvModalContext.Provider value={value}>
      {children}
      {isCvOpen && (
        <Suspense fallback={null}>
          <LazyCvViewerModal isOpen={isCvOpen} onClose={closeCvModal} />
        </Suspense>
      )}
    </CvModalContext.Provider>
  );
}
