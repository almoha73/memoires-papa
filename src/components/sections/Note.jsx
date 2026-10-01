export default function Note({ section }) {
    return (
        <p className="text-xl font-handwritten text-color-2/85 my-4">{section.content}</p>
    );
}
