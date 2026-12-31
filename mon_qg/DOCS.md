# Mon QG

Assistant personnel et familial : proches et cadeaux, dressing, livres, cave à vin et jeux de société, relié à Claude. Les données restent dans cette application.

## Installer

1. Dans l'App store de Home Assistant, menu ⋮, **Dépôts**, ajoute `https://github.com/BaptisteHsm/mon-qg`.
2. Ouvre **Mon QG**, puis **Installer**. Compte plusieurs minutes : l'installation télécharge Claude Code et les outils de découpe.
3. Active **Afficher dans la barre latérale**.

## Mettre à jour

Home Assistant annonce chaque nouvelle version. Touche **Mettre à jour**, ou active la mise à jour automatique. Les données sont gardées.

## Relier Claude à ton abonnement

Sur un ordinateur, une seule fois :

1. Installe Claude Code. Windows (PowerShell) : `irm https://claude.ai/install.ps1 | iex`. Mac ou Linux : `curl -fsSL https://claude.ai/install.sh | bash`.
2. Lance `claude setup-token`, connecte-toi avec ton compte Claude, puis copie le jeton affiché.
3. Colle-le dans l'onglet **Configuration**, champ **Jeton Claude**, enregistre, puis redémarre l'application.

Ce jeton donne accès à l'utilisation de ton abonnement : ne le partage pas, même dans une conversation. Il est réservé à ton usage personnel.

## Une clé API pour les autres comptes

Crée une clé sur platform.claude.com, avec des crédits et la recharge automatique désactivée, puis colle-la dans **Clé API Claude**. Elle sert seulement aux comptes qui n'ont pas de jeton. Un compte relié à un abonnement n'utilise jamais la clé, même quand sa limite est atteinte : l'application te prévient. « Mes données » affiche la dépense estimée du mois ; le montant exact est sur la page Billing de la Console.

## Reprendre tes données

Dans la page « Mon QG » de Claude, en bas de l'accueil : **Mes données > Exporter**. Ici, dans **Réglages et données** : **Importer un fichier**. Un nouvel import remplace les fiches déjà importées et garde les autres.

## Plusieurs personnes

Chaque compte Home Assistant a ses proches, ses vêtements, ses photos et ses looks. Une personne ne voit pas ceux d'une autre dans l'application. Un administrateur de Home Assistant garde un accès technique aux fichiers et aux sauvegardes.

- **Compte principal** : à la première ouverture, réponds « Oui, c'est moi ». Ce compte reprend les données déjà enregistrées et utilise le jeton principal.
- **Une autre personne** : l'application marche sans Claude (fiches, listes, rangement). Pour les suggestions et les looks, ajoute son jeton dans **Configuration > Jetons des autres comptes**, avec son identifiant affiché dans « Mes données ». Ce jeton vient de son propre abonnement Claude. Sans jeton, elle utilise la clé API de la maison, si elle est remplie.

## Calendrier et partage

- **Ajouter un proche** : tape un prénom, les anniversaires correspondants du calendrier Home Assistant apparaissent, puis **Importer**. **Tout afficher** montre la liste entière. L’application lit le calendrier, elle ne le modifie pas.
- **Partager** : pour chaque proche et chaque compte, choisis « Pas partagé », « La fiche » (chacun garde ses cadeaux et ses budgets) ou « Fiche et cadeaux ». Une fiche partagée peut être modifiée par les deux. Seul son propriétaire peut la supprimer. La personne doit avoir ouvert l'application au moins une fois.

## En plein écran, sans le bandeau

Dans l'application Home Assistant, sur téléphone, le bandeau du haut est caché tout seul à partir de la version 2026.2. Le bouton à gauche de « Bonjour » ouvre le menu. L'accès direct ci-dessous sert à se passer de l'application Home Assistant.

1. Chez toi, ouvre `http://adresse-de-Home-Assistant:8099` et connecte-toi avec ton compte Home Assistant.
2. iPhone : Safari, **Partager > Sur l'écran d'accueil**. Mac : Safari, **Fichier > Ajouter au Dock**. L'application ouverte depuis l'icône peut redemander une connexion, une seule fois.

