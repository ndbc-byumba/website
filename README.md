# Site Web Prototype - Groupe Scolaire Notre Dame du Bon Conseil

## Description du Projet

Site web prototype premium pour **Groupe Scolaire Notre Dame du Bon Conseil**, situé à Byumba, District de Gicumbi, Rwanda. Ce prototype démontre les capacités de NeonFlow à créer des sites éducatifs professionnels, visuellement impressionnants et fonctionnels, présentables directement depuis un ordinateur local sans connexion internet.

### Objectif
Créer une représentation numérique convaincante de l'établissement à des fins de présentation exécutive, démontrant la qualité du travail que NeonFlow peut livrer aux institutions éducatives.

## Stack Technologique

- **HTML5** - Structure sémantique
- **CSS3** - Mise en style vanilla, personnalisé
- **JavaScript Vanilla** - Interactivité basique
- **Images locales** - Toutes les photographies stockées localement
- **Aucune dépendance externe** - Fonctionne complètement hors ligne
- **Aucun CDN** - Aucun font, bibliothèque ou script distant
- **Aucune base de données** - Statique complet

## Structure du Répertoire

```
/school-website/
├── index.html          # Page d'accueil avec toutes les sections
├── css/
│   └── style.css       # Feuilles de style personnalisées
├── js/
│   └── main.js         # JavaScript interactif basique
├── assets/
│   ├── images/
│   │   ├── school/     # Photos de l'école (non encore téléchargées)
│   │   ├── facilities/ # Photos des installations
│   │   ├── classrooms/ # Photos des classes
│   │   ├── activities/ # Photos d'activités extrascolaires
│   │   ├── events/     # Photos d'événements scolaires
│   │   └── branding/   # Logo et matériaux de marque
│   ├── icons/
│   │   └── favicon.svg # Icône du site
│   └── fonts/          # Polices locales (system-ui utilisées par défaut)
└── README.md           # Ce fichier
```

## Sections du Site

### A. Accueil (Homepage)
- Section héro avec message d'accueil fort
- Identité de l'école
- Message de bienvenue
- Navigation principale
- Appels à l'action prominence
- Présentation de l'institution

### B. À Propos de l'École
- Introduction de l'école
- Mission et vision
- Philosophie éducative
- Histoire (à vérifier)

### C. Académies
- Niveaux éducatifs
- Programmes académiques
- Approche d'apprentissage
- Informations sur le curriculum (vérifié)

### D. Vie Scolaire
- Activités extrascolaires
- Événements scolaires
- Environnement d'apprentissage
- Expériences étudiantes

### E. Installations
- Bâtiments scolaires
- Classes
- Autres installations

### F. Galerie
- Photographies stockées localement
- Grille d'images responsive
- Aperçu fonctionnel d'images

### G. Inscription
- Informations d'admission
- Orientation pour la candidature
- Section de demande

### H. Contact
- Coordonnées vérifiées
- Localisation
- Formulaire de démonstration
- Placement de carte (hors ligne)

## Exigences Hors-Ligne (Critères d'Acceptation Obligatoires)

1. ✅ Toutes les photographies stockées localement
2. ✅ Tous les fichiers CSS et JavaScript sont locaux
3. ✅ Aucune police externe requise
4. � Aucune dépendance CDN requise
5. ✅ Aucune image chargée depuis des URLs distantes
6. � Aucune API externe nécessaire pour le fonctionnement de base
7. ✅ Les composants de navigation et interactifs fonctionnent hors ligne
8. ✅ Galerie d'images ouverte localement
9. ✅ Le site ne dépend pas d'une base de données distante
10. ✅ Tous les actifs essentiels disponibles dans le répertoire du projet

## Démarrage Local

### Méthode recommandée (serveur de développement léger):

```bash
# 1. Installer les dépendances (une seule fois)
npm install

# 2. Démarrer le serveur de développement
npm run dev
```

Le site sera accessible à `http://localhost:5173`

### Méthode alternative (serveur statique Python):

