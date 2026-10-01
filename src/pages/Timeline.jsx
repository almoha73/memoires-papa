import { useState, useEffect, useCallback } from 'react';
import ContentModal from '@/components/ContentModal';
import EventCard from '@/components/EventCard';
import ImageModal from '@/components/ImageModal';
import { useTimelineData } from '@/hooks/useTimeline';

const LAST_EVENT_ID_KEY = 'lastTimelineEventId';

export default function Timeline() {
  const { data, loading, error } = useTimelineData();
  const [selectedEvent, setSelectedEvent] = useState(null); // For Event details modal
  const [imageModalSrc, setImageModalSrc] = useState(null); // For Image lightbox modal

  // Scroll Restoration Logic
  useEffect(() => {
    if (!loading && data) {
      const savedId = sessionStorage.getItem(LAST_EVENT_ID_KEY);
      if (savedId) {
        setTimeout(() => {
          const targetElement = document.getElementById(savedId);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        }, 100);
      }
    }
  }, [loading, data]);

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

  // Setup lightbox click handlers
  useEffect(() => {
    const handleImageClick = (e) => {
      if (e.target.classList.contains('lightbox-trigger')) {
        setImageModalSrc(e.target.src);
      }
    };

    document.addEventListener('click', handleImageClick);
    return () => document.removeEventListener('click', handleImageClick);
  }, []);

  // Manage body overflow based on modal state
  useEffect(() => {
    document.body.style.overflow = (selectedEvent || imageModalSrc) ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedEvent, imageModalSrc]);

  const extractLocation = useCallback((event) => {
    for (const section of event.sections || []) {
      if (section.type === 'identity-list' && section.items) {
        // Location logic seems specific to identity-list
        // But the previous implementation looked for label/value which matched my intuition
        // Actually the previous code had: const locationItem = section.items.find(item => item.label === 'Lieu de naissance');
        // Let's keep it but make it safer.
        const locationItem = section.items.find(item =>
          typeof item === 'object' && item.label === 'Lieu de naissance'
        );
        if (locationItem) return locationItem.value;
      }
    }
    return '';
  }, []);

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
          <div className="text-center mb-14">
            <p className="font-typewriter text-xs tracking-[0.35em] uppercase text-color-2/70 mb-3">
              Chronologie
            </p>
            <h2 className="text-5xl md:text-6xl font-serif-handwritten text-color-1 mb-4">
              {data.title}
            </h2>
            <p className="text-3xl text-color-3 font-handwritten">
              {data.subtitle}
            </p>
          </div>

          <div className="timeline">
            {data.events.map((event, index) => {
              const location = extractLocation(event);
              const alignment = index % 2 === 0 ? 'left' : 'right';

              return (
                <div key={index} id={`timeline-event-${index}`} className={`timeline-card ${alignment}`}>
                  <div className="content">
                    <span className="stamp text-xs mb-3">{event.date}</span>
                    <h3 className="text-2xl font-serif-handwritten text-color-1 mb-2">{event.title}</h3>
                    {location && (
                      <p className="text-base text-color-2 mb-2 flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-color-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21s7-5.686 7-11a7 7 0 10-14 0c0 5.314 7 11 7 11z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        {location}
                      </p>
                    )}
                    {event.quote && (
                      <p className="text-xl font-handwritten text-color-2/90 leading-snug mb-4">&quot;{event.quote}&quot;</p>
                    )}
                    <button
                      onClick={() => setSelectedEvent({ event, index })}
                      className="font-handwritten text-xl text-color-3 hover:text-color-1 border-b border-dashed border-color-3/60"
                    >
                      Lire la suite →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {selectedEvent && (
        <ContentModal isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
          <EventCard event={selectedEvent.event} index={selectedEvent.index} isInsideModal={true} />
        </ContentModal>
      )}

      {imageModalSrc && (
        <ImageModal
          isOpen={!!imageModalSrc}
          imageSrc={imageModalSrc}
          onClose={() => setImageModalSrc(null)}
        />
      )}
    </>
  );
}
