import { useEffect, useState, useRef } from 'react';

export default function ImageModal({
  isOpen,
  image,
  imageSrc,
  currentIndex = 0,
  total = 1,
  onClose,
  onNext,
  onPrev,
}) {
  const [zoomed, setZoomed] = useState(false);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const src = image?.src || imageSrc || '';
  const alt = image?.alt || 'Image agrandie';
  const caption = image?.caption || '';

  useEffect(() => {
    setZoomed(false);
  }, [src, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1 && onNext) {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft' && total > 1 && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === '+' || e.key === '=') {
        setZoomed(true);
      } else if (e.key === '-' || e.key === '0') {
        setZoomed(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose, onNext, onPrev, total]);

  if (!isOpen || !src) return null;

  const displayCaption = caption || (alt !== 'Image agrandie' ? alt : '');

  return (
    <div
      id="imageModal"
      role="dialog"
      aria-modal="true"
      aria-label={displayCaption || "Visionneuse d'image"}
      className="fixed inset-0 bg-black/85 flex flex-col items-center justify-center z-[60] p-3 sm:p-6"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      {/* Top toolbar */}
      <div
        className="w-full max-w-5xl flex items-center justify-between text-paper-light mb-3 px-1"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-typewriter text-xs sm:text-sm text-paper-light/80">
          {total > 1 ? `${currentIndex + 1} / ${total}` : ''}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="px-3 py-1.5 rounded-sm bg-white/10 hover:bg-white/20 text-paper-light text-sm font-typewriter transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-4"
            aria-label={zoomed ? "Réduire l'image" : "Zoomer sur l'image"}
          >
            {zoomed ? 'Zoom −' : 'Zoom +'}
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-white/10 hover:bg-white/20 text-paper-light text-2xl font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-4"
            aria-label="Fermer la visionneuse"
          >
            &times;
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div className="relative w-full max-w-5xl flex-1 min-h-0 flex items-center justify-center">
        {total > 1 && onPrev && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-1 sm:left-2 z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/75 text-paper-light text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-4"
            aria-label="Image précédente"
          >
            ‹
          </button>
        )}

        <div
          className={`w-full h-full flex items-center justify-center ${
            zoomed ? 'overflow-auto cursor-zoom-out items-start' : 'overflow-hidden cursor-zoom-in'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setZoomed((z) => !z);
          }}
        >
          <img
            src={src}
            alt={alt}
            className={
              zoomed
                ? 'max-w-none w-[160%] sm:w-[140%] h-auto rounded-sm shadow-2xl transition-all duration-200'
                : 'max-w-full max-h-full object-contain rounded-sm shadow-2xl transition-all duration-200'
            }
          />
        </div>

        {total > 1 && onNext && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-1 sm:right-2 z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-black/50 hover:bg-black/75 text-paper-light text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-4"
            aria-label="Image suivante"
          >
            ›
          </button>
        )}
      </div>

      {/* Caption bar */}
      {displayCaption && (
        <p
          className="mt-3 max-w-3xl text-center font-handwritten text-xl sm:text-2xl text-paper-light/95 px-4"
          onClick={(e) => e.stopPropagation()}
        >
          {displayCaption}
        </p>
      )}
    </div>
  );
}
