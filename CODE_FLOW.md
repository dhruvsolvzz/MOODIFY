# Code Flow Overview

This document explains the purpose and data/control flow for each important file in the workspace. Use it to understand how pieces connect and where to make changes.

**Backend**

- [backend/server.js](backend/server.js): Entrypoint for the backend server. It loads environment variables, sets up the HTTP server, and imports `src/app.js` which mounts middleware and routes. Server listens on configured port and handles graceful startup/shutdown.

- [backend/package.json](backend/package.json): Backend dependencies and scripts (start, dev). Use to run/install backend services.

- [backend/src/app.js](backend/src/app.js): Express app factory. It configures global middleware (JSON parser, CORS), connects to database/Redis via `src/config/*`, mounts routes from `src/routes`, and exports the app used by `server.js`.

- [backend/src/config/database.js](backend/src/config/database.js): Database connection setup (likely MongoDB or another DB). Provides a connect function used during app startup to initialize models.

- [backend/src/config/redis.js](backend/src/config/redis.js): Redis client setup for caching or token blacklisting. Exports a configured Redis (or ioredis) client used by `blacklist.model.js` and other services.

- [backend/src/routes/auth.routes.js](backend/src/routes/auth.routes.js): Defines authentication-related HTTP endpoints (e.g., `/login`, `/register`, `/logout`). Each route delegates to controller methods in `src/controllers/auth.controller.js` and applies `src/middleware/auth.middleware.js` where needed.

- [backend/src/controllers/auth.controller.js](backend/src/controllers/auth.controller.js): Implements auth logic: user registration, login (creating JWTs), logout (token blacklisting), token refresh, and any user lookup. It interacts with `src/models/user.model.js` for persistence and `blacklist.model.js` for token invalidation.

- [backend/src/middleware/auth.middleware.js](backend/src/middleware/auth.middleware.js): Express middleware that verifies JWTs on protected routes. It checks token signature/expiry, optionally checks token against blacklist via `blacklist.model.js`, and attaches the authenticated user to `req.user`.

- [backend/src/models/user.model.js](backend/src/models/user.model.js): User data model and DB operations (create, find, verify password). Controllers call this to persist or read user data.

- [backend/src/models/blacklist.model.js](backend/src/models/blacklist.model.js): Implements token blacklist storage backed by Redis (via `src/config/redis.js`). Used to store invalidated JWT IDs or tokens for logout and immediate revocation.


**Frontend**

- [frontend/package.json](frontend/package.json): Frontend scripts (dev, build) and dependencies. Use to run or build the React app.

- [frontend/index.html](frontend/index.html): App HTML shell; Vite injects bundled assets here.

- [frontend/vite.config.js](frontend/vite.config.js): Vite dev/build configuration.

- [frontend/src/main.jsx](frontend/src/main.jsx): App bootstrap. It renders `src/App.jsx` into the DOM and sets up any global providers (router, state providers).

- [frontend/src/App.jsx](frontend/src/App.jsx): Root React component that defines routes and mounts feature components like the auth UI and expression demo.

- [frontend/src/features/auth/Auth.jsx](frontend/src/features/auth/Auth.jsx): Authentication UI (login/register). Calls backend auth endpoints, stores JWT in localStorage (or cookie) and redirects on success.

- [frontend/src/features/Expression/components/FaceExpression.jsx](frontend/src/features/Expression/components/FaceExpression.jsx): UI component for face/expression visualization. Likely reads props or state to render expressions.

- [frontend/src/features/Expression/utils/utils.js](frontend/src/features/Expression/utils/utils.js): Utility functions used by expression components (e.g., mapping scores to visuals, normalizing values).


How the pieces connect (high-level flows)

- App startup (backend): `server.js` -> `src/app.js` -> connect to DB/Redis -> mount routes -> listen on port.

- Auth flow (login): Client (`Auth.jsx`) posts credentials -> `auth.routes.js` receives request -> `auth.controller.js` verifies via `user.model.js` -> on success controller issues JWT -> client stores token.

- Protected API call: Client sends JWT in `Authorization` header -> `auth.middleware.js` validates token and checks `blacklist.model.js` -> if valid, controller handles request using `req.user`.

- Logout flow: Client calls logout endpoint -> controller invalidates token by adding it to Redis via `blacklist.model.js` -> subsequent requests with that token are rejected by middleware.

- Expression feature: `FaceExpression.jsx` uses helpers from `utils.js` to compute display values; these components are mounted in `App.jsx` and may fetch data from backend as needed.

If you want, I can:
- Expand any file's explanation with code excerpts and call traces.
- Add a diagram or sequence diagrams for the auth flow.
- Place this file into a `docs/` folder instead.

---
Generated by GitHub Copilot assistant.