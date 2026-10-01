import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? "text-color-1 font-handwritten text-2xl border-b-2 border-color-3 pb-0.5"
      : "text-color-2 font-handwritten text-2xl hover:text-color-3 transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-paper-light/90 backdrop-blur-md shadow-[0_10px_24px_-18px_rgba(74,55,40,0.7)] border-b border-color-5/70">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex justify-between items-center h-20">
          <NavLink to="/" className="flex items-baseline gap-2">
            <span className="font-serif-handwritten text-3xl text-color-1">L&apos;histoire d&apos;une vie</span>
            <span className="hidden sm:inline font-typewriter text-[10px] tracking-widest text-color-2/70 uppercase">
              mémoires
            </span>
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-color-1 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-8">
              <li><NavLink to="/" className={navLinkClasses}>Accueil</NavLink></li>
              <li><NavLink to="/timeline" className={navLinkClasses}>Chronologie</NavLink></li>
              <li><NavLink to="/memoire" className={navLinkClasses}>Mémoires</NavLink></li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <nav className="md:hidden bg-paper-light/95 backdrop-blur border-t border-color-5/70 absolute top-20 left-0 w-full z-40">
          <ul className="flex flex-col space-y-4 px-6 py-6">
            <li>
              <NavLink to="/" onClick={() => setIsOpen(false)} className={navLinkClasses}>
                <span className="block w-full text-3xl">Accueil</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/timeline" onClick={() => setIsOpen(false)} className={navLinkClasses}>
                <span className="block w-full text-3xl">Chronologie</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/memoire" onClick={() => setIsOpen(false)} className={navLinkClasses}>
                <span className="block w-full text-3xl">Mémoires</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
