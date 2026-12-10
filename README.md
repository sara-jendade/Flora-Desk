# Flora-Desk
#  FloraDesk — Gestion de Pépinière & Météo Agricole

**FloraDesk** est une application web qui permet de gérer facilement une pépinière et de consulter les conditions météorologiques pour accompagner les activités agricoles.

Le projet combine la gestion des plantes avec des informations météorologiques en temps réel dans une interface simple, moderne et intuitive.

##  Objectifs du projet

- Faciliter la gestion des plantes d'une pépinière.
- Organiser et consulter les informations des plantes.
- Suivre les quantités et la valeur du stock.
- Filtrer, rechercher et trier les plantes.
- Consulter la météo pour obtenir des informations utiles à l'entretien des plantes.

##  Fonctionnalités

###  Gestion des plantes (Inventory)
- Afficher la liste des plantes sous forme de cartes.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante.
- Afficher les détails : nom, nom scientifique, catégorie, exposition, arrosage, quantité et prix.
- Rechercher une plante par son nom.
- Filtrer les plantes par catégorie.
- Trier les plantes selon différents critères.
- Naviguer entre les pages grâce à la pagination.

### 📊 Tableau de bord (Dashboard)
- Nombre total de références.
- Quantité totale de plantes en stock.
- Valeur totale du stock.

###  Météo agricole (Weather)
- Rechercher une ville.
- Récupérer les coordonnées géographiques de la ville.
- Consulter les conditions météorologiques.
- Afficher des informations telles que la température, les précipitations et la vitesse du vent.
- Proposer des conseils adaptés aux conditions météorologiques.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application |
| Tailwind CSS | Mise en forme et design |
| JavaScript (Vanilla JS) | Logique et interactions |
| JSON | Stockage des données initiales |
| Fetch API | Récupération des données |
| Open-Meteo API | Données météorologiques |
| Git & GitHub | Gestion de versions et collaboration |

## Structure du projet

FloraDesk/
│
├── assets/
│   └── images/
│       └── logo.png
│
├── js/
│   ├── main.js
│   ├── plants.js
│   ├── crud.js
│   ├── filters.js
│   ├── stats.js
│   ├── weather.js
│   └── utils.js
│
├── plants.json
├── index.html
└── README.md


##  Installation et lancement

1. Cloner le repository :

```bash
git clone https://github.com/sara-jendade/Flora-Desk.git
```

2. Accéder au dossier :

```bash
cd Flora-Desk
```

3. Ouvrir le projet avec Visual Studio Code.

4. Lancer `index.html` avec l'extension **Live Server**.

## API utilisée

FloraDesk utilise [Open-Meteo](https://open-meteo.com/) pour récupérer les informations météorologiques.

Deux services sont utilisés :

- **Geocoding API** : rechercher une ville et récupérer ses coordonnées géographiques.
- **Weather Forecast API** : récupérer les données météorologiques à partir des coordonnées.

Aucune clé API n'est nécessaire.

## Design

L'interface adopte une identité visuelle inspirée de la nature :

- Vert naturel : `#3f7a2e`
- Fond clair : `#f5f6f3`
- Interface épurée et moderne.
- Cartes avec coins arrondis et effets de transparence.


##Deployement :

https://floora-desk.vercel.app/

https://flora-desk.netlify.app/

##  Réalisé par

**Sara Jendade**

Étudiante en développement web à **YouCode Safi — CODANOVA**.

Projet individuel réalisé dans le cadre de la première année de formation, promotion 2026–2027.
