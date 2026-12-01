# 🚀 SoloRush - Portfolio Full Stack

## 📌 Présentation

SoloRush est un projet de portfolio Full Stack visant à développer une application web avec React et TypeScript côté frontend, et Node.js avec Express côté backend.

Ce projet permet de mettre en pratique les compétences acquises en développement web, en conception d'API et en gestion de bases de données.

## 🛠️ Technologies utilisées

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS v4

### Backend

- Node.js
- Express

### Base de données

- À définir

## 📂 Architecture du projet

```text
SoloRush/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css
├── backend/
├── .gitignore
└── README.md
```

## ⚙️ Installation

### Prérequis

- Node.js
- npm
- Git

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
```

_La commande de démarrage du backend sera précisée selon les scripts configurés dans son `package.json`._

## 📈 Avancement du projet

### Initialisation

- [x] Création du README
- [x] Initialisation du frontend React + TypeScript
- [x] Initialisation du backend Express
- [x] Configuration de Tailwind CSS v4
- [x] Restauration de Font Awesome 6.4.0 via CDN.
- [x] Migration de l'ancien portfolio
- [x] Initialiser une BDD
  - [x] Créer un utilisateur PostgreSQL
  - [x] Créer la base de données SoloRush

### Backend

- [x] Initialisation du serveur Express
- [x] Création de la route d'accueil GET `/`
- [x] Installation et configuration de PostgreSQL
- [x] Connexion du backend à la base de données
- [ ] Création des tables
- [ ] Développement des routes de l'API
- [ ] Connexion à la base de données
- [ ] Création du modèle de données

### Gestion de projet

- [ ] Création du Product Backlog
- [ ] Création du Sprint Backlog

## 📝 Journal de bord

### 23/11/2026

- Initialisation du frontend React + TypeScript.
- Initialisation du backend Express.

### 24/11/2026

**Configuration**

- Configuration de Tailwind CSS v4.
- Transfert des ressources publiques de l'ancien portfolio (CV, aperçu du CV et logo).

**Migration React vers TypeScript**

- Conversion de `Navbar.jsx` en `Navbar.tsx`.
- Conversion de `Hero.jsx` en `Hero.tsx`.
- Conversion de `Journey.jsx` en `Journey.tsx`.
- Conversion de `Skills.jsx` en `Skills.tsx`.
- Conversion de `Project.jsx` en `Project.tsx`.
- Conversion de `Contact.jsx` en `Contact.tsx`.

**Améliorations TypeScript**

- Nettoyage du code et des états inutilisés.
- Création des types `Skill` et `SkillCategory`.
- Création du type `ProjectData`.
- Gestion des propriétés optionnelles et des valeurs nulles.
- Création des types `ProfileType` et `ProfileOption`.
- Typage des événements de formulaire.
- Nettoyage des clés React dans les méthodes `.map()`.

**Bilan : migration des six composants terminée.**

### 26/11/2026

- Création de la base de données PostgreSQL `solorush`.
- Création du rôle `solorush_user`.
- Installation de `pg` et `@types/pg`.
- Configuration du Pool de connexions.
- Première connexion PostgreSQL réussie depuis le backend.

### 30/11/2026 — Conception de la base de données et PostgreSQL

#### Conception

- Définition des besoins de la base de données SoloRush.
- Élaboration du MCD avec les entités :
  - `UTILISATEUR`
  - `PROJET`
  - `COMPETENCE`
  - `EXPERIENCE`
  - `MESSAGE`
- Identification des deux relations plusieurs-à-plusieurs :
  - `PROJET_COMPETENCE`
  - `EXPERIENCE_COMPETENCE`
- Définition des cardinalités et des règles de gestion.
- Élaboration d'une première version du MLD.
- Définition des contraintes et choix des types PostgreSQL pour le MPD.

#### PostgreSQL

- Création de la table `utilisateur`.
- Création du type ENUM `statut_projet`.
- Création de la table `projet`.
- Création de la table `competence`.
- Vérification de la création des tables avec Sqlectron.

#### Décisions techniques

- Utilisation de clés primaires et étrangères.
- Utilisation de clés primaires composées pour les tables d'association.
- Conservation des compétences lors de la suppression d'un projet ou d'une expérience.
- Utilisation d'un compte administrateur unique.
- Archivage des messages plutôt que leur suppression immédiate.
- Mise en place prévue d'une limitation anti-spam de 5 minutes entre deux messages d'une même adresse e-mail.

#### Prochaines étapes

- [ ] Créer la table `experience`.
- [ ] Créer la table `message`.
- [ ] Créer la table `projet_competence`.
- [ ] Créer la table `experience_competence`.
- [ ] Ajouter les contraintes d'intégrité référentielle.
- [ ] Tester les relations entre les tables.

### 01/12/2026

#### 🗄️ Création et vérification du MPD PostgreSQL

**Travail réalisé :**

- Création des 7 tables :
  - `utilisateur`
  - `projet`
  - `competence`
  - `experience`
  - `message`
  - `projet_competence`
  - `experience_competence`
- Création du type ENUM `statut_projet`.
- Mise en place des clés primaires et étrangères.
- Création des clés primaires composites pour les tables d'association.
- Ajout de la contrainte `CHECK` sur les dates de début et de fin des expériences.
- Configuration des contraintes `NOT NULL`, `UNIQUE` et `DEFAULT`.
- Mise en place de `ON DELETE CASCADE` sur les relations N:N.

**Tests effectués :**

- Vérification de l'existence des 7 tables.
- Vérification des clés primaires et étrangères.
- Vérification des contraintes et des valeurs par défaut.
- Vérification des valeurs autorisées dans l'ENUM.
- Test de l'intégrité référentielle avec un identifiant inexistant.
- Test de la clé primaire composite contre les doublons.
- Test de la suppression en cascade avec `ON DELETE CASCADE`.
- Utilisation de transactions SQL (`BEGIN`, `ROLLBACK`) pour effectuer des tests sans conserver les suppressions.

**Notions étudiées :**

- Différence entre DDL et DML.
- Différence entre `ALTER TABLE` et `UPDATE`.
- Clés primaires, clés étrangères et intégrité référentielle.
- Clés primaires composites.
- Contraintes SQL et valeurs par défaut.
- Relations plusieurs-à-plusieurs (N:N).
- Transactions et annulation avec `ROLLBACK`.

**Prochaine étape :**

- Finaliser les vérifications métier de la base.
- Reprendre le développement du backend Express.
- Préparer les premières routes API connectées à PostgreSQL.

## 📅 Journal de bord — 01/12/2026

### 🗄️ 1. Finalisation du MPD PostgreSQL

**Travail réalisé :**

- Création et vérification des 7 tables de la base de données.
- Vérification des clés primaires et étrangères.
- Vérification des clés primaires composites.
- Ajout et vérification de la contrainte `CHECK` sur les dates d'expérience.
- Vérification des contraintes `UNIQUE` et `NOT NULL`.
- Vérification des valeurs par défaut (`DEFAULT`).
- Vérification du type ENUM `statut_projet` :
  - `EN_COURS`
  - `TERMINE`
  - `ABANDONNE`

**Tests SQL effectués :**

- Test de l'intégrité référentielle avec des identifiants inexistants.
- Test de la clé primaire composite contre les doublons.
- Test de `ON DELETE CASCADE`.
- Utilisation de transactions avec `BEGIN` et `ROLLBACK` pour tester les suppressions sans conserver les modifications.

### ⚙️ 2. Organisation du backend Express

**Travail réalisé :**

- Création du dossier `config/`.
- Déplacement de `database.ts` dans `src/config/`.
- Création du dossier `routes/`.
- Création de `project.routes.ts`.
- Création du dossier `controllers/`.
- Création de `project.controller.ts`.
- Mise en place d'un routeur Express avec `Router()`.
- Importation et exportation du routeur avec `export default`.
- Intégration du routeur dans `index.ts` avec `app.use()`.

**Architecture actuelle :**

```text
backend/
└── src/
    ├── config/
    │   └── database.ts
    ├── controllers/
    │   └── project.controller.ts
    ├── routes/
    │   └── project.routes.ts
    └── index.ts
