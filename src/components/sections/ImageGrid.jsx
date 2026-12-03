import Masonry from 'react-masonry-css';
import OptimizedImage from '@/components/OptimizedImage';

export default function ImageGrid({ section }) {
    const breakpointColumns = {
        default: section.columns || 4,
        1024: section.columns || 3,
        768: 2,
        640: 1
    };

    if (section.centered) {
        return (
            <div className={`mt-6 mx-auto space-y-6 ${section.className || 'max-w-sm'}`}>
                {section.images.map((img, idx) => (
                    <figure key={idx}>
                        <OptimizedImage src={img.src} alt={img.alt} caption={img.caption} />
                        {img.caption && (
                            <figcaption className="text-lg text-center font-handwritten text-color-2/90 mt-2 px-2">
                                {img.caption}
                            </figcaption>
                        )}
                    </figure>
                ))}
            </div>
        );
    }

    return (
        <Masonry
            breakpointCols={breakpointColumns}
            className={`masonry-grid scatter mt-6 ${section.className || ''}`}
            columnClassName="masonry-grid_column"
        >
            {section.images.map((img, idx) => (
                <div key={idx}>
                    <OptimizedImage
                        src={img.src}
                        alt={img.alt}
                        caption={img.caption}
                    />
                    {img.caption && (
                        <p className="text-lg text-center font-handwritten text-color-2/90 mt-2 px-2">{img.caption}</p>
                    )}
                </div>
            ))}
        </Masonry>
    );
}
