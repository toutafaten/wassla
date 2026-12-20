const express = require('express');
const fs = require('fs');
const compression = require('compression');
const path = require('path');
const { langs, pages, seo, faq, crumbs, ogAlt, services } = require('./data/seo');
const reviews = require('./data/reviews');
const pkg = require('./package.json');

const SITE = (process.env.SITE_URL || 'https://wassla-delivery.com').replace(/\/$/, '');
const PORT = process.env.PORT || 3000;
const IG = 'https://www.instagram.com/wassla.delivery/';
const FB = 'https://www.facebook.com/profile.php?id=61566406186378';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(compression());
app.use((req, res, next) => {            // en-têtes de sécurité de base
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' });
  next();
});
// CSS/JS : revalidés à chaque visite (plus de style périmé en cache) ; images : 7 jours
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d', setHeaders: (res, f) => { if (/\.(css|js)$/.test(f)) res.setHeader('Cache-Control', 'no-cache'); } }));
const ASSET_V = ['css/style.css', 'js/main.js'].map(f => { try { return fs.statSync(path.join(__dirname, 'public', f)).mtimeMs | 0; } catch (e) { return 0; } }).reduce((a, b) => Math.max(a, b), 0).toString(36);

const url = (l, p) => (langs[l].prefix + (p ? '/' + p : '')) || '/';
const org = [
  { '@type': 'Organization', '@id': SITE + '/#org', name: 'Wassla', alternateName: 'وصلة', url: SITE, logo: { '@type': 'ImageObject', url: SITE + '/img/icon-512.png', width: 512, height: 512 }, image: SITE + '/img/og.jpg', email: 'contact@wassla-delivery.com', telephone: '+213560300665', contactPoint: { '@type': 'ContactPoint', telephone: '+213560300665', contactType: 'customer service', areaServed: 'DZ', availableLanguage: ['fr', 'ar', 'en'] }, areaServed: { '@type': 'Country', name: 'Algérie' }, sameAs: [IG, FB] },
  { '@type': 'MobileApplication', name: 'Wassla', operatingSystem: 'Android, iOS', applicationCategory: 'LifestyleApplication', downloadUrl: ['https://play.google.com/store/apps/details?id=com.wassla.app', 'https://apps.apple.com/fr/app/wassla/id6624296769'], publisher: { '@id': SITE + '/#org' } },
  { '@type': 'MobileApplication', name: 'Wassla Driver', operatingSystem: 'Android, iOS', applicationCategory: 'BusinessApplication', downloadUrl: ['https://play.google.com/store/apps/details?id=com.wasslacourier.app', 'https://apps.apple.com/jo/app/wassla-driver/id6661018503'], publisher: { '@id': SITE + '/#org' } },
  { '@type': 'MobileApplication', name: 'Wassla Restaurant', operatingSystem: 'Android, iOS', applicationCategory: 'BusinessApplication', downloadUrl: ['https://play.google.com/store/apps/details?id=com.wasslarestaurant.app', 'https://apps.apple.com/us/app/wassla-restaurant/id6739756540'], publisher: { '@id': SITE + '/#org' } },
  { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE, name: 'Wassla', alternateName: 'وصلة', publisher: { '@id': SITE + '/#org' }, inLanguage: ['fr', 'ar', 'en'] },
  { '@type': 'LocalBusiness', name: 'Wassla Sidi Bel Abbès – Lamcta 2', parentOrganization: { '@id': SITE + '/#org' }, telephone: '+213560300665', hasMap: 'https://www.google.com/maps/search/?api=1&query=35.2152418,-0.6349343', url: SITE, address: { '@type': 'PostalAddress', streetAddress: 'Lamcta 2 (6989+33R)', postalCode: '22000', addressLocality: 'Sidi Bel Abbès', addressCountry: 'DZ' }, geo: { '@type': 'GeoCoordinates', latitude: 35.2152418, longitude: -0.6349343 } },
  { '@type': 'LocalBusiness', name: 'Wassla Oran', parentOrganization: { '@id': SITE + '/#org' }, telephone: '+213560300665', hasMap: 'https://maps.app.goo.gl/7Zszk3N1hUUkZNUH8', url: SITE, address: { '@type': 'PostalAddress', streetAddress: 'Akid Lotfi, à côté de l’école primaire Hammou Abdelkader', addressLocality: 'Oran', addressCountry: 'DZ' } }
];