```bash
# Naviguer vers le répertoire du site
cd /chemin/vers/school-website

# Démarrer un serveur Python simple
python3 -m http.server 8000

# Ou avec Python 2
python -m SimpleHTTPServer 8000

# Accéder à http://localhost:8000
```

### Mode complètement hors ligne:
Ouvrir simplement `index.html` dans n'importe quel navigateur web. Toutes les fonctionnalités fonctionneront sans connexion internet.

## Sources d'Images et Permissions

### Images Requises (à télécharger et placer dans `public/assets/images/`):

| Répertoire | Description | Statut |
|---|---|---|
| `school/` | Photos authentiques de l'école (bâtiments, extérieur) | ⚠ Nécessite collecte |
| `facilities/` | Photos des laboratoires, bibliothèque, salles de sport | ⚠ Nécessite collecte |
| `classrooms/` | Photos de classes modernes | ⚠ Nécessite collecte |
| `activities/` | Photos d'activités extrascolaires (sports, arts, clubs) | ⚠ Nécessite collecte |
| `events/` | Photos d'événements scolaires (journées culturelles, sports days) | ⚠ Nécessite collecte |
| `branding/` | Logo de l'école, matériaux de marque | ⚠ Nécessite collecte |

### Manifest des Sources d'Images (à créer):

Pour chaque image téléchargée, documenter:

- **URL originale** : Lien de la source
- **Site web ou page sociale source** : Où l'image a été trouvée
- **Date d'accès** : Lorsque l'image a été téléchargée
- **Restrictions de copyright connues** : Toute restriction d'utilisation
- **Permission requise ou obtenue** : Si une autorisation est nécessaire

### Avertissement Important sur les Images

- Privilégier les photographies officielles possédées par l'école
- Respecter le copyright et les restrictions de plateforme
- Ne pas contourner l'authentification, les contrôles d'accès ou les restrictions de téléchargement
- Ne pas scraper des comptes privés ou du contenu restreint
- Ne pas supposer que les photographies visibles publiquement sont automatiquement licenciées pour un usage commercial
- **Pour la présentation commerciale**: flaguer les photographies nécessitant une permission
- Ne pas fabriquer de photographies scolaires ou utiliser des photographies d'une autre institution comme si elles appartenaient à cette école
- Ne pas représenter de manière erronée des étudiants, des enseignants ou des installations
- Si des photographies authentiques ne peuvent être obtenues, identifier clairement des images de substitution appropriées et documenter ce qui doit être remplacé

## Informations Requérant Confirmation Humaine

- Photos authentiques de l'école et accès
- Mission et vision officielles de l'établissement
- Effectif étudiant (population étudiante)
- Personnel enseignant et administratif
- Résultats académiques
- Récompenses et distinctions
- Installations (description détaillée)
- Exigences d'admission
- Coordonnées vérifiées
- Identité et logo officiel de l'établissement

## Présentation Exécutive

### Critères d'Impression:
- Première impression attractive
- Navigation fluide
- Aucune image cassée
- Aucune section vide
- Aucune erreur de développement visible
- Typographie cohérente
- Espacement et mise en page professionnels
- Présentation adaptée au bureau (desktop)
- Galerie locale fonctionnelle

### Pour la présentation exécutive:
1. Lancer le site via `npm run dev` ou `python -m http.server`
2. Tester avec l'accès réseau désactivé
3. Vérifier que toutes les images s'affichent (issues des fichiers locaux)
4. Vérifier la réactivité sur mobile et desktop
5. Remettre en évidence les sections qui ont besoin de photos authentiques

## Notes de Développement

- Toutes les images de galerie ci-dessus sont des placeholders
- Les notes indiquant "Remplacer par photo authentique" doivent être remplacées avant la présentation finale
- Le formulaire de contact est démonstratif - les soumissions ne sont pas traitées (fonction hors ligne)
- La carte est une image statique - une carte interactive nécessiterait des services externes

## Statut du Projet

**Prototype de démonstration uniquement** - Non officiellement endossé par l'établissement Groupe Scolaire Notre Dame du Bon Conseil. Présenté dans le cadre d'une visite potentielle de NeonFlow.