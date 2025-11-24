# Varspace – Coworking Space Booking System

Système complet de réservation de salles de coworking avec :

- Confirmation par e-mail et invitation
- Rappels automatiques 5 min avant début & fin de réservation
- Interface moderne orange/noir premium

**Stack** : Monorepo NestJS + Next.js 15 + MongoDB + Redis + BullMQ + TailwindCSS

Badge de statut (à ajouter plus tard si tu veux)  
![NestJS](https://img.shields.io/badge/nestjs-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![Next.js](https://img.shields.io/badge/next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

---

### Structure du projet

coworking-space/
├── apps/
│ ├── web/ → Next.js 15 (App Router) + TypeScript + Tailwind
│ ├── booking-service/ → NestJS (backend principal)
│ └── email-service/ → Service dédié aux e-mails + BullMQ queues
├── libs/ → Code partagé (schemas, DTOs, utils…)
├── redis/ → Configuration Docker Redis
├── .env.example → Template des variables d’environnement
├── docker-compose.yml
└── README.md

---

### Prérequis

- Node.js ≥ 20
- MongoDB (local ou MongoDB Atlas)
- Redis (via Docker ou en local)
- Compte Gmail + **App Password** (16 caractères)

---

### Démarrage rapide

```bash
# 1. Clone & install
git clone https://github.com/rouaida-lab/coworkingSpace.git
cd coworkingSpace
npm install

# 2. Copie les variables d’environnement du chaque microservice
cp .env.example .env
# → Édite les .env du chaque microservice avec tes vraies valeurs

# 3. Lance Redis (si pas déjà en cours)
docker-compose up -d redis

# 4. Lance tout le projet
npm run dev

### URLs disponibles

| Service            | URL                                        | Description                                    |
|--------------------|--------------------------------------------|------------------------------------------------|
| Frontend           | http://localhost:3000                      | Interface utilisateur                         |
| API NestJS(Booking Service)         | http://localhost:3001                      | Backend principal                              |
| Swagger Docs Booking    | http://localhost:3001/api/docs             | Documentation interactive de l’API Booking           |
| Swagger Docs Email     | http://localhost:3002/api/docs             | Documentation interactive de l’API Email           |

| Email Service      | http://localhost:3002 (interne)            | Service de files d’attente BullMQ (ne pas accéder directement) |
| Redis              | redis://localhost:6379                     | Base de données pour les queues                |

> Tip : Si tu changes les ports dans ton `.env` ou dans les configs NestJS/Next.js, ces URLs changent automatiquement (ex: `PORT_API=5000` → http://localhost:5000/api/docs).
```
