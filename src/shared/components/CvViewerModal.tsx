import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, FileText, Loader2, X } from 'lucide-react';
import { profileData } from '@/data/profile';
import { useLanguage } from '@/app/providers/languageContext';
import { Button } from './Button';

interface CvViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_PAPER_WIDTH = 816; // 8.5in * 96dpi

export function CvViewerModal({ isOpen, onClose }: CvViewerModalProps) {
  const { locale } = useLanguage();
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const docxContainerRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const [usePdfFallback, setUsePdfFallback] = useState(false);
  const [paperWidth, setPaperWidth] = useState(DEFAULT_PAPER_WIDTH);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState<number | null>(null);

  // Lock page scroll & handle Escape key
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Responsive scale for mobile & tablet viewports
  useEffect(() => {
    if (!isOpen) return;
    const wrapper = scrollWrapperRef.current;
    if (!wrapper) return;

    const updateScale = () => {
      const paddingPx = wrapper.clientWidth < 640 ? 16 : 32;
      const availableWidth = Math.max(260, wrapper.clientWidth - paddingPx);
      const measuredPaperW =
        docxContainerRef.current?.querySelector<HTMLElement>('section.docx')?.offsetWidth ||
        paperWidth ||
        DEFAULT_PAPER_WIDTH;

      setPaperWidth(measuredPaperW);
      const nextScale = Math.min(1, availableWidth / measuredPaperW);
      setScale(nextScale);

      if (docxContainerRef.current) {
        const rawHeight = docxContainerRef.current.scrollHeight;
        if (rawHeight > 0) {
          setScaledHeight(Math.ceil(rawHeight * nextScale));
        }
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [isOpen, loading, paperWidth]);

  // Render DOCX cleanly into modal container
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    async function loadDocx() {
      setLoading(true);
      setUsePdfFallback(false);

      try {
        const [{ renderAsync }, response] = await Promise.all([
          import('docx-preview'),
          fetch(profileData.cvDocxUrl),
        ]);

        if (!response.ok) {
          throw new Error('Failed to fetch DOCX CV');
        }

        const buffer = await response.arrayBuffer();
        if (cancelled || !docxContainerRef.current) return;

        docxContainerRef.current.innerHTML = '';
        await renderAsync(buffer, docxContainerRef.current, undefined, {
          inWrapper: true,
          ignoreWidth: false,
          ignoreHeight: true,
          breakPages: true,
          renderHeaders: true,
          renderFooters: false,
        });

        if (cancelled || !docxContainerRef.current) return;

        // Ensure all links inside CV open safely in a new tab
        docxContainerRef.current.querySelectorAll('a').forEach((anchor) => {
          anchor.setAttribute('target', '_blank');
          anchor.setAttribute('rel', 'noopener noreferrer');
        });

        // Recalculate scaled height & width after DOM paint
        requestAnimationFrame(() => {
          if (!docxContainerRef.current || !scrollWrapperRef.current) return;
          const sectionEl = docxContainerRef.current.querySelector<HTMLElement>('section.docx');
          const measuredPaperW = sectionEl?.offsetWidth || DEFAULT_PAPER_WIDTH;
          const paddingPx = scrollWrapperRef.current.clientWidth < 640 ? 16 : 32;
          const availableWidth = Math.max(260, scrollWrapperRef.current.clientWidth - paddingPx);
          const nextScale = Math.min(1, availableWidth / measuredPaperW);

          setPaperWidth(measuredPaperW);
          setScale(nextScale);
          setScaledHeight(Math.ceil(docxContainerRef.current.scrollHeight * nextScale));
        });

        setLoading(false);
      } catch {
        if (!cancelled) {
          setUsePdfFallback(true);
          setLoading(false);
        }
      }
    }

    loadDocx();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-viewer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-slate-950/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl min-w-0 h-[92dvh] rounded-2xl sm:rounded-3xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-3.5 sm:px-6 py-3 sm:py-3.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111C30] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 shrink-0">
          {/* Top bar: Title + Always-visible Close button on mobile */}
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="p-2 rounded-xl bg-blue-600/10 dark:bg-sky-400/15 text-[#2563EB] dark:text-[#38BDF8] shrink-0">
                <FileText className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2
                  id="cv-viewer-title"
                  className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-[#E2E8F0] truncate"
                >
                  {profileData.name} — CV
                </h2>
                <p className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                  Software Engineer Intern • PDF &amp; DOCX
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={locale === 'vi' ? 'Đóng cửa sổ xem CV' : 'Close CV preview'}
              className="sm:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shrink-0"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Action Buttons: 3-column compact grid on mobile, inline flex on sm+ */}
          <div className="grid grid-cols-3 sm:flex items-center gap-2 shrink-0">
            <Button
              href={profileData.cvUrl}
              variant="outline"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-2.5 sm:px-3.5"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{locale === 'vi' ? 'Mở PDF' : 'Open PDF'}</span>
            </Button>

            <Button
              href={profileData.cvDocxUrl}
              download="Nguyen_Nam_Trung_Nguyen_Software_Engineer_Intern.docx"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto px-2.5 sm:px-3.5"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>DOCX</span>
            </Button>

            <Button
              href={profileData.cvUrl}
              download={profileData.cvDownloadName}
              variant="primary"
              size="sm"
              className="w-full sm:w-auto px-2.5 sm:px-3.5"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{locale === 'vi' ? 'Tải PDF' : 'PDF'}</span>
            </Button>

            <button
              type="button"
              onClick={onClose}
              aria-label={locale === 'vi' ? 'Đóng cửa sổ xem CV' : 'Close CV preview'}
              className="hidden sm:inline-flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div
          ref={scrollWrapperRef}
          className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-200/80 dark:bg-slate-950/80 py-3 sm:py-6 px-2 sm:px-4 flex flex-col items-center relative"
        >
          {loading && (
            <div className="my-auto flex flex-col items-center gap-3 text-slate-600 dark:text-slate-300">
              <Loader2 className="w-7 h-7 animate-spin text-[#2563EB] dark:text-[#38BDF8]" />
              <p className="text-sm font-medium">
                {locale === 'vi' ? 'Đang tải bản xem trước CV...' : 'Loading CV preview...'}
              </p>
            </div>
          )}

          {usePdfFallback ? (
            <iframe
              src={profileData.cvUrl}
              title={`${profileData.name} CV`}
              className="w-full h-full min-h-[70vh] rounded-xl bg-white border border-slate-300 dark:border-slate-800"
            />
          ) : (
            <div
              style={{
                width: `${Math.floor(paperWidth * scale)}px`,
                height: scaledHeight ? `${scaledHeight}px` : 'auto',
              }}
              className={
                loading
                  ? 'opacity-0 pointer-events-none'
                  : 'opacity-100 transition-opacity duration-200 overflow-hidden'
              }
            >
              <div
                ref={docxContainerRef}
                style={{
                  width: `${paperWidth}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
                className="cv-docx-preview"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
