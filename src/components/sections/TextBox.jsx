export default function TextBox({ section }) {
    return (
        <div className={`bg-color-5/30 border border-color-3/30 border-l-4 border-${section.style || 'color-4'} p-5 my-6 rounded-sm shadow-paper`}>
            <p className="text-color-1/85 leading-relaxed italic">{section.content}</p>
        </div>
    );
}
