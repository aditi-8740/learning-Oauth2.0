# MERN Google OAuth Demo

>A small learning project demonstrating Google OAuth 2.0 with a MERN-style stack (React + Express + MongoDB).

## What it is
- Simple demo that lets a user sign in with Google on the frontend and exchanges the OAuth code on the backend to create / authenticate a user.
- Purpose: learning OAuth 2.0 flows (authorization code), basic JWT usage, and connecting to MongoDB.

## Tech
- Frontend: React (Vite) with `@react-oauth/google`.
- Backend: Node + Express, `googleapis`, `jsonwebtoken`, `mongoose`.

## Repo layout
- `client/` — React app (Vite)
- `server/` — Express API, MongoDB connection, OAuth handling

## Prerequisites
- Node.js (16+ recommended)
- npm or yarn
- A MongoDB URI (local or Atlas)
- Google OAuth credentials (Client ID & Client Secret) from Google Cloud Console

## Environment variables (server)
Create a `.env` file in the `server/` folder with at least:

- `MONGO_URL` — MongoDB connection string
- `GOOGLE_CLIENT_ID` — Google OAuth client id
- `GOOGLE_CLIENT_SECRET` — Google OAuth client secret
- `JWT_SECRET` — secret used to sign JWTs (keep private)
- `JWT_TIMEOUT` — optional, e.g. `1h` or `7d`
- `PORT` — optional, default is `8080`

The backend reads these variables in `server/CONFIG/dbconnection.js` and `server/utils/googleConfig.js`.

## Notes about the frontend Google Client ID
Currently the `GoogleOAuthProvider` in `client/src/App.jsx` contains a clientId string. Replace that value with your Google Client ID or update the code to read from an environment variable (Vite uses `import.meta.env.VITE_...`).

Files to check:
- [client/src/App.jsx](client/src/App.jsx#L1-L40)
- [client/api/axios.js](client/api/axios.js#L1-L20)

## Run locally

1. Install server deps and run server

```bash
cd server
npm install
# create .env as described above
npm run dev
```

2. Install client deps and run frontend

```bash
cd client
npm install
npm run dev
```

By default the client runs on Vite's port (usually `5173`) and the API expects the server at `http://localhost:8080/auth` (see `client/api/axios.js`).

## How the flow works (high level)
1. User clicks “Login with Google” in the React app (uses `@react-oauth/google`).
2. The client obtains an authorization code and sends it to the backend (`/auth/google-login`).
3. The backend exchanges the code with Google to get user info, creates/updates a user in MongoDB, signs a JWT, and returns it to the client.

## Quick notes & tips
- Use secure storage for `JWT_SECRET` and Google credentials (do NOT commit `.env` to git).
- When creating OAuth credentials in Google Cloud Console, add `http://localhost:5173` (or your frontend origin) to Authorized JavaScript origins and set an appropriate redirect URI if needed.
- If you prefer keeping secrets out of code, change `client/src/App.jsx` to read `import.meta.env.VITE_GOOGLE_CLIENT_ID` and add a `.env` at `client/.env` with `VITE_GOOGLE_CLIENT_ID=your-client-id`.

## Push to GitHub (example)

```bash
git init
git add .
git commit -m "Initial: MERN Google OAuth demo"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## License
This project is for learning and demo purposes. Use as you like.
