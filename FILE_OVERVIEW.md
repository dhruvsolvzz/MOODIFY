# Project File Overview

This document explains the purpose of each file in the `MOODIFY` repository.

---

## Root files

- `CODE_FLOW.md`
  - Existing project-level documentation file. Likely contains planned flow diagrams, architecture notes, or project-specific instructions.
- `FILE_OVERVIEW.md`
  - This file: a high-level reference for repository files and their responsibilities.

---

## Backend

### `backend/package.json`
- Defines backend dependencies and NPM scripts.
- Used to install Express, Mongoose, Redis, JWT, bcrypt, and other server-side packages.

### `backend/package-lock.json`
- Locks exact backend dependency versions for reproducible installs.

### `backend/.gitignore`
- Lists backend-specific files and folders that should not be committed, such as `node_modules` or environment files.

### `backend/server.js`
- Entry point for the backend server.
- Loads the application from `src/app.js` and starts listening on a configured port.

### `backend/src/app.js`
- Main Express application configuration.
- Connects to MongoDB, enables CORS for the frontend origin, parses JSON, uses cookie parsing, and mounts auth routes at `/api/auth`.

### `backend/src/config/database.js`
- Connects to MongoDB using Mongoose.
- Reads `MONGO_URI` from environment variables and logs connection status.

### `backend/src/config/redis.js`
- Initializes the Redis client with `ioredis`.
- Configures Redis host, port, and password from environment variables.
- Exports the Redis client for use in auth and blacklist logic.

### `backend/src/routes/auth.routes.js`
- Defines authentication-related API endpoints.
- `POST /register` → register new users.
- `POST /login` → authenticate users.
- `GET /get-me` → return current authenticated user data.
- `GET /logout` → log out the current user.

### `backend/src/controllers/auth.controller.js`
- Implements auth route handlers.
- `registerController`: validates uniqueness, hashes passwords, creates users, signs JWT, and sets a cookie.
- `loginController`: finds user by email or username, verifies password, signs JWT, and sets a cookie.
- `getMeController`: retrieves the authenticated user by ID from `req.user`.
- `logoutController`: reads token from cookies, blacklists it in Redis, clears the cookie, and returns logout confirmation.

### `backend/src/middleware/auth.middleware.js`
- Protects routes by validating JWT tokens from cookies.
- Rejects requests without a token or with a blacklisted token.
- Decodes valid tokens and attaches `req.user` for downstream handlers.

### `backend/src/models/user.model.js`
- Mongoose schema for user accounts.
- Fields: `username`, `email`, `password`.
- Password is stored hashed and excluded by default from query selection.

### `backend/src/models/blacklist.model.js`
- Mongoose schema for blacklisted tokens.
- Stores tokens that have been invalidated after logout.
- Includes timestamps for record tracking.

---

## Frontend

### `frontend/package.json`
- Defines frontend dependencies and scripts.
- Includes React 19, Vite, React Router, axios, Sass, and browser dependencies.

### `frontend/package-lock.json`
- Locks exact frontend dependency versions.

### `frontend/.gitignore`
- Lists frontend files/folders to ignore, such as `node_modules`, build output, and local environment files.

### `frontend/index.html`
- HTML shell for the Vite-powered React app.
- Contains the root `<div id="root">` where the React app is mounted.

### `frontend/README.md`
- Frontend documentation or setup notes for the client application.

### `frontend/vite.config.js`
- Vite configuration for bundling and running the React app.

### `frontend/eslint.config.js`
- ESLint configuration for linting frontend source files.

### `frontend/src/main.jsx`
- Client bootstrap file.
- Uses `react-dom/client` to mount the `App` component into `#root`.

### `frontend/src/App.jsx`
- Root React component.
- Wraps the app in `AuthProvider` and renders `RouterProvider` with the route configuration.
- Imports shared global styling.

### `frontend/src/routes/app.routes.jsx`
- Defines frontend routes using React Router.
- Protected home route at `/` is wrapped with `Protected` to require auth.
- Public routes for `/login` and `/register`.

### `frontend/src/assets/vite.svg`
- Static asset, likely used by Vite starter branding.

### `frontend/src/assets/react.svg`
- Static React logo asset.

### `frontend/src/assets/hero.png`
- Static image asset used somewhere in the UI.

---

## Frontend shared styling

### `frontend/src/features/shared/styles/global.scss`
- Global CSS styles for the frontend application.
- Provides layout, typography, and base theme rules.

### `frontend/src/features/shared/styles/button.scss`
- Styles for buttons used across the app.

### `frontend/src/features/shared/form/form.scss`
- Styles for auth forms and form controls.

---

## Frontend authentication

### `frontend/src/features/auth/context/auth.context.jsx`
- Defines `AuthContext` and `AuthProvider`.
- Stores `user` and `loading` state.
- Provides setter functions via context for use throughout the app.

### `frontend/src/features/auth/hooks/useAuth.js`
- Custom hook that consumes `AuthContext`.
- Exposes `user`, `loading`, and handlers for login, register, get current user, and logout.
- Calls `handleGetMe` once on mount to fetch the current authenticated user.

### `frontend/src/features/auth/services/auth.api.js`
- Axios wrapper for backend auth API calls.
- Sets `baseURL` to `http://localhost:3000` and enables `withCredentials`.
- Exposes `register`, `login`, `getMe`, and `logout` functions.

### `frontend/src/features/auth/components/Protected.jsx`
- Protects routes by checking auth state.
- Shows a loading message while auth status is resolving.
- Redirects unauthenticated users to `/login` using React Router `Navigate`.

### `frontend/src/features/auth/Pages/Login.jsx`
- Login page component.
- Accepts email, username, and password input.
- Calls `handleLogin` from `useAuth()` and navigates to the protected home route on success.

### `frontend/src/features/auth/Pages/Register.jsx`
- Registration page component.
- Accepts username, email, and password input.
- Calls `handleRegister` from `useAuth()` and navigates to the protected home route on success.

---

## Frontend expression feature

### `frontend/src/features/Expression/utils/utils.js`
- Utility helper functions used by expression-related components.
- Likely includes logic for face-expression or visual feature detection.

### `frontend/src/features/Expression/components/FaceExpression.jsx`
- Component for face expression detection or display.
- Uses the expression utilities and likely renders camera/vision UI.

---

## Summary

This repository is split into a backend Express/MongoDB/Redis authentication API and a frontend React/Vite client.

- Backend handles auth routes, user persistence, token issuance, and logout token invalidation.
- Frontend handles auth state, protected routing, and login/register UI.
- Shared config, styles, and assets keep the app organized.

If you want, I can also add a second markdown file that explains only the auth flow in detail, with sequence diagrams and request/response examples.