import OptimizedImage from '@/components/OptimizedImage';

const WIDTH_CLASSES = {
    '1/4': 'lg:w-1/4',
    '1/3': 'lg:w-1/3',
    '1/2': 'lg:w-1/2',
    '2/3': 'lg:w-2/3',
    '3/4': 'lg:w-3/4',
};

export default function ImageTextLayout({ section }) {
    const imageWidthKey = section.imageWidth || '1/3';
    const contentWidthKey = imageWidthKey === '1/3' ? '2/3' : '1/2';
    const imageWidthClass = WIDTH_CLASSES[imageWidthKey] || 'lg:w-1/3';
    const contentWidthClass = WIDTH_CLASSES[contentWidthKey] || 'lg:w-2/3';

    if (section.multipleImages && section.images) {
        return (
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className={`w-full max-w-xs mx-auto lg:mx-0 ${imageWidthClass} grid grid-cols-2 gap-4`}>
                    {section.images.map((img, idx) => (
                        <OptimizedImage
                            key={idx}
                            src={img.src}
                            alt={img.alt}
                            caption={img.caption}
                        />
                    ))}
                </div>
                <div className={contentWidthClass}>
                    <div className="space-y-4">
                        {section.content.map((p, idx) => (
                            <p key={idx} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className={`w-full max-w-xs mx-auto lg:mx-0 ${imageWidthClass} flex-shrink-0`}>
                <OptimizedImage
                    src={section.image.src}
                    alt={section.image.alt}
                    caption={section.image.caption}
                />
            </div>
            <div className={contentWidthClass}>
                <div className="space-y-4">
                    {section.content.map((p, idx) => (
                        <p key={idx} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
                    ))}
                </div>
            </div>
        </div>
    );
}
