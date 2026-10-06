# Site WELOOBEAI

Site vitrine WordPress de WELOOBEAI, agence technologique camerounaise (services IA, agents IA sur mesure, développement logiciel, transformation digitale pour les PME).

- Thème bloc sur mesure **« weloobeai »**, thème sombre « tech », vidéo de fond en boucle.
- Pages : Accueil, Investisseurs, Contact, Mentions légales.
- Pages construites en **blocs WordPress natifs** : les textes se modifient directement dans l'éditeur.

## Contenu du dépôt

| Dossier | Rôle |
|---|---|
| `wp-content/themes/weloobeai/` | Le thème : design, modèles, sections (compositions), scripts, polices |
| `wp-content/mu-plugins/weloobeai-adresse-dynamique.php` | Adapte les adresses du site quand il est partagé par un tunnel |
| `wp-content/uploads/2026/10/` | Vidéos et image du hero (`hero.mp4`, `hero.webm`, `hero-mobile.mp4`, `hero-poster.jpg`) |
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

5. Reconstruire le site (thème, médias, pages, page d'accueil, réglages) avec [WP-CLI](https://wp-cli.org/fr/) :

   ```powershell
   php -d extension=gd wp-cli.phar eval-file contenu/restaurer-contenu.php
   ```

6. Facultatif : `php wp-cli.phar plugin install elementor --activate` (pour créer de nouvelles pages libres avec Elementor).
7. Renseigner **Réglages > Coordonnées WELOOBEAI** (e-mail, WhatsApp, LinkedIn, réseaux sociaux). Les coordonnées vides sont masquées sur le site.

Le site est alors identique à l'original. Les adresses enregistrées `http://localhost/wordpress/...` fonctionnent telles quelles si le site est installé au même endroit.

## Modifier le site

Les pages sont en **blocs WordPress natifs** : on clique sur un texte pour le modifier. L'éditeur affiche la page exactement comme le site.

- **Accueil** : Pages > Accueil > Modifier. Toutes les sections de l'accueil sont dans cette page, la vidéo du hero est le premier bloc (Couverture).
- **Investisseurs, Contact, Mentions légales** : Pages > (la page) > Modifier.
- **Pied de page** : Apparence > Éditeur > Compositions > Parties de modèle > Pied de page.
- **Se repérer** : vue en liste (icône ☰ en haut à gauche). Les blocs sont nommés : « Section : Des tarifs pensés pour les PME », « Carte : Starter », « Visuel : Onglets des tarifs »… Les conteneurs « Mise en page » et « Grille » sont verrouillés pour ne pas casser la mise en page par erreur.
- **Textes, titres, listes** : cliquer et taper. Entrée à la fin d'un élément de liste ajoute un élément identique aux autres.
- **Ajouter un bloc** : Entrée à la fin d'un paragraphe, puis « / » et le nom du bloc (Titre, Paragraphe, Liste, Boutons…). Un bloc ajouté prend automatiquement le style du site.
- **Boutons** : panneau de droite, onglet **Styles** : **Or** (par défaut), **Contour**, **Vert**. Options dans Avancé > Classes CSS supplémentaires : `wlb-btn-arrow` (flèche), `wlb-btn-block` (pleine largeur).
- **Listes** : onglet Styles : **Coches**, **Tirets**, **Étiquettes**.
- **Dupliquer une carte** (service, offre, agent) : sélectionner « Carte : … » dans la vue en liste, puis ⋮ > Dupliquer.
- **Tarifs** : dans l'éditeur, les trois onglets sont affichés l'un sous l'autre ; sur le site, un seul à la fois.
- **Chiffres animés** (443 524…) : modifier simplement le nombre.
- **Visuels WELOOBEAI** (téléphone WhatsApp, aperçus des agents, graphiques, onglets, formulaire, bandeau des technologies, en-tête et menu) : affichés comme sur le site, sans code ; ils ne se modifient pas dans l'éditeur (déplacer ou supprimer reste possible). Avancé : ⋮ > Transformer en > HTML personnalisé.
- **Titre et sous-titre du hero d'une page** : titre de la page et **extrait** (panneau de droite > Extrait).
- **Page sans vidéo** : panneau de droite > Modèle > « Page sans hero vidéo ».
- **Ne pas utiliser « Modifier avec Elementor »** sur ces pages : Elementor remplacerait tout leur contenu (le bouton y est masqué). Elementor sert aux **nouvelles** pages, avec le modèle « Pleine largeur (Elementor) ».

Chaque enregistrement crée une révision (Page > Révisions) pour revenir en arrière.

### Changer la vidéo du hero

Remplacer la vidéo une fois dans le bloc Couverture de la page Accueil, et une fois dans la partie de modèle **« Hero de page (vidéo) »** (Apparence > Éditeur > Parties de modèle), avec le même fichier.

- MP4 H.264, 1920 x 1080, 24 images/s, sans son, 5 à 10 s en boucle, 3 Mo maximum ; image de repli JPG 1920 x 1080 de moins de 150 Ko.
- Variantes facultatives téléversées dans le même envoi : `nom.webm` et `nom-mobile.mp4` (1280 x 720) ; le thème les détecte d'après leur nom.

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
- Photo du fondateur (initiales « HD » dans la section Équipe), idéalement 800 x 1000 px.
- Coordonnées (Réglages > Coordonnées WELOOBEAI) et mentions légales (champs « à compléter »).
