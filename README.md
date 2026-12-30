# FAQ Défimédoc

Page FAQ statique aux couleurs de [defimedoc.fr](https://defimedoc.fr), hébergeable sur n'importe quel serveur ou GitHub Pages.

## Structure

```
faq-defimedoc/
├── index.html          ← Page principale
├── css/
│   └── style.css       ← Tous les styles (variables, composants)
├── js/
│   └── main.js         ← Accordion, recherche, liens directs, mesure, surlignage sidebar
├── assets/
│   └── img/
│       ├── site/                ← Fichiers repris tels quels de www.defimedoc.fr
│       │   ├── background-top.png   ← Fond du hero (/assets/background-top-BE8SGWyz.png)
│       │   └── logo-picto.svg       ← Picto vert de la barre de navigation
│       ├── andpc/, mcps/        ← Captures des tutoriels
│       └── favicon.png          ← Favicon onglet navigateur
└── README.md
```

## Déploiement

### GitHub Pages
1. Push le dossier sur un repo GitHub
2. Settings → Pages → Source: `main` / `root`
3. Accessible sur `https://<org>.github.io/<repo>/`

### Serveur classique (Apache/Nginx)
Déposer le dossier à la racine ou dans un sous-dossier du vhost. Aucune dépendance serveur, tout est statique.

### Sous-domaine recommandé
`aide.defimedoc.fr` ou `faq.defimedoc.fr`

## Ajouter / modifier une question

Chaque question est un bloc `.accordion-item` dans `index.html` :

```html
<div class="accordion-item" id="ma-question">
  <button type="button" class="accordion-btn" onclick="toggle(this)" aria-expanded="false" aria-controls="reponse-ma-question">
    <span class="accordion-btn-text">Ma question ici</span>
    <span class="accordion-icon" aria-hidden="true"></span>
  </button>
  <div class="accordion-body" id="reponse-ma-question">
    <div class="accordion-body-inner">
      <!-- Contenu HTML libre -->
    </div>
  </div>
</div>
```

L'`id` doit être court, unique et ne plus changer une fois publié : il sert de lien direct (`…/#ma-question`). Le bouton « Copier le lien » et la recherche sont ajoutés automatiquement par `main.js`.

### Composants disponibles dans `.accordion-body-inner`

| Composant | Classe | Usage |
|-----------|--------|-------|
| Étapes numérotées | `.steps` + `.step` | Procédures pas-à-pas |
| Encadré coloré | `.callout` | Astuces, alertes |
| Liste à cocher | `.checklist` + `.checklist-item` | Critères, éligibilité |
| Carte métriques | `.criteria-card` + `.crit` | Ex : critères DPC |

## Formulaire de contact (à venir)

Un formulaire est prévu sur `https://www.defimedoc.fr/contact`, pas encore en production. **D'ici là, ne pas créer de lien vers cette adresse** : la FAQ renvoie vers `contact@defimedoc.fr`.

Le jour de la mise en ligne, retrouver tous les endroits à adapter avec `grep -n 'mailto:contact@defimedoc.fr' index.html`, puis remplacer le lien et sa phrase (« Écrivez-nous à… »).

## Ajouter une section

1. Ajouter un `<section class="faq-section" id="ma-section">` dans `index.html`
2. Ajouter le lien correspondant dans la sidebar :
```html
<a href="#ma-section">Ma section</a>
```

## Intégration dans www.defimedoc.fr

Le design reprend le CSS en production sur `www.defimedoc.fr` (relevé le 29/12/2026 sur `/` et `/dpc`). Les classes styled-components citées sont générées au build : elles peuvent changer, elles servent seulement à retrouver le composant.

### À ne pas reprendre
La barre de navigation, le bandeau contact, le pied de page et le bandeau cookies ne sont là que pour la version autonome : le site a déjà les siens. Ne reprendre que `.hero` et `<main>`.

### Correspondance des composants

| FAQ | Équivalent sur le site | Classe relevée |
|-----|------------------------|----------------|
| `.accordion-item` | Question de la FAQ, page `/dpc` | `.fZogMb` |
| `.accordion-btn-text` | Titre `h4.text-subheading` de cette FAQ | `.bkHJUr` |
| `.accordion-icon` | Bouton rond de cette FAQ (`.opened` une fois ouvert) | `.hxOVuu` |
| `.separator` | Trait vert dégradé (`hr`) | `.bxQwLP` |
| `.top` | Fond du hero de l'accueil | `.bTwjrZ` |
| `.navbar` | Barre de navigation | `.hCOOOI` |
| `.btn` | Bouton vert | `.kAhWWW` |
| `.search-input` | Style global `input` | — |
| `.contact` | Bandeau « Besoin d'informations » | `.czZRei` |
| `.footer` | Pied de page | `.iAQsGb` |

Sans équivalent relevé sur ces deux pages : `.sidebar`, `.quick-links`, `.callout`, `.steps`, `.choice-card`, `.andpc-step`, `.criteria-card`.

### Variables CSS

Dans `:root`, au début de `css/style.css` : `--green` `#00e5a6`, `--navy` `#032148`, `--blue` `#163262`, `--blue-light` `#104784`. Les teintes ajoutées pour la FAQ sont signalées en commentaire.

Polices : `brother-1816` (titres, kit Adobe Fonts `cvz1ogp` du site) et `Montserrat` (textes).

### Écarts volontaires avec le site
- **Pas de violet** : `#726aff` est réservé à l'univers DPC. La FAQ reprend la structure de l'accordéon de `/dpc`, mais avec les couleurs de l'accueil (titres `#163262`, trait gris, vert au survol et à l'ouverture). Le bouton « Formation DPC » du menu est en contour blanc.
- Titre des questions en 1.25rem au lieu de 1.5em (37 questions sur la page).
- Liens dans les réponses en `#104784` (bleu des dégradés de `/dpc`) souligné : le vert `#00e5a6` est trop clair sur fond blanc.
- Texte du pied de page éclairci (`#8ea4e4`), pour la même raison de lisibilité.

### À conserver
- Les `id` des questions : ils servent de liens directs (`#factures`, `#tuto-mcps`…).
- Les attributs `data-keywords` : mots-clés supplémentaires de la recherche.
- `aria-expanded` / `aria-controls` sur les boutons.

## Évolution prévue (admin)

Pour une interface d'administration permettant de gérer les questions sans toucher au code, les pistes recommandées sont :

- **JSON statique** : extraire les Q&A dans un fichier `data/faq.json`, charger via `fetch()` au démarrage — zéro backend, compatible GitHub Pages
- **CMS headless** (Netlify CMS, Decap CMS) : interface visuelle, édition directe dans le repo Git
- **Backend léger** (Node/Express ou PHP) : CRUD sur un fichier JSON ou une base SQLite, avec interface admin protégée par mot de passe
