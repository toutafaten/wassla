# Site Wassla (Node.js)

Express + EJS. Trois langues avec leurs propres URLs (SEO) :

| Page | Français | Arabe | Anglais |
|---|---|---|---|
| Accueil | `/` | `/ar` | `/en` |
| Livreurs | `/livreurs` | `/ar/livreurs` | `/en/livreurs` |
| Restaurants | `/restaurants` | `/ar/restaurants` | `/en/restaurants` |
| Aide | `/aide` | `/ar/aide` | `/en/aide` |
| Contact | `/contact` | `/ar/contact` | `/en/contact` |

`/sitemap.xml` et `/robots.txt` sont générés automatiquement.

## Lancer en local
```
npm install
npm start        # http://localhost:3000
```

## Mise en ligne
```
SITE_URL=https://wassla-delivery.com PORT=3000 npm start
```
- Serveur (VPS) : `npm i -g pm2 && pm2 start server.js --name wassla`, puis Nginx en proxy vers le port 3000 avec HTTPS (Let's Encrypt).
- Hébergeur type Render / Railway / Fly : commande de démarrage `npm start`, variable `SITE_URL`.
- `SITE_URL` doit être votre vrai domaine : il sert aux balises canonical, hreflang et au sitemap.

## Où modifier quoi
- Titres et descriptions Google : `data/seo.js`
- Contenu des pages : `views/pages/*.ejs` (textes FR / AR / EN côte à côte)
- En-tête / pied de page : `views/partials/`
- Style : `public/css/style.css` — Images : `public/img/`
- Après modification du CSS ou du JS, changez `version` dans `package.json` pour vider le cache navigateur.

## Après la mise en ligne
1. Déclarer le site dans Google Search Console et envoyer `https://votre-domaine/sitemap.xml`.
2. Créer / revendiquer une fiche Google Business Profile pour Sidi Bel Abbès et pour Oran.

## SEO (v1.4)
- `data/seo.js` : titres/descriptions, FAQ (FR/AR/EN, identique à `aide.ejs`), noms du fil d'Ariane, services, texte alt de l'image de partage.
- `server.js` : JSON-LD (Organization, WebSite, WebPage, BreadcrumbList, Service, FAQPage, LocalBusiness, MobileApplication), sitemap avec `lastmod`.
- Image de partage : `public/img/og.jpg` (1200×630). Icônes : `public/img/icon-*.png`, `apple-touch-icon.png`, `public/manifest.webmanifest`.
- Si vous modifiez une question dans `aide.ejs`, reportez-la dans `faq` de `data/seo.js` (le schéma doit refléter le contenu visible).
