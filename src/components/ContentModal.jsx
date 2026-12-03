import { useEffect, useRef } from 'react';
import { useLightbox } from '@/context/LightboxContext';

export default function ContentModal({ isOpen, onClose, title = "Détail de l'événement", children }) {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const lightbox = useLightbox();
  const isLightboxOpen = lightbox?.isOpen ?? false;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && !isLightboxOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose, isLightboxOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-content-modal="true"
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative paper-card rounded-sm shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 lg:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-color-2 text-4xl font-bold hover:text-color-1 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-3 rounded-sm px-2 leading-none"
          aria-label="Fermer"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
