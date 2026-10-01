import { Link } from 'react-router-dom';
import OptimizedImage from '@/components/OptimizedImage';

const collages = [
  { src: '/images/tantelouise-memere-jacques-papa.jpeg', alt: 'Tantelouise, Mémère et Jacques avec Papa', rotate: '-rotate-6', top: 'top-6', left: 'left-0' },
  { src: '/images/papa2.jpg', alt: 'Philippe Beaumatin', rotate: 'rotate-2', top: 'top-0', left: 'left-[34%]' },
  { src: '/images/jacques-philippe.jpg', alt: 'Jacques et Philippe', rotate: 'rotate-6', top: 'top-8', left: 'right-0' },
];

export default function Home() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-14">

      <div className="text-center mb-10 animate-fade-up">
        <p className="font-typewriter text-xs tracking-[0.35em] uppercase text-color-2/70 mb-3">
          Album de famille
        </p>
        <h2 className="font-serif-handwritten text-5xl md:text-6xl text-color-1 mb-4">
          L&apos;histoire d&apos;une vie
        </h2>
        <p className="font-handwritten text-3xl text-color-3">
          Mémoires de Philippe Beaumatin
        </p>
      </div>

      <div className="relative h-72 sm:h-96 max-w-3xl mx-auto mb-16">
        {collages.map((photo, idx) => (
          <div
            key={idx}
            className={`absolute w-40 sm:w-56 ${photo.rotate} ${photo.top} ${photo.left} hover:z-20 hover:scale-105 transition-transform duration-300`}
            style={{ zIndex: idx === 1 ? 10 : 5 }}
          >
            <span className="tape tape--tl" />
            <OptimizedImage
              src={photo.src}
              alt={photo.alt}
              taped={idx === 1}
              imageClassName="w-full h-auto object-cover"
            />
          </div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="paper-card paper-card--torn rounded-sm p-8 md:p-10 mb-10">
          <h3 className="font-handwritten text-4xl text-color-1 mb-4">Bienvenue</h3>
          <p className="text-color-2 mb-6 leading-relaxed">
            Découvrez l&apos;histoire fascinante de Philippe Beaumatin à travers deux sections :
          </p>
          <ul className="space-y-3 text-color-2">
            <li>
              <strong className="font-typewriter text-color-1">Chronologie :</strong> une vue d&apos;ensemble des événements marquants de sa vie, présentés de manière interactive et chronologique.
            </li>
            <li>
              <strong className="font-typewriter text-color-1">Mémoires :</strong> le récit complet et détaillé de ses souvenirs, enrichi de photographies et de documents d&apos;époque.
            </li>
          </ul>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Link
            to="/timeline"
            className="paper-card rounded-sm p-6 text-center group hover:-translate-y-1 transition-transform duration-300"
          >
            <p className="font-typewriter text-xs tracking-widest uppercase text-color-2/70 mb-2">Parcourir</p>
            <h4 className="font-serif-handwritten text-3xl text-color-1 group-hover:text-color-3 transition-colors">Chronologie</h4>
          </Link>
          <Link
            to="/memoire"
            className="paper-card rounded-sm p-6 text-center group hover:-translate-y-1 transition-transform duration-300"
          >
            <p className="font-typewriter text-xs tracking-widest uppercase text-color-2/70 mb-2">Lire</p>
            <h4 className="font-serif-handwritten text-3xl text-color-1 group-hover:text-color-3 transition-colors">Mémoires</h4>
          </Link>
        </div>
      </div>
    </div>
  );
}