L'adresse marche sur le réseau de la maison ou par VPN. N'ouvre pas ce port sur Internet : la connexion n'y est pas chiffrée. Pour couper cet accès, vide le port 8099 dans **Configuration > Réseau**. La connexion se fait dans Home Assistant, l'application ne voit jamais ton mot de passe.

## Couples, groupes et dîners

- **Proches > Ajouter > Un couple ou un groupe** : coche les personnes. Le couple a sa fiche, ses cadeaux et sa date. Chacun garde la sienne.
- **Noter un dîner** : date, lieu, menu, vins, cadeaux et remarques. Une date à venir l'affiche sur l'accueil.
- Un dîner apparaît sur la fiche de toutes les personnes présentes. Il est partagé avec la fiche où il est noté.
- **Idées de menu** : Claude tient compte des allergies, des goûts et des derniers menus. Vérifie toujours les étiquettes en cas d'allergie.

## Rappels et widgets

Sur l'accueil, **Réglages et données**, puis **Rappels et widgets**. Rien n'est envoyé tant que tu ne l'as pas activé.

- **Rappels** : choisis ton téléphone et une heure. Les noms sont ceux des appareils qui ont l'application Home Assistant.
- **Widgets** : le QG publie `sensor.mon_qg_anniversaire`, `sensor.mon_qg_diner`, `sensor.mon_qg_cadeaux` et `sensor.mon_qg_rappel`. Pour les autres comptes, le nom de la personne est ajouté à la fin. Ces valeurs sont visibles par tous les comptes de Home Assistant.

## Compléter le dressing

Dans Vêtements, **Idées** demande à Claude des articles de marque précis qui vont avec tes vêtements. Il les cherche d'abord sur le site de la marque, montre la photo, le prix et les tenues possibles, et range dans **Souhaits** ce que tu gardes. Rien n'est acheté à ta place.

## Livres, cave et jeux

Ces trois pages sont **communes à tous les comptes Home Assistant** qui ouvrent l'application : chacun voit, ajoute et modifie. Les proches, les cadeaux et le dressing restent propres à chaque compte.

- **Photos** : place les quatre coins si l'application ne les a pas bien trouvés, puis **Utiliser ce cadre**. Le reste de la photo n'est ni gardé, ni envoyé. Exception : la photo d'une étagère entière est lue par Claude, sans être gardée.
- **Livres** : la couverture donne le titre, le code-barres donne l'édition exacte. Les fiches viennent du catalogue de la BnF, complété par Open Library. La recherche prend parfois une vingtaine de secondes. La couverture et la quatrième sont cherchées sur internet dès l'ajout : service Couvertures de la BnF (Licence ouverte), puis Open Library, puis des librairies en ligne pour un livre à la fois. Seuls l'ISBN, le titre et l'auteur sont envoyés. « Photo d'une rangée » lit les titres et découpe les vraies tranches : de face, bien éclairé, 10 à 15 livres à la fois. Les livres s'affichent par la tranche, ou par la couverture, rangés par titre, auteur ou genre. L'index des lettres, sur le côté, va droit au bon endroit. Les livres gardent leurs proportions : hauteur du catalogue BnF, mesurée sur la photo d'une rangée, ou réglée à la main. « Doublons » apparaît quand deux fiches se ressemblent : fusionne-les, ou garde les deux. Pour les jeux, « Ajouter » puis « Photos des tranches » fait pareil avec le côté des boîtes, et accepte plusieurs photos. Avec une photo de la tranche, c'est elle qui apparaît sur l'étagère.
- **Cave** : après la photo de l'étiquette, Claude cherche le vin sur le web, en une à deux minutes. Les sources sont en bas de la fiche. Les dates de garde sont des conseils. Un point orange signale une bouteille à boire cette année ou la suivante.
- **Jeux** : cherche un jeu par son nom. Claude trouve la photo de sa boîte chez un éditeur ou une boutique, l'application la découpe et la garde chez toi. Compte une à trois minutes par jeu, page ouverte. Sur l'étagère, on voit la tranche : la vraie si une image la montre, sinon le titre découpé sur le couvercle. **Photo du côté**, dans la fiche, permet de recadrer la photo principale pour choisir ce qui s'affiche. **Habiller les tranches** le fait pour les boîtes déjà enregistrées. Si l'image ne va pas : **Autre image**, ou photographie la boîte. **Scores** ouvre le compteur, aussi pour un jeu qui n'est pas sur l'étagère.
- **Ranger l'armoire à jeux** : elle est verrouillée. Touche **Ranger**, glisse les boîtes, touche-en une pour la mettre debout ou la coucher, touche une plaque pour nommer l'étagère, puis **Terminé**.

