import { useState, useMemo, useRef, useEffect } from 'react';
import { normalizeText } from '@/utils/eventSearch';

export default function SearchBar({
  query,
  onChange,
  results,
  onSelectResult,
  placeholder,
  ariaLabel,
  itemLabelSingular = 'résultat',
  itemLabelPlural = 'résultats',
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Show all chapters when empty & focused; rank title/date matches first when typing
  const rankedSuggestions = useMemo(() => {
    const q = normalizeText(query || '').trim();
    if (!q) return results;
    return [...results].sort((a, b) => {
      const aInTitle = normalizeText(`${a.event.title} ${a.event.date}`).includes(q) ? 0 : 1;
      const bInTitle = normalizeText(`${b.event.title} ${b.event.date}`).includes(q) ? 0 : 1;
      if (aInTitle !== bInTitle) return aInTitle - bInTitle;
      return a.index - b.index;
    });
  }, [results, query]);

  const hasQuery = query.trim().length > 0;

  return (
    <div ref={containerRef} className="max-w-xl mx-auto mb-8 relative z-30">
      <div className="relative">
        <input
          type="search"
          value={query}
          onFocus={() => setDropdownOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setDropdownOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setDropdownOpen(false);
            }
          }}
          placeholder={placeholder}
          aria-label={ariaLabel}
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
        {query && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setDropdownOpen(false);
            }}
            aria-label="Effacer la recherche"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-color-2 hover:text-color-1 text-xl leading-none px-1"
          >
            &times;
          </button>
        )}
      </div>

      {hasQuery && (
        <p className="text-center font-typewriter text-xs text-color-2/80 mt-2">
          {results.length} {results.length > 1 ? itemLabelPlural : itemLabelSingular}
        </p>
      )}

      {dropdownOpen && (
        <div
          role="listbox"
          aria-label="Propositions de recherche"
          className="absolute left-0 right-0 mt-1 bg-paper-light rounded-sm shadow-paper max-h-72 overflow-y-auto border border-color-3/40 z-40"
        >
          {rankedSuggestions.length === 0 ? (
            <div className="px-4 py-3 text-sm text-color-2/80 italic">
              Aucun souvenir trouvé pour « {query} »
            </div>
          ) : (
            <ul className="divide-y divide-color-5/60">
              {rankedSuggestions.map(({ event, index }) => (
                <li key={index}>
                  <button
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      onSelectResult({ event, index });
                    }}
                    className="w-full text-left px-4 py-2.5 hover:bg-color-5/35 transition-colors focus-visible:outline-none focus-visible:bg-color-5/45"
                  >
                    <span className="block font-typewriter text-[11px] text-color-3 uppercase tracking-wider">
                      {event.date}
                    </span>
                    <span className="block font-serif-handwritten text-lg text-color-1 leading-snug">
                      {event.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
