# AGENTS.md — Mémoires de Papa

Guide de démarrage pour tout agent IA (ou développeur) qui ouvre ce dépôt.
**Lire ce fichier avant toute modification** pour éviter de perdre du temps.

## 1. Le projet

Site familial de mémoires : *« L'histoire d'une vie — Mémoires de Philippe Beaumatin »*.
Récit chronologique d'une vie (1939 → aujourd'hui), enrichi de photos, documents
d'archives et de contexte historique. Contenu rédigé en **français**.

- Dépôt : https://github.com/almoha73/memoires-papa.git (branche `master`)
- Déploiement : Vercel (SPA, rewrites vers `index.html` — voir `vercel.json`)

## 2. Stack

React 19 · Vite 7 · React Router 7 · Tailwind CSS 3 · Vitest + Testing Library.
Alias d'import : `@/` → `src/` (défini dans `vite.config.js`).

## 3. Commandes

```bash
npm run dev       # serveur de dev Vite (http://localhost:5173)
npm run build     # build de production
npm run lint      # ESLint
npm run test      # Vitest (une passe)
```

Toujours lancer `npm run lint` et `npm run build` après une modification.
`npm test` avant de conclure (les tests existants doivent rester verts).

## 4. Structure

```
public/
  data/timeline.json     # TOUT le contenu du site (source unique de vérité)
  images/                # photos et documents (voir §7)
src/
  App.jsx                # routes (lazy)
  pages/
    Home.jsx             # accueil : collage scrapbook
    Timeline.jsx         # chronologie : timeline alternée + modale
    Memoire.jsx          # lecture : classeurs + sommaire latéral + EventCards
  components/
    Layout.jsx  Header.jsx  EventCard.jsx
    SectionRenderer.jsx  # mappe section.type -> composant
    OptimizedImage.jsx   # image + lazy load + lightbox + cadre photo
    ContentModal.jsx  ImageModal.jsx
    sections/            # un composant par type de section
  hooks/useTimeline.js   # fetch de /data/timeline.json
  index.css              # thème scrapbook (papier, polaroïd, timeline)
tailwind.config.js       # palette + polices + ombres
```

## 5. Données — `public/data/timeline.json`

Structure :

```jsonc
{
  "title": "L'histoire d'une vie",
  "subtitle": "Mémoires de Philippe Beaumatin",
  "events": [
    {
      "date": "20 SEPTEMBRE 1954",     // affiché tel quel (majuscules)
      "title": "...",
      "subtitle": "...",               // optionnel
      "quote": "...",                  // optionnel, mis en exergue
      "id": "mon-ancre",               // optionnel (voir §6 — GOTCHA)
      "sections": [ { "type": "...", ... } ]
    }
  ]
}
```

Types de section disponibles (voir `src/components/sections/` et `SectionRenderer.jsx`) :

| type | rôle | props principales |
|---|---|---|
| `text-box` | encadré simple | `content`, `style` |
| `explanation-box` | encadré explicatif (contexte) | `title`, `content` (HTML, `<br><br>` autorisé) |
| `note` | note en marge | `content` |
| `paragraphs` | paragraphes | `content` (HTML), `author` |
| `calendar` | calendrier avec jour mis en avant | `month`, `highlightDay` |
| `image-grid` | mosaïque d'images | `columns`, `images[]`, `centered`, `className` |
| `image-text-layout` | image(s) + texte côte à côte | `image`/`images`, `imageWidth`, `imagePosition`, `content[]` |
| `identity-list` | liste de faits | `title`, `items[]` |
| `article-section` | article titré | `title`, `subtitle`, `content[]`, `author` |
| `section-with-title` | titre + contenu/listes | `title`, `content`, `list`, `orderedList`, `nestedList` |
| `centered-portrait` | portrait centré | `image{src,alt,caption,aspectRatio}` |
| `subsection-title` | sous-titre | `title` |

**Ajouter un type de section** = créer `src/components/sections/MonType.jsx`
puis l'ajouter au `COMPONENT_MAP` de `src/components/SectionRenderer.jsx`.

Les chemins d'images dans le JSON sont **relatifs sans slash** : `"images/xxx.jpg"`.

## 6. Navigation & ancres — GOTCHA important

