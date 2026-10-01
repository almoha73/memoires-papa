export default function ExplanationBox({ section }) {
    return (
        <div className="relative bg-color-5/30 border border-color-3/40 border-l-4 border-l-color-3 p-5 my-6 text-base text-color-2 rounded-sm shadow-paper">
            <span className="thumbtack -top-3" />
            {section.title && (
                <h4 className="font-serif-handwritten text-2xl mb-3 border-b border-dashed border-color-3/40 pb-2">
                    {section.title}
                </h4>
            )}
            <div
                className="space-y-3"
                dangerouslySetInnerHTML={{
                    __html: Array.isArray(section.content) ? section.content.join(' ') : section.content
                }}
            />
        </div>
    );
}
