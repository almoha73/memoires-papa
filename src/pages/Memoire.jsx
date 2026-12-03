import { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import EventCard from '@/components/EventCard';
import { useTimelineData } from '@/hooks/useTimeline';
import { filterEvents } from '@/utils/eventSearch';

export default function Memoire() {
  const { data, loading, error } = useTimelineData();
  const [activeSection, setActiveSection] = useState(null);
  const [activeClasseur, setActiveClasseur] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const location = useLocation();

  const classeurs = [
    { id: 1, title: 'Classeur 1', subtitle: "L'Enfance et la Guerre" },
    { id: 2, title: 'Classeur 2', subtitle: 'À venir...' },
    { id: 3, title: 'Classeur 3', subtitle: 'À venir...' },
  ];

  const filteredEvents = useMemo(
    () => (data ? filterEvents(data.events, searchQuery) : []),
    [data, searchQuery]
  );

  const scrollToEvent = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({ behavior: 'auto', block: 'start' });
    window.history.pushState(null, '', `#${id}`);

    // Re-adjust after lazy images above/at destination decode
    setTimeout(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 300);
    setTimeout(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 800);
  }, []);

  // Scroll to anchor after data is loaded and images are loaded
  useEffect(() => {
    if (!loading && data && location.hash) {
      const hash = location.hash;

      const images = Array.from(document.images);
      const imagePromises = images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => {
          img.onload = img.onerror = resolve;
        });
      });

      Promise.all(imagePromises).then(() => {
        setTimeout(() => {
          const targetElement = document.querySelector(hash);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });

            setTimeout(() => {
              targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });
            }, 500);

            setTimeout(() => {
              targetElement.scrollIntoView({ behavior: 'auto', block: 'start' });
            }, 1200);
          }
        }, 100);
      });
    }
  }, [loading, data, location.hash, activeClasseur]);

  // Handle intersection observer for active TOC link
  useEffect(() => {
    if (loading || !data || activeClasseur !== 1) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      rootMargin: '-20% 0px -79% 0px'
    });

    filteredEvents.forEach(({ event, index }) => {
      const element = document.getElementById(event.id || `event-${index}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [loading, data, activeClasseur, filteredEvents]);

  if (loading) {
    return <div className="container mx-auto max-w-7xl px-4 py-12 text-center">Chargement...</div>;
  }

  if (error || !data) {
    return <div className="container mx-auto max-w-7xl px-4 py-12 text-center">Erreur de chargement des données</div>;
  }

  const activeEventTitle = filteredEvents.find(
    ({ event, index }) => (event.id || `event-${index}`) === activeSection
  )?.event?.title;

  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="text-center mb-12">
        <p className="font-typewriter text-xs tracking-[0.35em] uppercase text-color-2/80 mb-3">
          Mémoires
        </p>
        <h2 className="text-5xl md:text-6xl font-serif-handwritten text-color-1 mb-4">
          {data.title}
        </h2>
        <p className="text-3xl text-color-3 font-handwritten">
          {data.subtitle}
        </p>
      </div>

      {/* Classeur Selection Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {classeurs.map((classeur) => (
          <button
            key={classeur.id}
            type="button"
            onClick={() => {
              setActiveClasseur(classeur.id);
              setMobileTocOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-6 py-4 rounded-sm border transition-all duration-300 flex flex-col items-center min-w-[200px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-3 ${
              activeClasseur === classeur.id
                ? 'bg-color-1 text-paper-light border-color-1 scale-105 shadow-paper'
                : 'paper-card text-color-2 hover:border-color-3/60 hover:-translate-y-0.5'
            }`}
          >
            <span className={`font-serif-handwritten text-2xl ${activeClasseur === classeur.id ? 'text-paper-light' : 'text-color-1'}`}>
              {classeur.title}
            </span>
            <span className={`font-handwritten text-lg mt-1 ${activeClasseur === classeur.id ? 'text-paper-light/85' : 'text-color-3'}`}>
              {classeur.subtitle}
            </span>
          </button>
        ))}
      </div>

      {activeClasseur === 1 ? (
        <>
          {/* Search bar */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher dans les mémoires (nom, lieu, date, mot-clé)..."
                aria-label="Rechercher dans les mémoires"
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
                {filteredEvents.length} {filteredEvents.length > 1 ? 'chapitres trouvés' : 'chapitre trouvé'}
              </p>
            )}
          </div>

          {/* Mobile Collapsible Table of Contents */}
          {filteredEvents.length > 0 && (
            <div className="lg:hidden sticky top-20 z-30 mb-6">
              <div className="paper-card rounded-sm">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((open) => !open)}
                  aria-expanded={mobileTocOpen}
                  aria-controls="mobile-toc-list"
                  className="w-full flex items-center justify-between px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-color-3 rounded-sm"
                >
                  <div className="min-w-0 pr-3">
                    <span className="font-serif-handwritten text-xl text-color-1">
                      Sommaire ({filteredEvents.length})
                    </span>
                    {activeEventTitle && !mobileTocOpen && (
                      <p className="text-xs font-typewriter text-color-3 truncate mt-0.5">
                        {activeEventTitle}
                      </p>
                    )}
                  </div>
                  <svg
                    className={`w-5 h-5 text-color-1 flex-shrink-0 transition-transform duration-200 ${mobileTocOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {mobileTocOpen && (
                  <nav
                    id="mobile-toc-list"
                    aria-label="Sommaire mobile"
                    className="border-t border-dashed border-color-3/40 max-h-[60vh] overflow-y-auto px-4 py-3"
                  >
                    <ul className="space-y-3">
                      {filteredEvents.map(({ event, index }) => {
                        const id = event.id || `event-${index}`;
                        const isActive = activeSection === id;
                        return (
                          <li key={index}>
                            <a
                              href={`#${id}`}
                              className={`block text-base transition-colors ${isActive ? 'text-color-3 font-handwritten text-2xl' : 'text-color-2 hover:text-color-3'}`}
                              onClick={(e) => {
                                e.preventDefault();
                                setMobileTocOpen(false);
                                scrollToEvent(id);
                              }}
                            >
                              <span className="text-xs font-typewriter text-color-3 block">{event.date}</span>
                              {event.title}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                )}
              </div>
            </div>
          )}

          {filteredEvents.length === 0 ? (
            <div className="paper-card rounded-sm p-10 text-center max-w-xl mx-auto">
              <p className="font-handwritten text-2xl text-color-2 mb-3">
                Aucun chapitre ne correspond à « {searchQuery} ».
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="font-handwritten text-xl text-color-3 hover:text-color-1 border-b border-dashed border-color-3/60"
              >
                Afficher tous les chapitres
              </button>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8 transition-opacity duration-500">
              {/* Table of Contents - Desktop Sidebar */}
              <aside className="hidden lg:block w-1/4">
                <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto paper-card rounded-sm p-6">
                  <h3 className="font-serif-handwritten text-2xl text-color-1 mb-4 border-b border-dashed border-color-3/40 pb-2 sticky top-0 bg-paper-light/95 z-10 -mt-2 pt-2">
                    Sommaire
                  </h3>
                  <nav aria-label="Sommaire">
                    <ul className="space-y-3">
                      {filteredEvents.map(({ event, index }) => {
                        const id = event.id || `event-${index}`;
                        const isActive = activeSection === id;
                        return (
                          <li key={index}>
                            <a
                              href={`#${id}`}
                              className={`block text-base transition-colors ${isActive ? 'text-color-3 font-handwritten text-2xl' : 'text-color-2 hover:text-color-3'}`}
                              onClick={(e) => {
                                e.preventDefault();
                                scrollToEvent(id);
                              }}
                            >
                              <span className="text-sm text-color-3 block">{event.date}</span>
                              {event.title}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>
              </aside>

              {/* Main Content */}
              <div id="events-container" className="lg:w-3/4 pb-[60vh]">
                {filteredEvents.map(({ event, index }) => (
                  <EventCard key={index} event={event} index={index} />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="paper-card paper-card--torn rounded-sm p-12 text-center max-w-2xl mx-auto">
          <svg className="w-16 h-16 mx-auto text-color-3 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <h3 className="text-3xl font-serif-handwritten text-color-1 mb-2">Transcription en cours...</h3>
          <p className="text-color-2 font-handwritten text-xl">
            Le contenu de ce classeur n&apos;a pas encore été retranscrit.
            Revenez plus tard pour lire la suite de ces mémoires !
          </p>
        </div>
      )}
    </div>
  );
}