Dans `Memoire.jsx`, l'id DOM d'un événement est `event.id || \`event-${index}\``
(cf. `EventCard.jsx`). Le **sommaire latéral** et l'`IntersectionObserver`
(scroll-spy) DOIVENT utiliser exactement la même résolution
(`event.id || \`event-${index}\``), sinon l'entrée du sommaire est cassée
(clic sans effet + jamais surlignée). Un bug de ce type a déjà existé avec
l'événement `chevilly-liberation-part1`.

La page `Timeline.jsx` utilise ses propres ancres `timeline-event-${index}`.

## 7. Images — IMPORTANT

**Le site n'optimise AUCUNE image automatiquement.** Vite sert `public/`
tel quel : une image de 4 Mo est envoyée telle quelle au navigateur.
Il faut donc alléger **manuellement** avant de committer.

Règles appliquées dans ce dépôt :
- redimensionner à **max 1800 px** sur le plus grand côté ;
- JPEG qualité ~82 (ou WebP) ; ne pas agrandir une image plus petite ;
- les PNG **opaques** (photos) doivent être convertis en `.jpg` pour être légers,
  puis **mettre à jour toutes les références** (`timeline.json`, JSX) ;
- garder le même nom de fichier quand c'est possible.

Outils dispo : `Pillow` (Python 3) et `ffmpeg`. Pas d'ImageMagick ni de `sharp`.
Exemple Python :

```python
from PIL import Image, ImageOps
im = ImageOps.exif_transpose(Image.open(src))          # respecte l'orientation EXIF
if max(im.size) > 1800:
    im.thumbnail((1800, 1800), Image.LANCZOS)
im.convert("RGB").save(dst, "JPEG", quality=82, optimize=True, progressive=True)
```

Références : `"images/..."` dans le JSON, `"/images/..."` dans le JSX.

## 8. Design — thème « album / scrapbook »

Défini dans `tailwind.config.js` + `src/index.css`. Ne pas réintroduire de blanc pur.

- **Palette** : `color-1` #4a3728 (encre), `color-2` #6b503a, `color-3` #c1663f
  (terracotta), `color-4` #d9a066, `color-5` #e6d3b3, `paper` #f4ead7,
  `paper-light` #fdfbf5, `ink`.
- **Polices** : `font-serif-handwritten` (Playfair Display italique, titres) ·
  `font-handwritten` (Caveat, citations/légendes) · `font-typewriter`
  (Special Elite, dates/tampons) · Inter (corps).
- **Classes utilitaires** (`index.css`) : `.paper-card` (carte papier),
  `.paper-card--torn`, `.photo-frame` / `.photo-frame--taped` (polaroïd),
  `.tape`, `.stamp`, `.thumbtack`, `.scatter` (rotation auto des mosaïques),
  styles de `.timeline`.
- `OptimizedImage` : props `framed` (cadre photo, défaut `true`), `taped`
  (ruban adhésif), `isLightbox` (défaut `true`). Mettre `framed={false}`
  pour la lightbox plein écran.

**Lightbox** : gérée globalement par un listener de clic sur le document qui
réagit à la classe `.lightbox-trigger` (posée par `OptimizedImage`). Donc
toute image est agrandissable au clic par défaut — pas besoin de code par image.

## 9. Autres points d'attention

- `Memoire.jsx` mémorise la position de lecture dans `sessionStorage` et
  repositionne après chargement des images (plusieurs `scrollIntoView` différés).
  Garder ce comportement en tête avant de « simplifier ».
- `dist/` est généré et **gitignoré** — ne pas éditer à la main.
- Sections de contenu dupliquées : le témoignage sur le directeur de l'Institut
  d'Arsonval est cité dans deux événements (effet de rappel assumé).
- `README.md` est encore le template Vite par défaut (non informatif).

## 10. Historique récent

- Refonte visuelle complète en thème scrapbook (paper, polaroïd, polices
  manuscrites) sur tout le site.
- Optimisation de toutes les images (`public/images` : ~97 Mo → ~18 Mo) ;
  PNG opaques convertis en JPG (+ refs mises à jour).
- Ajout de l'événement « 20 SEPTEMBRE 1954 — L'Institut d'Arsonval et son
  fondateur » (certificat de scolarité de Philippe + recherche sur Édouard
  Soulebeau et Arsène d'Arsonval).
- Ajout du mode `centered` à `image-grid` (document centré, agrandissable).
- Correction du sommaire : prise en compte de `event.id` personnalisé.
