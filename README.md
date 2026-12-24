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
│       ├── logo-white.png       ← Logo blanc (header)
│       ├── logo-blue.png        ← Logo bleu (usage alternatif)
│       ├── logo-icon-green.png  ← Icône seule verte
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
    <span class="accordion-btn-text"><span aria-hidden="true">❓</span> Ma question ici</span>
    <span class="accordion-chevron" aria-hidden="true">▼</span>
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

## Ajouter une section

1. Ajouter un `<section class="faq-section" id="ma-section">` dans `index.html`
2. Ajouter le lien correspondant dans la sidebar :
```html
<a href="#ma-section"><span class="nav-icon" aria-hidden="true">🔧</span> Ma section</a>
```

## Variables CSS (couleurs)

Toutes les couleurs sont dans `:root` au début de `css/style.css` :

```css
--blue-dark:  #0d2045   /* Bleu marine principal */
--teal:       #00e5c0   /* Vert turquoise (accent) */
--teal-dark:  #00b89e   /* Vert foncé (hover) */
```

## Évolution prévue (admin)

Pour une interface d'administration permettant de gérer les questions sans toucher au code, les pistes recommandées sont :

- **JSON statique** : extraire les Q&A dans un fichier `data/faq.json`, charger via `fetch()` au démarrage — zéro backend, compatible GitHub Pages
- **CMS headless** (Netlify CMS, Decap CMS) : interface visuelle, édition directe dans le repo Git
- **Backend léger** (Node/Express ou PHP) : CRUD sur un fichier JSON ou une base SQLite, avec interface admin protégée par mot de passe
