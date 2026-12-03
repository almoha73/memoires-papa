import { createContext, useContext, useState, useCallback } from 'react';
import ImageModal from '@/components/ImageModal';

const LightboxContext = createContext(null);

export function LightboxProvider({ children }) {
    const [gallery, setGallery] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);

    const openLightbox = useCallback((item, triggerEl = null) => {
        const modalScope = triggerEl?.closest?.('[data-content-modal="true"]');
        const root = modalScope || document;
        const nodes = Array.from(root.querySelectorAll('[data-lightbox-src]'));

        const seen = new Set();
        const items = [];
        for (const node of nodes) {
            const src = node.getAttribute('data-lightbox-src');
            if (!src || seen.has(src)) continue;
            seen.add(src);
            items.push({
                src,
                alt: node.getAttribute('data-lightbox-alt') || '',
                caption: node.getAttribute('data-lightbox-caption') || '',
            });
        }

        const idx = items.findIndex((i) => i.src === item.src);
        if (idx >= 0) {
            setGallery(items);
            setCurrentIndex(idx);
        } else {
            setGallery([item]);
            setCurrentIndex(0);
        }
    }, []);

    const closeLightbox = useCallback(() => {
        setCurrentIndex(-1);
        setGallery([]);
    }, []);

    const goNext = useCallback(() => {
        setCurrentIndex((prev) => (gallery.length > 1 ? (prev + 1) % gallery.length : prev));
    }, [gallery.length]);

    const goPrev = useCallback(() => {
        setCurrentIndex((prev) => (gallery.length > 1 ? (prev - 1 + gallery.length) % gallery.length : prev));
    }, [gallery.length]);

    const isOpen = currentIndex >= 0 && gallery[currentIndex] != null;
    const currentImage = isOpen ? gallery[currentIndex] : null;

    return (
        <LightboxContext.Provider value={{ openLightbox, closeLightbox, isOpen }}>
            {children}
            <ImageModal
                isOpen={isOpen}
                image={currentImage}
                currentIndex={currentIndex}
                total={gallery.length}
                onClose={closeLightbox}
                onNext={goNext}
                onPrev={goPrev}
            />
        </LightboxContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLightbox() {
    return useContext(LightboxContext);
}
