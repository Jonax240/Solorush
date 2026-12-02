# 🚀 SoloRush - Portfolio Full Stack

## 📌 Présentation

SoloRush est un projet de portfolio Full Stack visant à développer une application web avec React et TypeScript côté frontend, et Node.js avec Express côté backend.

Ce projet permet de mettre en pratique les compétences acquises en développement web, en conception d'API REST et en gestion de bases de données relationnelles.

## 🛠️ Technologies utilisées

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Font Awesome 6.4.0

### Backend

- Node.js
- Express
- TypeScript
- PostgreSQL
- `pg` (node-postgres)

### Outils

- Visual Studio Code
- Git et GitHub
- Sqlectron
- Thunder Client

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
│   └── src/
│       ├── config/
│       │   └── database.ts
│       ├── controllers/
│       │   └── project.controller.ts
│       ├── routes/
│       │   └── project.routes.ts
│       └── index.ts
├── .gitignore
└── README.md
```

## ⚙️ Installation

### Prérequis

- Node.js
- npm
- Git
- PostgreSQL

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
npm run dev
```

Le backend utilise un fichier `.env` pour sa configuration.

Variables d'environnement nécessaires :

```env
API_PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=solorush
DB_USER=solorush_user
DB_PASSWORD=your_password
```

**Attention :** le fichier `.env` ne doit jamais être envoyé sur GitHub.

## 🔌 API REST

Les routes liées aux projets sont accessibles depuis `/api/projects`.

| Méthode | Endpoint            | Description                | Statut                       |
| ------- | ------------------- | -------------------------- | ---------------------------- |
| GET     | `/api/projects`     | Récupérer tous les projets | Implémenté et testé          |
| POST    | `/api/projects`     | Créer un projet            | Implémenté et testé          |
| PUT     | `/api/projects/:id` | Modifier un projet         | Implémenté et testé          |
| DELETE  | `/api/projects/:id` | Supprimer un projet        | Implémenté, test à effectuer |

Les réponses utilisent le format JSON et les codes HTTP adaptés (`200`, `201`, `400`, `404`, `500`).

## 📈 Avancement du projet

### Initialisation

- [x] Création du README.
- [x] Initialisation du frontend React + TypeScript.
- [x] Initialisation du backend Express.
- [x] Configuration de Tailwind CSS v4.
- [x] Restauration de Font Awesome 6.4.0 via CDN.
- [x] Migration de l'ancien portfolio.
- [x] Initialisation de la base de données.
  - [x] Création d'un utilisateur PostgreSQL.
  - [x] Création de la base de données SoloRush.

### Base de données

- [x] Conception du MCD.
- [x] Élaboration du MLD.
- [x] Création du MPD.
- [x] Création des 7 tables.
- [x] Mise en place des clés primaires et étrangères.
- [x] Création des clés primaires composites.
- [x] Configuration des contraintes d'intégrité.
- [x] Configuration des valeurs par défaut et du type ENUM.
- [x] Vérification des relations et des contraintes.

### Backend

- [x] Initialisation du serveur Express.
- [x] Création de la route d'accueil GET `/`.
- [x] Installation et configuration de PostgreSQL.
- [x] Connexion du backend à la base de données.
- [x] Organisation du backend (config, routes, controllers).
- [x] Création du contrôleur des projets.
- [x] Implémentation de l'opération GET.
- [x] Implémentation de l'opération POST.
- [x] Implémentation de l'opération PUT.
- [x] Implémentation de l'opération DELETE.
- [x] Tests des opérations GET, POST et PUT.
- [ ] Test de l'opération DELETE.
- [ ] Validation complète des données reçues par l'API.
- [ ] Connexion du frontend React à l'API.

### Gestion de projet

- [ ] Création du Product Backlog.
- [ ] Création du Sprint Backlog.

## 📝 Journal de bord

### 23/11/2026 — Initialisation

- Initialisation du frontend React + TypeScript.
- Initialisation du backend Express.

### 24/11/2026 — Configuration et migration React vers TypeScript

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

### 26/11/2026 — Configuration PostgreSQL

- Création de la base de données PostgreSQL `solorush`.
- Création du rôle `solorush_user`.
- Installation de `pg` et `@types/pg`.
- Configuration du Pool de connexions.
- Première connexion PostgreSQL réussie depuis le backend.

### 30/11/2026 — Conception de la base de données

**Conception**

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
- Élaboration du MLD.
- Définition des contraintes et choix des types PostgreSQL pour le MPD.

**Premières créations PostgreSQL**