## Dressing

- **Lien d'un article** : jusqu'à dix photos sont gardées. Touche une photo dans la fiche, puis **Mettre en principale**. Pour un vêtement déjà ajouté par lien : **Chercher les autres photos de l'article**.
- **Photo portée par un mannequin** : l'application garde seulement le vêtement. Le calcul se fait sur ton appareil Home Assistant et demande environ 1 Go de mémoire libre pendant quelques secondes. S'il en manque, il est remis à plus tard. Si un bord est mal coupé : **Photo et article > Retoucher le détourage**.
- **Température** : elle vient de Home Assistant. Bouge le curseur pour prévoir un autre moment, **Reprendre la météo** pour revenir.
- **Collections** : dans Vêtements, **Gérer**. Classe tes vêtements d'été et d'hiver, avec leur lieu de rangement. Au changement de saison, coche ce que tu sors et ce que tu ranges. Un vêtement hors saison n'est plus proposé dans les looks.
- **Coupe et taille** : dans la fiche d'un vêtement. Claude remplit la coupe quand elle se voit et en tient compte dans les looks.
- **Magazine** : une couverture, puis une rubrique par type de vêtement. Glisse pour tourner la page, ou touche un onglet de couleur. Touche un vêtement pour ouvrir sa fiche, ou la couverture pour composer ta une. **Liste** affiche l'ancienne grille, avec la recherche et les filtres.
- **Looks en collage** : pose le doigt sur une pièce et déplace-la. Pince pour agrandir tout le look, double toucher pour revenir. Pour agrandir ou tourner une seule pièce, touche-la d'abord, puis pince. La place est gardée pour chaque look. Glisse sur le fond pour faire défiler la page.
- **Vente** : dans la fiche, état **À vendre**, puis **Préparer l'annonce**. Claude écrit le texte et conseille un prix à partir d'annonces trouvées sur le web. Tu recopies et tu publies toi-même : l'application ne se connecte jamais à Vinted ni à Leboncoin. Indique ensuite que c'est en ligne, un rappel arrive au bout de 30 jours. Les ventes restent dans **Liste**, onglet **Vendus**.
- **Papier** et **Ma tête** : sous le look affiché. Papier automatique, une couleur ou ta photo.

## Maquette 3D de la maison

**Réglages et données > Maquette 3D de la maison > Importer la maquette** (compte principal). Elle prend tout l'accueil, et ce qui s'y trouvait rejoint la page concernée. Pour la remplacer ou la retirer : bouton des réglages, en haut à gauche de la maison. Les autres comptes n'y ont pas accès tant que tu ne les as pas cochés. L'application n'accepte que les appareils présents dans la maquette et une liste d'actions fixée ; les prises du NAS, de la Livebox et de Home Assistant ne peuvent pas être coupées.

## Bon à savoir

- **Couleur** : en bas de l'accueil, **Réglages et données**. Chaque compte a la sienne.
- **Modèle** : Haiku consomme le moins, Opus le plus. Les limites sont partagées avec tes conversations Claude.
- **Boutique qui bloque** : si elle refuse la lecture automatique, ajoute les photos à la main.
- **Sauvegarde** : les données font partie des sauvegardes de Home Assistant.
- **Accès** : tous les comptes Home Assistant peuvent ouvrir l'application, chacun avec ses données.
- **Problème** : regarde l'onglet **Journal** de l'application.
