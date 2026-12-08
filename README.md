# Site WELOOBEAI

Site vitrine WordPress de WELOOBEAI, agence technologique camerounaise (services IA, agents IA sur mesure, développement logiciel, transformation digitale pour les PME).

- Thème bloc sur mesure **« weloobeai »**, thème sombre « tech », heros sur fond fixe (aucune vidéo).
- Site **bilingue** : français à la racine (`/`, `/investisseurs/`, `/contact/`, `/mentions-legales/`), anglais sous `/en/` (`/en/`, `/en/investors/`, `/en/contact/`, `/en/legal-notice/`). Sélecteur FR / EN dans l'en-tête, qui mène à la même page dans l'autre langue.
- Pages construites en **blocs WordPress natifs** : les textes se modifient directement dans l'éditeur.

## Contenu du dépôt

| Dossier | Rôle |
|---|---|
| `wp-content/themes/weloobeai/` | Le thème : design, modèles, sections (compositions), scripts, polices |
| `wp-content/mu-plugins/weloobeai-adresse-dynamique.php` | Adapte les adresses du site quand il est partagé par un tunnel |
| `wp-content/mu-plugins/weloobeai-securite.php` | Durcissement : XML-RPC coupé, comptes non énumérables, en-têtes de sécurité, éditeur de fichiers désactivé |
| `contenu/` | Export du contenu des pages et des réglages publics, avec les scripts d'export et de restauration |
| `outils/` | Scripts de partage par tunnel Cloudflare, extraits de configuration Apache et `wp-config.php` |
| `Site-Weloobe/` | Projet de référence Next.js d'où vient le design (sources seulement) |

**Volontairement absents** : WordPress lui-même, les extensions (Elementor), `wp-config.php` (mots de passe et clés), la base de données, les comptes utilisateurs, les coordonnées de contact, le pitch deck et tout réglage local.

## Installer le site sur un autre poste (Windows + XAMPP)

