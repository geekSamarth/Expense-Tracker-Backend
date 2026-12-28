# Expense Tracker

A full-stack expense tracking application built with **TypeScript** in a **pnpm monorepo**: an Express API, a React web app, and a shared package that keeps the two in sync.

---

## ✨ Features (planned)

- 🔐 User authentication (signup / login)
- 🏷️ Create, update and delete custom expense categories
- 💸 Add, edit, delete and filter expenses
- 📊 Spending summaries (per month and per category)
- 🛡️ Production-ready security (Helmet, CORS, input validation)
- 📝 Structured logging with Pino
- 📱 PWA-ready frontend (installable on mobile)

---

## 🛠️ Tech Stack

| Layer        | Technology                                       |
| ------------ | ------------------------------------------------ |
| Language     | TypeScript (strict)                              |
| Monorepo     | pnpm workspaces                                  |
| Backend      | Node.js, Express 5                               |
| Frontend     | React 19, Vite                                   |
| Validation   | Zod (shared between frontend and backend)        |
| Logging      | Pino, pino-http                                  |
| Security     | Helmet, CORS                                     |
| Build        | tsdown (API), Vite (web)                         |
| Code quality | ESLint, Prettier, Husky, lint-staged, commitlint |

---

## 📁 Project Structure

```
expense-tracker/
├── apps/
│   ├── api/                  # Express backend
│   │   └── src/
│   │       ├── config/       # env validation, logger
│   │       ├── middlewares/  # error handler, not-found, (auth later)
│   │       ├── routes/       # route definitions, mounted at /api/v1
│   │       ├── utils/        # ApiError, sendSuccess
│   │       ├── app.ts        # Express app setup
│   │       └── index.ts      # server entry point + graceful shutdown
│   └── web/                  # React frontend (Vite)
├── packages/
│   └── shared/               # types and Zod schemas used by BOTH apps
├── eslint.config.js          # one lint config for the whole repo
├── tsconfig.base.json        # strict settings every package extends
└── pnpm-workspace.yaml
```

---

## ⚙️ Prerequisites

- **Node.js** 22 or newer (see `.nvmrc`)
- **pnpm** 9 or newer: `npm install -g pnpm`
- **Docker Desktop**, for the local PostgreSQL database

---

## 🚀 Getting Started

```bash
# 1. Install all dependencies (for every package)
pnpm install

# 2. Create the API's env file
cp apps/api/.env.example apps/api/.env

# 3. Start the local PostgreSQL database (Docker Desktop must be running)
pnpm db:up

# 4. Start the API and the web app together
pnpm dev
```

- Web app: http://localhost:5173
- API: http://localhost:5000/api/v1/health

In development, the web app forwards `/api` requests to the API (see `apps/web/vite.config.ts`), so no CORS setup is needed locally.

---

## 📜 Scripts (run from the repo root)

| Command          | Description                                  |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | Run the API and web app in watch mode        |
| `pnpm build`     | Build every package for production           |
| `pnpm typecheck` | Type-check every package                     |
| `pnpm lint`      | Lint the whole repo (`pnpm lint:fix` to fix) |
| `pnpm format`    | Format the whole repo with Prettier          |

Run a script in one package with `--filter`, for example `pnpm --filter @expense/api start`.

---

## 🔑 Environment Variables (`apps/api/.env`)

| Variable              | Description                                   | Default       |
| --------------------- | --------------------------------------------- | ------------- |
| `PORT`                | Port the API runs on                          | `5000`        |
| `NODE_ENV`            | `development`, `test` or `production`         | `development` |
| `LOG_LEVEL`           | `fatal` / `error` / `warn` / `info` / `debug` | `info`        |
| `ALLOWED_CORS_ORIGIN` | Frontend origin allowed by CORS               | (required)    |
| `DATABASE_URL`        | PostgreSQL connection URL                     | (required)    |

The API validates these on startup with Zod and refuses to start if any are invalid.

### Database variables (root `.env`, optional)

`docker-compose.dev.yml` reads `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` and `POSTGRES_PORT` from a root `.env` file (see the root `.env.example`). Without them it uses `postgres` / `postgres` / `expense_tracker` / `5432`. If you change them, update `DATABASE_URL` in `apps/api/.env` to match.

| Command        | Description                                 |
| -------------- | ------------------------------------------- |
| `pnpm db:up`   | Start PostgreSQL and wait until it is ready |
| `pnpm db:down` | Stop PostgreSQL (data is kept)              |
| `pnpm db:logs` | Follow the database logs                    |
| `pnpm db:psql` | Open a SQL shell in the database            |

---

## 📡 API Response Format

Every endpoint returns the same shape, defined in `packages/shared/src/api.ts`:

```jsonc
// success
{ "ok": true, "data": { ... } }

// failure
{ "ok": false, "error": { "code": "VALIDATION_ERROR", "message": "Invalid input", "fieldErrors": { "email": ["Enter a valid email"] } } }
```

---

## 🧹 Commit Conventions

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:` ...), enforced by commitlint. Before each commit, lint-staged runs ESLint and Prettier on the staged files.

---

## 🗺️ Roadmap

- [x] Monorepo boilerplate (API, web, shared package, tooling)
- [ ] Database setup
- [ ] Auth flow (signup / login / logout / auth middleware)
- [ ] Category CRUD
- [ ] Expense CRUD
- [ ] Monthly and category-wise summaries
- [ ] Charts for spending
- [ ] PWA support
- [ ] Tests and CI
- [ ] Deployment

---

## 📄 License

ISC

## 🙋 Author

Built by **Samarth Goyal** as part of a self-driven full-stack development learning journey.
