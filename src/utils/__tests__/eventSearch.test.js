import { describe, it, expect } from 'vitest';
import { filterEvents, normalizeText } from '@/utils/eventSearch';

const sampleEvents = [
  {
    date: '8 FÉVRIER 1939',
    title: 'Le Commencement',
    quote: 'Une naissance en hiver',
    sections: [
      {
        type: 'identity-list',
        items: [{ label: 'Lieu de naissance', value: 'Paris 15e' }],
      },
    ],
  },
  {
    date: 'AOÛT 1944',
    title: 'La Libération de Chevilly-Larue',
    sections: [
      {
        type: 'paragraphs',
        content: '<strong>Tante Louise</strong> nous attendait dans la cave.',
      },
      {
        type: 'image-grid',
        images: [{ src: 'images/test.webp', alt: 'Rue du Gros-Horloge', caption: 'Souvenir de Rouen' }],
      },
    ],
  },
];

describe('eventSearch', () => {
  it('normalizes accents and strips HTML', () => {
    expect(normalizeText('<strong>Libération à Évreux</strong>')).toBe(' liberation a evreux ');
  });

  it('returns all events with original indexes when query is empty', () => {
    const res = filterEvents(sampleEvents, '');
    expect(res).toHaveLength(2);
    expect(res[0].index).toBe(0);
    expect(res[1].index).toBe(1);
  });

  it('matches accents-insensitively across titles, HTML content, and captions', () => {
    expect(filterEvents(sampleEvents, 'liberation')).toHaveLength(1);
    expect(filterEvents(sampleEvents, 'tante louise')[0].index).toBe(1);
    expect(filterEvents(sampleEvents, 'rouen')[0].index).toBe(1);
    expect(filterEvents(sampleEvents, 'paris 1939')[0].index).toBe(0);
  });

  it('returns empty array when no event matches', () => {
    expect(filterEvents(sampleEvents, 'inexistant')).toHaveLength(0);
  });
});
