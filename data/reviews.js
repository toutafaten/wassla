// Avis clients (Google Maps). Pour ajouter un avis : ajoutez une ligne { n: 'Nom', t: 'Texte (facultatif)' }.
// Champs : n = nom, t = texte (facultatif), s = source ('google' par défaut ou 'appstore'), r = note de 1 à 5 (5 par défaut).
// Les avis sont affichés dans leur langue d'origine, sans traduction.
module.exports = [
  { n: 'Imad Brahim', t: 'Mieux que tous les autres services de livraison 👌' },
  { n: 'Amine Bl', t: 'Le meilleur service de livraison mashallah 👍' },
  { n: 'Nassim Mohammed', t: 'Les meilleurs !' },
  { n: 'Aymen Bouabdelli' },
  { n: 'Usmiste Rayen' },
  { n: 'HAd Yasser' },
  { n: 'Merhoum Chouchi' },
  { n: 'Hicham Loco' },
  // PROVISOIRE : avis App Store à compléter avec le vrai texte et la vraie note (5 par défaut ici)
  { n: 'Khiat Faten', s: 'appstore' },
  { n: 'Khiat Ines', s: 'appstore' }
];
