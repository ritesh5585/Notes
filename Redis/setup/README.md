# Redis Auth API

A small API-only Express + TypeScript server. PostgreSQL stores users; Redis stores hashed, single-use refresh-token keys with an expiry. Access tokens are short-lived JWTs. No frontend or session framework is included.

## Structure

- `src/config` — environment, PostgreSQL, and Redis connections
- `src/routes` and `src/controllers` — API paths and request handlers
- `src/services` — auth and token operations
- `src/validators` and `src/types` — request validation and shared types
- `db/init.sql` — initial PostgreSQL users table

## Run locally

1. Copy `.env.example` to `.env` and set `JWT_ACCESS_SECRET` to a long random value.
2. Start the databases: `docker compose up -d`
3. Install dependencies: `npm install`
4. Start the API: `npm run dev`

The API listens on `http://localhost:3000`. To compile and run the production build, use `npm run build` then `npm start`.

## Endpoints

- `GET /health`
- `POST /api/auth/register` — JSON: `{ "email": "user@example.com", "password": "at-least-8-chars" }`
- `POST /api/auth/login` — same JSON body; returns a user, access token, and refresh token
- `POST /api/auth/refresh` — JSON: `{ "refreshToken": "..." }`; consumes the old refresh token and returns a new token pair
- `POST /api/auth/logout` — JSON: `{ "refreshToken": "..." }`; revokes that refresh token
- `GET /api/auth/me` — requires `Authorization: Bearer <accessToken>`

Refresh tokens expire after `REFRESH_TOKEN_TTL_SECONDS`. Logging out or refreshing invalidates that refresh token. Access tokens remain valid until their short expiry; use `ACCESS_TOKEN_TTL_SECONDS` to configure it.
