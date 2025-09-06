# Documentation du Projet Gestionnaire de Tâches

## Présentation
Ce projet est une application web de gestion des tâches développée avec React, TypeScript, Vite et Tailwind CSS. Elle permet de créer, visualiser, organiser et gérer des tâches de manière intuitive.

## Fonctionnalités principales
- Tableau de bord pour la visualisation globale
- Ajout, modification et suppression de tâches
- Liste des tâches avec statut
- Gestion des utilisateurs (page dédiée)
- Interface moderne et responsive

## Structure du projet
- `src/components/` : Composants réutilisables (Header, Sidebar, Card, TaskList, etc.)
- `src/pages/` : Pages principales de l’application (TasksPage, UsersPage)
- `src/context/` : Gestion du contexte global avec React Context API
- `public/` : Fichiers statiques
- `src/assets/` : Images et ressources graphiques

## Technologies utilisées
- React
- TypeScript
- Vite
- Tailwind CSS
- ESLint (linting)

## Installation et démarrage
1. Cloner le dépôt
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
4. Accéder à l’application sur `http://localhost:5173`

## Scripts utiles
- `npm run dev` : Démarre le serveur de développement
- `npm run build` : Génère la version de production
- `npm run preview` : Prévisualise la version de production
- `npm run lint` : Analyse le code avec ESLint

## Contribution
Les contributions sont les bienvenues !
1. Forkez le projet
2. Créez une branche (`git checkout -b feature/ma-nouvelle-fonctionnalite`)
3. Commitez vos changements (`git commit -am 'Ajout d’une fonctionnalité'`)
4. Poussez la branche (`git push origin feature/ma-nouvelle-fonctionnalite`)
5. Ouvrez une Pull Request

## Auteur
- Projet réalisé par [Votre Nom]

## Licence
Ce projet est sous licence MIT.
