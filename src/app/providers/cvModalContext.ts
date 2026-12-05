import { createContext, useContext } from 'react';

export interface CvModalContextValue {
  isCvOpen: boolean;
  openCvModal: () => void;
  closeCvModal: () => void;
}

export const CvModalContext = createContext<CvModalContextValue | undefined>(undefined);

export function useCvModal(): CvModalContextValue {
  const context = useContext(CvModalContext);
  if (!context) {
    throw new Error('useCvModal must be used within a CvModalProvider');
  }
  return context;
}
