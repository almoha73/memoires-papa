import { useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import ContentModal from '@/components/ContentModal';
import EventCard from '@/components/EventCard';
import { useTimelineData } from '@/hooks/useTimeline';
import { filterEvents } from '@/utils/eventSearch';

const LAST_EVENT_ID_KEY = 'lastTimelineEventId';

export default function Timeline() {
  const { data, loading, error } = useTimelineData();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  // Hash navigation (from Mémoires) or Scroll Restoration Logic
  useEffect(() => {
    if (!loading && data) {
      const hashId = location.hash ? location.hash.slice(1) : null;
      const targetId = hashId || sessionStorage.getItem(LAST_EVENT_ID_KEY);
      if (targetId) {
        const timer = setTimeout(() => {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });
            if (hashId) {
              sessionStorage.setItem(LAST_EVENT_ID_KEY, hashId);
            }
          }
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [loading, data, location.hash]);

  // Save-on-Unmount Logic
  useEffect(() => {
    return () => {
      const cards = document.querySelectorAll('.timeline-card');
      let topCardId = null;

      for (const card of cards) {
        if (card.getBoundingClientRect().top >= 0) {
          topCardId = card.id;
          break;
        }
      }

      if (topCardId) {
        sessionStorage.setItem(LAST_EVENT_ID_KEY, topCardId);
      }
    };
  }, []);

  const extractLocation = useCallback((event) => {
    for (const section of event.sections || []) {
      if (section.type === 'identity-list' && section.items) {
        const locationItem = section.items.find(item =>
          typeof item === 'object' && item.label === 'Lieu de naissance'
        );
        if (locationItem) return locationItem.value;
      }
    }
    return '';
  }, []);

  const filteredEvents = useMemo(
    () => (data ? filterEvents(data.events, searchQuery) : []),
    [data, searchQuery]
  );

  if (loading) {
    return <div className="container mx-auto max-w-7xl px-4 py-12 text-center">Chargement...</div>;
  }

  if (error || !data) {
    return <div className="container mx-auto max-w-7xl px-4 py-12 text-center">Erreur de chargement des données</div>;
  }

  return (
    <>
      <div className="page-timeline">
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="text-center mb-10">
            <p className="font-typewriter text-xs tracking-[0.35em] uppercase text-color-2/80 mb-3">
              Chronologie
            </p>
            <h2 className="text-5xl md:text-6xl font-serif-handwritten text-color-1 mb-4">
              {data.title}
            </h2>
            <p className="text-3xl text-color-3 font-handwritten">
              {data.subtitle}
            </p>
          </div>

          {/* Search bar */}
          <div className="max-w-xl mx-auto mb-12">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un lieu, un nom, une date (ex. Rouen, 1944, Tante Louise)..."
                aria-label="Rechercher dans la chronologie"
                className="w-full paper-card rounded-sm pl-10 pr-10 py-3 text-color-1 placeholder:text-color-2/60 focus:outline-none focus:ring-2 focus:ring-color-3/70"
              />
              <svg
                className="w-5 h-5 text-color-2/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-color-2 hover:text-color-1 text-xl leading-none px-1"
                >
                  &times;
                </button>
              )}
            </div>
            {searchQuery.trim() && (
              <p className="text-center font-typewriter text-xs text-color-2/80 mt-2">
                {filteredEvents.length} {filteredEvents.length > 1 ? 'événements trouvés' : 'événement trouvé'}
              </p>
            )}
          </div>

          {filteredEvents.length === 0 ? (
            <div className="paper-card rounded-sm p-10 text-center max-w-xl mx-auto">
              <p className="font-handwritten text-2xl text-color-2 mb-3">
                Aucun souvenir ne correspond à « {searchQuery} ».
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="font-handwritten text-xl text-color-3 hover:text-color-1 border-b border-dashed border-color-3/60"
              >
                Afficher toute la chronologie
              </button>
            </div>
          ) : (
            <div className="timeline">
              {filteredEvents.map(({ event, index: originalIndex }, displayIndex) => {
                const locationText = extractLocation(event);
                const alignment = displayIndex % 2 === 0 ? 'left' : 'right';

                return (
                  <div
                    key={originalIndex}
                    id={`timeline-event-${originalIndex}`}
                    className={`timeline-card ${alignment}`}
                  >
                    <div className="content">
                      <span className="stamp text-xs mb-3">{event.date}</span>
                      <h3 className="text-2xl font-serif-handwritten text-color-1 mb-2">{event.title}</h3>
                      {locationText && (
                        <p className="text-base text-color-2 mb-2 flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-color-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                          {locationText}
                        </p>
                      )}
                      {event.quote && (
                        <p className="text-xl font-handwritten text-color-2/90 leading-snug mb-4">&quot;{event.quote}&quot;</p>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedEvent({ event, index: originalIndex })}
                        className="font-handwritten text-xl text-color-3 hover:text-color-1 border-b border-dashed border-color-3/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-3 rounded-sm"
                      >
                        Lire la suite →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {selectedEvent && (
        <ContentModal
          isOpen={!!selectedEvent}
          title={selectedEvent.event.title}
          onClose={() => setSelectedEvent(null)}
        >
          <EventCard event={selectedEvent.event} index={selectedEvent.index} isInsideModal={true} />
        </ContentModal>
      )}
    </>
  );
}
