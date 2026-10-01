import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import EventCard from '@/components/EventCard';
import ImageModal from '@/components/ImageModal';
import { useTimelineData } from '@/hooks/useTimeline';

export default function Memoire() {
  const { data, loading, error } = useTimelineData();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('');
  const [activeSection, setActiveSection] = useState(null);
  const [activeClasseur, setActiveClasseur] = useState(1);
  const location = useLocation();

  // Mock data for binders
  const classeurs = [
    { id: 1, title: 'Classeur 1', subtitle: 'L\'Enfance et la Guerre' },
    { id: 2, title: 'Classeur 2', subtitle: 'À venir...' },
    { id: 3, title: 'Classeur 3', subtitle: 'À venir...' },
  ];

  // Scroll to anchor after data is loaded and images are loaded
  useEffect(() => {
    if (!loading && data && location.hash) {
      const hash = location.hash;

      // Wait for all images to load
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

            // Re-adjust after images at destination start loading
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

  // Setup lightbox click handlers
  useEffect(() => {
    const handleImageClick = (e) => {
      if (e.target.classList.contains('lightbox-trigger')) {
        setModalImage(e.target.src);
        setModalOpen(true);
      }
    };

    document.addEventListener('click', handleImageClick);
    return () => document.removeEventListener('click', handleImageClick);
  }, []);

  // Manage body overflow based on modal state
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [modalOpen]);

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
      rootMargin: '-20% 0px -79% 0px' // Trigger near top
    });

    data.events.forEach((event, index) => {
      const element = document.getElementById(event.id || `event-${index}`);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [loading, data, activeClasseur]);

  if (loading) {
    return <div className="container mx-auto max-w-7xl px-4 py-12 text-center">Chargement...</div>;
  }

  if (error || !data) {
    return <div className="container mx-auto max-w-7xl px-4 py-12 text-center">Erreur de chargement des données</div>;
  }

  return (
    <>
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="text-center mb-12">
          <p className="font-typewriter text-xs tracking-[0.35em] uppercase text-color-2/70 mb-3">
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
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {classeurs.map((classeur) => (
            <button
              key={classeur.id}
              onClick={() => {
                setActiveClasseur(classeur.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-6 py-4 rounded-sm border transition-all duration-300 flex flex-col items-center min-w-[200px] ${activeClasseur === classeur.id
                ? 'bg-color-1 text-paper-light border-color-1 scale-105 shadow-paper'
                : 'paper-card text-color-2 hover:border-color-3/60 hover:-translate-y-0.5'
                }`}
            >
              <span className={`font-serif-handwritten text-2xl ${activeClasseur === classeur.id ? 'text-paper-light' : 'text-color-1'}`}>{classeur.title}</span>
              <span className={`font-handwritten text-lg mt-1 ${activeClasseur === classeur.id ? 'text-paper-light/80' : 'text-color-3'}`}>
                {classeur.subtitle}
              </span>
            </button>
          ))}
        </div>

        {activeClasseur === 1 ? (
          <div className="flex flex-col lg:flex-row gap-8 transition-opacity duration-500">
            {/* Table of Contents - Sidebar */}
            <aside className="hidden lg:block w-1/4">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto paper-card rounded-sm p-6">
                <h3 className="font-serif-handwritten text-2xl text-color-1 mb-4 border-b border-dashed border-color-3/40 pb-2 sticky top-0 bg-paper-light/95 pb-2 z-10 -mt-2 pt-2">Sommaire</h3>
                <nav>
                  <ul className="space-y-3">
                    {data.events.map((event, index) => {
                      const id = event.id || `event-${index}`;
                      const isActive = activeSection === id;
                      return (
                        <li key={index}>
                          <a
                            href={`#${id}`}
                            className={`block text-base transition-colors ${isActive ? 'text-color-3 font-handwritten text-2xl' : 'text-color-2 hover:text-color-3'}`}
                            onClick={(e) => {
                              e.preventDefault();
                              const target = document.getElementById(id);
                              if (target) {
                                // Jump directly to avoid loading all intermediate lazy images
                                target.scrollIntoView({ behavior: 'auto', block: 'start' });
                                window.history.pushState(null, '', `#${id}`);

                                // Double check position after destination images decode
                                setTimeout(() => {
                                  target.scrollIntoView({ behavior: 'auto', block: 'start' });
                                }, 300);
                                setTimeout(() => {
                                  target.scrollIntoView({ behavior: 'auto', block: 'start' });
                                }, 800);
                              }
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
              {data.events.map((event, index) => (
                <EventCard key={index} event={event} index={index} />
              ))}
            </div>
          </div>
        ) : (
          <div className="paper-card paper-card--torn rounded-sm p-12 text-center max-w-2xl mx-auto">
            <svg className="w-16 h-16 mx-auto text-color-3 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

      <ImageModal
        isOpen={modalOpen}
        imageSrc={modalImage}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
