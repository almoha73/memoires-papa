# L'histoire d'une vie — Mémoires de Philippe Beaumatin

Site familial interactif présentant les mémoires chronologiques de Philippe Beaumatin (de 1939 à aujourd'hui), illustrés par des photographies, lettres et documents d'archives dans une mise en page inspirée d'un album de souvenirs (*scrapbook*).

## Fonctionnalités

- **Accueil** : présentation et collage photographique d'époque.
- **Chronologie** : frise chronologique interactive avec recherche par mot-clé et lecture détaillée en modale.
- **Mémoires** : lecture continue organisée par classeurs, sommaire fixe sur ordinateur et repliable sur mobile, recherche plein texte insensible aux accents, et bouton « retour en haut ».
- **Visionneuse d'archives (Lightbox)** : agrandissement au clic ou au clavier, légendes, navigation précédent/suivant et mode zoom pour lire les documents manuscrits.

## Stack technique

- **React 19** & **React Router 7**
- **Vite 7**
- **Tailwind CSS 3**
- **Vitest** & **Testing Library**
- Déploiement prévu sur **Vercel** (configuration SPA dans `vercel.json`).

## Démarrage en local

```bash
npm install
npm run dev       # Serveur local sur http://localhost:5173
```

### Autres commandes

```bash
npm run build     # Build de production (dist/)
npm run preview   # Prévisualisation du build
npm run lint      # Vérification ESLint
npm test          # Tests unitaires Vitest
```

## Organisation du projet

```text
public/
  data/timeline.json   # Source unique du contenu (chapitres, textes, légendes)
  images/              # Photographies et documents d'archives (format WebP)
src/
  pages/               # Home, Timeline, Memoire
  components/          # Header, Layout, EventCard, Lightbox, Modales, BackToTop
  components/sections/ # Composants de rendu par type de section JSON
  context/             # LightboxContext (galerie globale)
  hooks/               # useTimeline (chargement avec cache en mémoire)
  utils/               # eventSearch (recherche plein texte)
```

Pour les conventions détaillées (types de sections JSON, règles d'optimisation d'images, ancres), voir [AGENTS.md](./AGENTS.md).
