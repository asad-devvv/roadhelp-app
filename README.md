# RoadHelp — roadside help, on the way

A full-stack demo app modeled on Uber's request-and-track flow, but for roadside
assistance: fuel delivery, tire changes, battery jumps, tow trucks, lockouts,
and on-site mechanics.

```
roadside-help-app/
  server/   Express + JWT REST API (in-memory data store)
  client/   React + Vite frontend (React Router, polling-based live tracking)
```

## What's included

- **Auth** — register/login with hashed passwords (bcryptjs) and JWT sessions.
- **Service catalog** — six roadside services with pricing rules.
- **Request flow** — create a request, get matched to a mock helper, watch it
  progress through `searching → matched → arriving → arrived → in_progress →
  completed` in real time (client polls the API every ~2s).
- **Helper card** — name, vehicle, plate, rating, call/message links.
- **History** — past requests with status and price.
- **Rating** — rate your helper after a completed job.

This is a **demo/mock backend**: data lives in memory and resets on server
restart, "matching" picks a random helper from a seed list, and there's no
real GPS/maps integration (location is a free-text field with a "use current
location" shortcut that fills in a placeholder). It's built to be a realistic
starting point, not a production system — see "Next steps" below for what a
real launch would need.

## Running it locally

You'll need [Node.js](https://nodejs.org) (v18+) installed.

### 1. Start the API server

```bash
cd server
npm install
npm start
```

This runs on **http://localhost:4000**. You should see:
`Roadside help API running on http://localhost:4000`

### 2. Start the frontend (in a new terminal)

```bash
cd client
npm install
npm run dev
```

This runs on **http://localhost:5173** and proxies `/api/*` requests to the
server (see `client/vite.config.js`). Open that URL in your browser.

### 3. Use the app

Sign up with any name/email/password (6+ characters), pick a service from the
home screen, and submit a request. You'll land on the tracking screen and see
it progress automatically over about 30–40 seconds (compressed for demo
purposes — a real ETA of "12 min" doesn't take 12 real minutes to play out).

## API reference

All `/api/requests/*` routes require `Authorization: Bearer <token>`.

| Method | Route                        | Description                          |
|--------|------------------------------|---------------------------------------|
| POST   | `/api/auth/register`         | Create an account                     |
| POST   | `/api/auth/login`             | Sign in                               |
| GET    | `/api/auth/me`                | Validate the current token            |
| GET    | `/api/services`               | List available services               |
| POST   | `/api/requests`               | Create a help request                 |
| GET    | `/api/requests`               | List your past requests               |
| GET    | `/api/requests/:id`           | Get a request's current status        |
| PATCH  | `/api/requests/:id/cancel`    | Cancel an active request              |
| PATCH  | `/api/requests/:id/rate`      | Rate a completed request's helper     |

## Next steps for a real launch

This covers the rider-side flow end to end, but a production version of an
app like this would still need:

- **A real database** (Postgres/MongoDB) instead of the in-memory store —
  right now all data is lost on server restart.
- **A helper/provider app** — currently helpers are just seed data; real
  helpers would need their own app to accept jobs and update status.
- **Real geolocation and maps** — browser Geolocation API for the rider,
  and a maps SDK (Google Maps, Mapbox) to show live positions and real
  driving distances/ETAs instead of randomized mock ones.
- **Real-time updates** — swap polling for WebSockets (Socket.IO) once you
  have real position updates to push.
- **Payments** — Stripe or similar for actually charging the quoted price.
- **Push notifications** — for status changes when the app isn't open.

## Design system

- **Colors:** asphalt charcoal (`#1c1f24`) + safety amber (`#ffb020`) as the
  primary accent, with green/red/gray for status states.
- **Type:** Oswald (condensed, road-sign-style) for headings, Inter for body
  text, JetBrains Mono for prices/ETAs/distances.
