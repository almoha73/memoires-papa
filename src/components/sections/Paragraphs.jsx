export default function Paragraphs({ section }) {
    return (
        <div className="space-y-4 mb-6">
            {section.content.map((p, idx) => (
                <p key={idx} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
            {section.author && (
                <p className="text-xl font-handwritten text-color-2/80" dangerouslySetInnerHTML={{ __html: section.author }} />
            )}
        </div>
    );
}
