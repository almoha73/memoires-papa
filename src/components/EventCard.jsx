import { Link } from 'react-router-dom';
import SectionRenderer from './SectionRenderer';

export default function EventCard({ event, index, isInsideModal = false }) {
  const cardId = event.id || `event-${index}`;

  return (
    <div id={cardId} className="event-anchor mb-10">
      <div className="paper-card rounded-sm p-6 lg:p-10">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="stamp text-xs">{event.date}</span>
          {!isInsideModal && (
            <Link
              to={`/timeline#timeline-event-${index}`}
              className="font-handwritten text-xl text-color-3 hover:text-color-1 whitespace-nowrap"
            >
              ← Chronologie
            </Link>
          )}
        </div>

        <h2 className="text-3xl lg:text-4xl font-serif-handwritten mt-1 mb-5 text-color-1">
          {event.title}
        </h2>

        {event.subtitle && (
          <h3 className="text-xl font-handwritten text-color-2 mb-4">{event.subtitle}</h3>
        )}

        {event.quote && (
          <blockquote className="relative bg-color-5/25 border-l-4 border-color-3 p-5 mb-8 rounded-r-sm">
            <p className="text-2xl font-handwritten text-color-1/85 leading-snug">
              &quot;{event.quote}&quot;
            </p>
          </blockquote>
        )}

        {event.sections && event.sections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="mb-8 last:mb-0">
            <SectionRenderer section={section} />
          </div>
        ))}
      </div>
    </div>
  );
}