- Création de la table `utilisateur`.
- Création du type ENUM `statut_projet`.
- Création de la table `projet`.
- Création de la table `competence`.
- Vérification de la création des tables avec Sqlectron.

**Décisions techniques**

- Utilisation de clés primaires et étrangères.
- Utilisation de clés primaires composées pour les tables d'association.
- Conservation des compétences lors de la suppression d'un projet ou d'une expérience.
- Utilisation d'un compte administrateur unique.
- Archivage des messages plutôt que leur suppression immédiate.
- Mise en place prévue d'une limitation anti-spam de 5 minutes entre deux messages d'une même adresse e-mail.

### 01/12/2026 — Finalisation du MPD et organisation du backend

#### 🗄️ 1. Finalisation du MPD PostgreSQL

**Travail réalisé :**

- Création et vérification des 7 tables :
  - `utilisateur`
  - `projet`
  - `competence`
  - `experience`
  - `message`
  - `projet_competence`
  - `experience_competence`
- Vérification des clés primaires et étrangères.
- Vérification des clés primaires composites.
- Ajout de la contrainte `CHECK` sur les dates de début et de fin des expériences.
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

#### ⚙️ 2. Organisation du backend Express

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

#### 🔌 3. Première route API connectée à PostgreSQL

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

#### 🔐 4. Gestion des permissions PostgreSQL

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

#### 📚 5. Notions étudiées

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

### 02/12/2026 — Développement de l'API REST et opérations CRUD

#### ⚙️ 1. Développement des contrôleurs

**Travail réalisé :**

- Création et développement du contrôleur `project.controller.ts`.
- Implémentation de `getProjects` pour récupérer les projets depuis PostgreSQL.
- Implémentation de `createProject` pour créer un projet.
- Implémentation de `updateProject` pour modifier un projet.
- Implémentation de `deleteProject` pour supprimer un projet.

#### 🔌 2. Mise en place des opérations CRUD

| Opération | Méthode HTTP | Description              |
| --------- | ------------ | ------------------------ |
| Create    | POST         | Création d'un projet     |
| Read      | GET          | Récupération des projets |
| Update    | PUT          | Modification d'un projet |
| Delete    | DELETE       | Suppression d'un projet  |

**Notions et techniques mises en pratique :**

- Utilisation de requêtes SQL paramétrées (`$1`, `$2`, `$3`...) pour limiter les risques d'injection SQL.
- Utilisation de `RETURNING *` pour récupérer les données après une insertion, une modification ou une suppression.
- Utilisation de `async` et `await` pour gérer les requêtes asynchrones.
- Gestion des erreurs avec `try/catch`.
- Vérification de l'existence d'un projet avec `result.rowCount`.
- Gestion des réponses HTTP :
  - `200 OK`
  - `201 Created`
  - `400 Bad Request`
  - `404 Not Found`
  - `500 Internal Server Error`
- Configuration du middleware `express.json()` pour lire les requêtes JSON.
- Séparation des routes et des contrôleurs.

#### 🧪 3. Tests avec Thunder Client

- Installation et prise en main de Thunder Client.
- Test de `GET /api/projects`.
- Test de `POST /api/projects` avec création d'un projet.
- Vérification de la persistance des données dans PostgreSQL.
- Test de `PUT /api/projects/:id`.
- Vérification de la réponse `404` lorsqu'un projet est introuvable.

**État des tests :**

- GET : validé.
- POST : validé.
- PUT : validé.
- DELETE : implémenté, test restant à effectuer.

#### 📚 4. Notions étudiées

- Architecture d'une API REST.
- Opérations CRUD.
- Méthodes HTTP et codes de statut.
- Requêtes SQL paramétrées.
- `INSERT`, `SELECT`, `UPDATE` et `DELETE`.
- Clause `RETURNING`.
- Gestion des erreurs et des réponses HTTP.
- Validation des données reçues dans `req.body`.
- Récupération des paramètres d'URL avec `req.params`.
- Utilisation de Thunder Client pour tester une API.

**Bilan : les quatre opérations CRUD sont implémentées dans le backend. Les tests de suppression restent à effectuer.**

#### 🚀 Prochaines étapes

- [ ] Tester l'opération DELETE avec Thunder Client.
- [ ] Renforcer la validation des données reçues par l'API.
- [ ] Connecter le frontend React à l'API.
- [ ] Récupérer dynamiquement les projets depuis PostgreSQL.
- [ ] Développer les fonctionnalités d'administration du portfolio.
- [ ] Finaliser le Product Backlog et le Sprint Backlog.
