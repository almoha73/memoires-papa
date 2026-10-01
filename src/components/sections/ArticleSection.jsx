export default function ArticleSection({ section }) {
    return (
        <div className="mb-6">
            <h4 className="text-2xl font-serif-handwritten text-color-1 mb-3">{section.title}</h4>
            {section.subtitle && (
                <p className="leading-relaxed mb-2 font-typewriter text-sm uppercase tracking-wide text-color-2"><strong>{section.subtitle}</strong></p>
            )}
            {section.content.map((p, idx) => (
                <p key={idx} className="leading-relaxed mb-2">{p}</p>
            ))}
            {section.author && (
                <p className="text-xl font-handwritten text-color-2/80" dangerouslySetInnerHTML={{ __html: section.author }} />
            )}
        </div>
    );
}
