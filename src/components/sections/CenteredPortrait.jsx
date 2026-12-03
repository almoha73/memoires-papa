import OptimizedImage from '@/components/OptimizedImage';

export default function CenteredPortrait({ section }) {
    const img = section.image;
    const aspectRatio = img.aspectRatio || '1/1';

    return (
        <div className="text-center w-full max-w-xs mx-auto lg:w-1/3 rotate-[-1.5deg]">
            <OptimizedImage
                src={img.src}
                alt={img.alt}
                caption={img.caption}
                taped
                imageClassName="w-full h-full object-cover"
                style={{ aspectRatio, objectFit: 'cover' }}
            />
            {img.caption && (
                <p className="text-lg font-handwritten text-color-2/90 mt-3">{img.caption}</p>
            )}
        </div>
    );
}