function locals(l, p, extra = {}) {
  const L = langs[l];
  const sp = seo[p] || seo[''];
  const canon = SITE + url(l, p);
  const graph = org.slice();
  // Page web + image principale
  graph.push({ '@type': 'WebPage', '@id': canon + '#webpage', url: canon, name: sp[l][0], description: sp[l][1], inLanguage: l, isPartOf: { '@id': SITE + '/#website' }, about: { '@id': SITE + '/#org' }, primaryImageOfPage: { '@type': 'ImageObject', url: SITE + '/img/og.jpg', width: 1200, height: 630, caption: ogAlt[l] }, breadcrumb: p ? { '@id': canon + '#breadcrumb' } : undefined });
  // Fil d'Ariane (pages internes)
  if (p) graph.push({ '@type': 'BreadcrumbList', '@id': canon + '#breadcrumb', itemListElement: [
    { '@type': 'ListItem', position: 1, name: crumbs.home[l], item: SITE + url(l, '') },
    { '@type': 'ListItem', position: 2, name: crumbs[p][l], item: canon }
  ] });
  // Services (accueil)
  if (!p) services.forEach(sv => graph.push({ '@type': 'Service', name: sv[l], serviceType: sv.type, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'Country', name: 'DZ' }, inLanguage: l }));
  // FAQ (page aide) : mêmes questions que celles affichées, dans la langue de la page
  if (p === 'aide' && faq[l]) graph.push({ '@type': 'FAQPage', '@id': canon + '#faq', inLanguage: l, mainEntity: faq[l].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return Object.assign({
    lang: l, dir: L.dir, loc: L.loc, SITE, ver: pkg.version + '-' + ASSET_V, noindex: false,
    page: p, seo: sp[l], reviews,
    ogAlt: ogAlt[l],
    otherLocs: Object.keys(langs).filter(k => k !== l).map(k => langs[k].loc),
    canon,
    alternates: Object.keys(langs).map(k => ({ l: k, href: SITE + url(k, p) })),
    u: s => (s === '/' ? (L.prefix || '/') : L.prefix + s),
    sw: k => url(k, p),
    t: (fr, ar, en) => (l === 'ar' ? ar : l === 'en' ? en : fr),
    ld: { '@context': 'https://schema.org', '@graph': graph }
  }, extra);
}

Object.keys(langs).forEach(l => pages.forEach(p => {
  app.get(url(l, p), (req, res) => res.render('pages/' + (p || 'home'), locals(l, p)));
}));

app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`));
const LASTMOD = (() => { try { return fs.statSync(path.join(__dirname, 'data/seo.js')).mtime.toISOString().slice(0, 10); } catch (e) { return new Date().toISOString().slice(0, 10); } })();
app.get('/sitemap.xml', (req, res) => {
  const items = [];
  pages.forEach(p => Object.keys(langs).forEach(l => {
    const alts = Object.keys(langs).map(k => `<xhtml:link rel="alternate" hreflang="${k}" href="${SITE}${url(k, p)}"/>`).join('');
    items.push(`<url><loc>${SITE}${url(l, p)}</loc><lastmod>${LASTMOD}</lastmod>${alts}<changefreq>${p ? 'monthly' : 'weekly'}</changefreq><priority>${p ? '0.7' : (l === 'fr' ? '1.0' : '0.9')}</priority></url>`);
  }));
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${items.join('')}</urlset>`);
});

app.use((req, res) => {
  const l = /^\/(ar|en)(\/|$)/.test(req.path) ? RegExp.$1 : 'fr';
  res.status(404).render('pages/404', locals(l, '', { noindex: true, seo: ['404 – Wassla', 'Page introuvable'] }));
});

app.listen(PORT, () => console.log(`Wassla sur http://localhost:${PORT}`));