```

### 🔌 3. Première route API connectée à PostgreSQL

**Travail réalisé :**

- Configuration du port API avec `API_PORT=3000`.
- Distinction entre `DB_PORT` (PostgreSQL) et `API_PORT` (Express).
- Création de la route `GET /api/projects`.
- Création du contrôleur `getProjects`.
- Première requête SQL depuis Express :

```sql
SELECT * FROM projet;
```

- Utilisation de `async` et `await`.
- Récupération des résultats avec `result.rows`.
- Envoi des données au format JSON avec `res.json()`.

### 🔐 4. Gestion des permissions PostgreSQL

**Problème rencontré :**

Le backend rencontrait une erreur de permission lors de la lecture de la table `projet`.

**Diagnostic :**

- Les tables avaient été créées avec l'utilisateur `postgres`.
- Le backend utilisait `solorush_user`.
- L'utilisateur du backend ne disposait pas des permissions nécessaires.

**Correction :**

- Attribution de `USAGE` sur le schéma `public`.
- Attribution des droits `SELECT`, `INSERT`, `UPDATE` et `DELETE` sur les tables existantes.
- Attribution des droits nécessaires sur les séquences.
- Attribution de `USAGE` sur le type ENUM `statut_projet`.

### 📚 5. Notions étudiées

- Différence entre DDL et DML.
- `ALTER TABLE` et `UPDATE`.
- Clés primaires, étrangères et composites.
- Intégrité référentielle.
- Contraintes SQL et valeurs par défaut.
- Relations plusieurs-à-plusieurs.
- Transactions SQL et `ROLLBACK`.
- Architecture modulaire avec Express.
- `Router()` et `app.use()`.
- `export default` et `import`.
- Séparation Routes / Controllers.
- `Request` et `Response`.
- `async` / `await` et Promises.
- Communication entre Express et PostgreSQL.
- Permissions et privilèges PostgreSQL.

### 🚀 Prochaines étapes

- Finaliser et tester la route `GET /api/projects`.
- Ajouter une gestion des erreurs avec `try/catch`.
- Développer les autres routes et contrôleurs.
- Mettre en place les opérations CRUD.
- Connecter progressivement le frontend React à l'API.
- Préparer les premières fonctionnalités d'administration du portfolio.