1. Installer [XAMPP](https://www.apachefriends.org/fr/) et démarrer **Apache** et **MySQL** depuis le panneau XAMPP.
2. Créer une base vide `weloobeai` (phpMyAdmin : `http://localhost/phpmyadmin`).
3. Installer WordPress en français dans `C:\xampp\htdocs\wordpress` (archive sur [fr.wordpress.org](https://fr.wordpress.org/download/)), puis suivre l'installation dans le navigateur (`http://localhost/wordpress`).
4. Récupérer le dépôt **dans ce même dossier** (les fichiers WordPress existants sont conservés) :

   ```powershell
   cd C:\xampp\htdocs\wordpress
   git init
   git remote add origin <adresse du dépôt>
   git fetch origin
   git checkout -f -t origin/main
   ```

5. Reconstruire le site (thème, pages françaises et anglaises, page d'accueil, réglages) avec [WP-CLI](https://wp-cli.org/fr/) :

   ```powershell
   php -d extension=gd wp-cli.phar eval-file contenu/restaurer-contenu.php
   ```

6. Facultatif : `php wp-cli.phar plugin install elementor --activate` (pour créer de nouvelles pages libres avec Elementor).
7. Renseigner **Réglages > Coordonnées WELOOBEAI** (e-mail, WhatsApp, LinkedIn, réseaux sociaux). Les coordonnées vides sont masquées sur le site.

Le site est alors identique à l'original. Les adresses enregistrées `http://localhost/wordpress/...` fonctionnent telles quelles si le site est installé au même endroit.

## Modifier le site

Les pages sont en **blocs WordPress natifs** : on clique sur un texte pour le modifier. L'éditeur affiche la page exactement comme le site.

- **Accueil** : Pages > Accueil > Modifier. Toutes les sections de l'accueil sont dans cette page, le hero est le premier bloc (groupe « Hero »).
- **Investisseurs, Contact, Mentions légales** : Pages > (la page) > Modifier.
- **En-tête et menu** : Apparence > Éditeur > Compositions > Parties de modèle > En-tête. Les liens du menu (« Menu principal »), le bouton « Parlons de votre projet » et le « Texte du menu mobile » se modifient comme du texte ; Entrée à la fin d'un lien ajoute une entrée de menu. Le menu mobile reprend automatiquement ces liens, ce bouton et ce texte.
- **Pied de page** : Apparence > Éditeur > Compositions > Parties de modèle > Pied de page.
- **Version anglaise** : pages « Home » (adresse `en`) et ses sous-pages « Investors », « Contact », « Legal notice ». En-tête et pied de page anglais : parties de modèle « En-tête (anglais) » et « Pied de page (anglais) ». Une modification faite en français est à reporter dans la page anglaise correspondante. Une nouvelle page anglaise se crée comme sous-page de « Home », avec le modèle « Page à sections » ; pour qu'elle soit reliée à sa version française par le sélecteur de langue, ajouter la paire dans `weloobeai_translations()` (`functions.php`).
- **Se repérer** : vue en liste (icône ☰ en haut à gauche). Les blocs sont nommés : « Section : Des tarifs pensés pour les PME », « Carte : Starter », « Visuel : Onglets des tarifs »… Les conteneurs « Mise en page » et « Grille » sont verrouillés pour ne pas casser la mise en page par erreur.
- **Textes, titres, listes** : cliquer et taper. Entrée à la fin d'un élément de liste ajoute un élément identique aux autres.
- **Ajouter un bloc** : Entrée à la fin d'un paragraphe, puis « / » et le nom du bloc (Titre, Paragraphe, Liste, Boutons…). Un bloc ajouté prend automatiquement le style du site.
- **Boutons** : panneau de droite, onglet **Styles** : **Or** (par défaut), **Contour**, **Vert**. Options dans Avancé > Classes CSS supplémentaires : `wlb-btn-arrow` (flèche), `wlb-btn-block` (pleine largeur).
- **Listes** : onglet Styles : **Coches**, **Tirets**, **Étiquettes**.
- **Dupliquer une carte** (service, offre, agent) : sélectionner « Carte : … » dans la vue en liste, puis ⋮ > Dupliquer.
- **Tarifs** : dans l'éditeur, les trois onglets sont affichés l'un sous l'autre ; sur le site, un seul à la fois.
- **Chiffres animés** (443 524…) : modifier simplement le nombre.
- **Visuels WELOOBEAI** (téléphone WhatsApp, aperçus des agents, graphiques, onglets, formulaire, bandeau des technologies, logo, sélecteur de langue) : affichés comme sur le site. Pour changer leurs textes, liens ou illustrations : sélectionner le visuel, bouton **Modifier** de la barre d'outils (code HTML), puis **Aperçu**. Réservé aux administrateurs. Leur nom dans la vue en liste se change dans le panneau de droite.
- **Titre et sous-titre du hero d'une page** : titre de la page et **extrait** (panneau de droite > Extrait).
- **Page sans hero** : panneau de droite > Modèle > « Page sans hero ».
- **Ne pas utiliser « Modifier avec Elementor »** sur ces pages : Elementor remplacerait tout leur contenu (le bouton y est masqué). Elementor sert aux **nouvelles** pages, avec le modèle « Pleine largeur (Elementor) ».

Chaque enregistrement crée une révision (Page > Révisions) pour revenir en arrière.

## Travailler avec Git

Le dépôt suit le thème et les fichiers du projet. Le **contenu des pages** est dans la base de données : après des modifications dans l'éditeur, mettre à jour l'export avant de valider.

```powershell
cd C:\xampp\htdocs\wordpress
php wp-cli.phar eval-file contenu/exporter-contenu.php
git add -A
git commit -m "Décrire la modification"
git push
```

Pour récupérer les changements de quelqu'un d'autre : `git pull`, puis `php -d extension=gd wp-cli.phar eval-file contenu/restaurer-contenu.php` si le dossier `contenu/` a changé (attention : les pages locales sont remplacées par celles du dépôt).

## Partager un aperçu (tunnel Cloudflare)

- `outils/partager-site.bat` ouvre un tunnel temporaire et affiche l'adresse publique (`https://….trycloudflare.com/wordpress/`), protégée par identifiant et mot de passe ; `outils/arreter-partage.bat` le ferme.
- Préalables (non versionnés, propres à chaque poste) : [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/), l'extrait `outils/wp-config-extrait.php` dans `wp-config.php`, la configuration `outils/apache/` (blocage de phpMyAdmin hors localhost, mot de passe HTTP via `htpasswd`).

## Données d'exemple

Les noms, prospects, numéro de ticket et montants affichés dans les aperçus des agents sont des exemples d'interface, pas des résultats clients.

## À remplacer avant la mise en ligne

- Logo définitif (actuellement en SVG dans l'en-tête et le pied de page) et icône du site (Réglages > Général).
- Photo du fondateur (initiales « HD » dans la section « Le fondateur » de la page Investisseurs, en français et en anglais), idéalement 800 x 1000 px.
- Coordonnées (Réglages > Coordonnées WELOOBEAI) et mentions légales (champs « à compléter »).

## Sécurité

- `wp-content/mu-plugins/weloobeai-securite.php` (toujours actif) : XML-RPC coupé, liste des comptes (`/wp-json/wp/v2/users`, `?author=1`) masquée aux visiteurs, en-têtes de sécurité, version de WordPress masquée, message de connexion neutre, éditeur de fichiers de l'administration désactivé.
- `contenu/.htaccess` et `outils/.htaccess` : ces dossiers ne sont jamais servis par le web.
- `outils/apache/wordpress-securite.htaccess` : à placer en tête du `.htaccess` de WordPress (fichiers sensibles bloqués, PHP du thème non exécutable directement). Dans `wp-content/uploads/`, un `.htaccess` interdit l'exécution de scripts (`Require all denied` sur les fichiers `.php`, `.phtml`…).
- À faire à la main : ne pas garder un administrateur nommé « admin » (créer un administrateur au nom moins prévisible, puis supprimer l’ancien en lui attribuant les contenus), mot de passe fort, mises à jour de WordPress et d'Elementor.
