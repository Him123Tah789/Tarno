import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { tarnoPhotos } from '../data/aviationContent';

export default function PhotoGallery({ compact = false, title, subtitle }) {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const isOpen = activeIndex !== null;
  const activePhoto = isOpen ? tarnoPhotos[activeIndex] : null;

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + tarnoPhotos.length) % tarnoPhotos.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % tarnoPhotos.length));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose, handlePrev, handleNext]);

  return (
    <>
      <section className="rounded-2xl border border-[#DCE8F5] bg-white p-5 shadow-card dark:border-[#1E3354] dark:bg-[#0E192D]">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8BA5A]/15 text-[#B78926] dark:bg-[#E8BA5A]/15 dark:text-[#E8BA5A]">
            <Camera className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <h2 className="font-display truncate text-base font-semibold text-[#101D32] dark:text-[#E9F3FC]">
              {title || (compact ? t('gallery.title') : t('gallery.journeyTitle'))}
            </h2>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {subtitle || (compact ? t('gallery.subtitle') : t('gallery.journeySubtitle'))}
            </p>
          </div>
        </div>

        <div
          className={
            compact
              ? 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6'
              : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {tarnoPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${t('gallery.viewPhoto')}: ${photo.caption[language] || photo.caption.en}`}
              className={`group relative overflow-hidden rounded-2xl border border-[#DCE8F5] bg-[#0B1526] text-left focus:outline-none focus:ring-2 focus:ring-[#E8BA5A] dark:border-[#1E3354] ${
                compact ? 'aspect-[4/5]' : 'aspect-[3/4]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.caption[language] || photo.caption.en}
                style={{ objectPosition: photo.objectPosition || 'center 20%' }}
                className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091221]/90 via-[#091221]/20 to-transparent" />
              <span className="absolute left-2.5 top-2.5 rounded-full border border-[#E8BA5A]/45 bg-[#091221]/70 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#E8BA5A] backdrop-blur-sm">
                {photo.tag[language] || photo.tag.en}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-display text-xs font-semibold leading-snug text-white sm:text-[13px]">
                  {photo.caption[language] || photo.caption.en}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {isOpen && activePhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#060D18]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption[language] || activePhoto.caption.en}
          onClick={handleClose}
        >
          <div
            className="relative flex w-full max-w-3xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top controls */}
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-[#E8BA5A]/50 bg-[#E8BA5A]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-[#E8BA5A]">
                  {activePhoto.tag[language] || activePhoto.tag.en}
                </span>
                <span className="text-xs text-slate-300">
                  {activeIndex + 1} / {tarnoPhotos.length}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t('gallery.closeLightbox')}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image frame */}
            <div className="relative flex max-h-[75vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#0B1526] shadow-2xl">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption[language] || activePhoto.caption.en}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label={t('gallery.prevPhoto')}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#091221]/70 text-white backdrop-blur-sm transition hover:bg-[#3989D9]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t('gallery.nextPhoto')}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#091221]/70 text-white backdrop-blur-sm transition hover:bg-[#3989D9]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <p className="font-display mt-3 text-center text-base font-semibold text-white">
              {activePhoto.caption[language] || activePhoto.caption.en}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
