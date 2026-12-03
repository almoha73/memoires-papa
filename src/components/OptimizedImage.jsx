import { useState } from 'react';
import { useLightbox } from '@/context/LightboxContext';

/**
 * A reusable image component for optimizations:
 * - Native lazy loading
 * - Async decoding for better main thread performance
 * - Smooth fade-in effect once loaded
 * - Optional scrapbook photo frame
 * - Accessible keyboard-friendly Lightbox trigger via LightboxContext
 */
export default function OptimizedImage({
    src,
    alt,
    caption = '',
    className = '',
    imageClassName = 'w-full h-auto object-cover',
    style = {},
    isLightbox = true,
    framed = true,
    taped = false,
    ...props
}) {
    const [isLoaded, setIsLoaded] = useState(false);
    const lightbox = useLightbox();

    const baseClasses = `transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`;
    const lightboxClasses = isLightbox ? 'lightbox-trigger cursor-pointer hover:scale-105 transition-transform' : '';
    const frameClasses = framed ? `photo-frame ${taped ? 'photo-frame--taped' : ''}` : 'overflow-hidden rounded-md';

    const imgElement = (
        <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`${baseClasses} ${lightboxClasses} ${imageClassName}`}
            {...props}
        />
    );

    if (isLightbox) {
        return (
            <div className={`${frameClasses} ${className}`} style={style}>
                <button
                    type="button"
                    data-lightbox-src={src}
                    data-lightbox-alt={alt || ''}
                    data-lightbox-caption={caption || ''}
                    onClick={(e) => {
                        e.stopPropagation();
                        lightbox?.openLightbox({ src, alt: alt || '', caption: caption || '' }, e.currentTarget);
                    }}
                    className="block w-full h-full p-0 m-0 border-0 bg-transparent text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-3 rounded-sm"
                    aria-label={alt ? `Agrandir : ${alt}` : "Agrandir l'image"}
                >
                    {imgElement}
                </button>
            </div>
        );
    }

    return (
        <div className={`${frameClasses} ${className}`} style={style}>
            {imgElement}
        </div>
    );
}
