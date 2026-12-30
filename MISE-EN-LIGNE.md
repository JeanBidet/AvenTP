# Mise en ligne — ce qu'il reste à faire

Cocher au fur et à mesure (`[ ]` → `[x]`).

## 1. Contenu à demander à Vincent

Tant qu'il reste des crochets, le site n'est pas prêt : un visiteur qui lit
« [X] ans de métier » ne prend pas l'entreprise au sérieux.
Pour les retrouver tous : `grep -rn "\[[A-ZÉ]" src`.

- [ ] **À propos** (`src/pages/a-propos.astro`) : prénom et nom affichés, parcours,
      diplôme (CAP, BP…), CACES, années de métier, nombre de chantiers livrés,
      rayon d'intervention en km.
- [ ] **Services** (`src/pages/services.astro`) : délai pour la visite et le devis,
      rayon en km, durée de validité du devis, pourcentage d'acompte, délai de
      démarrage, durée moyenne d'un chantier.
- [ ] **Réalisations** (`src/content/realisations/*.md`, 14 fiches) : ville, année et
      une ou deux phrases par chantier (terrain, matériaux, durée).
- [ ] **Ville** : remplacer `[Ville]` par Pont-Aven (accueil, services, à propos).
- [ ] **Mentions légales** : assureur décennale, n° de contrat, zone couverte
      (sur l'attestation d'assurance) ; médiateur de la consommation (obligatoire
      avec des clients particuliers).
- [ ] **Mentions légales** : vérifier sur le Kbis le capital (2 000 €, lu sur
      societe.com) et le greffe (RCS Quimper, déduit du siège).
- [ ] **Confidentialité** : durée de conservation des demandes de devis (3 ans est
      l'usage courant).
- [ ] **Réseaux sociaux** (`src/data/site.ts`) : liens Facebook, Instagram, LinkedIn,
      ou supprimer ceux qui n'existent pas.

## 2. Préparation technique — fait

- [x] `public/envoi.php` : destinataire et expéditeur `contact@aventp.fr`.
- [x] `public/.ovhconfig` : PHP 8.4 (le formulaire exige PHP ≥ 8.1).
- [x] `public/.htaccess` : page 404, redirection vers `https://www.aventp.fr`, cache.
- [x] `public/.user.ini` : limites d'envoi des photos.

## 3. Chez OVH

- [x] Domaine `aventp.fr` et hébergement gratuit 100 Mo (PHP 8.4).
- [x] Redirection `contact@aventp.fr` → Gmail (l'offre du domaine n'a pas de boîte).
- [ ] Pouvoir répondre en tant que `contact@aventp.fr` depuis Gmail (Brevo + SPF) :
      étapes détaillées dans le `README.md`.
- [ ] Vérifier que l'offre gratuite autorise `mail()` (sinon le formulaire ne part
      pas) et que `dist/` tient dans les 100 Mo (`du -sh dist`).
- [ ] Certificat SSL (gratuit) activé sur l'hébergement : il faut le cadenas avant
      d'activer la redirection https, sinon le site devient inaccessible.

## 4. Envoi des fichiers

- [ ] `npm run build` → dossier `dist/`.
- [ ] FileZilla, avec les identifiants FTP de l'espace client OVH.
- [ ] Afficher les fichiers cachés : *Serveur → Forcer l'affichage des fichiers
      cachés* (sinon `.htaccess`, `.ovhconfig` et `.user.ini` ne partent pas).
- [ ] Copier **le contenu** de `dist/` dans `www/`, pas le dossier `dist/` lui-même.

## 5. Tests une fois en ligne

- [ ] Vraie demande de devis avec une photo → elle arrive dans `contact@aventp.fr`
      (regarder aussi les indésirables).
- [ ] Sur téléphone, le bouton d'appel compose le 06 32 09 34 49.
- [ ] `https://www.aventp.fr/nimporte` affiche la page 404 du site.
- [ ] `http://aventp.fr` arrive sur `https://www.aventp.fr`.
- [ ] Si le site affiche « Erreur 500 » : renommer `.htaccess` sur le serveur pour
      vérifier que c'est lui, puis corriger.

## 6. Après la mise en ligne

- [ ] **Fiche Google Business Profile** : la priorité pour un artisan, c'est ce qui
      fait apparaître l'entreprise sur Google Maps (« terrassement Pont-Aven ») et
      permet les avis clients.
- [ ] **Google Search Console** : déclarer le site et `sitemap-index.xml`.
- [ ] Passer le dépôt GitHub en privé.
