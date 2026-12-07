# HMAP Frontend

The Spanish-language web application for Hotel Manuel Antonio Park. Guests can browse rooms and manage bookings, and staff have dedicated reception and administration screens.

[Project overview and architecture](https://github.com/genesis-morales/hmap-management#readme) · [Backend API and setup](https://github.com/genesis-morales/hmap-api#readme)

## Modules

| Surface | Route | Features |
| --- | --- | --- |
| Public site | `/` and `/disponibilidad` | Hotel information, room details, and availability search. |
| Guest portal | `/panel` | Profile, booking creation, booking history, and eligible changes or cancellations. |
| Reception | `/panel-reception` | Occupancy, calendar, reservation search, manual bookings, arrivals and departures, and room inventory. |
| Administration | `/panel-admin/usuarios` | Account management and role assignment. Administrators also have access to reception. |

The [router](src/app/router.tsx) defines the public and role-based screens. The [API client](src/shared/api/client.ts) attaches the bearer JWT, and the backend enforces permissions and reservation ownership.

## Stack

The versions below come from [package-lock.json](package-lock.json). The declared ranges and npm commands are in [package.json](package.json).

| Area | Locked versions |
| --- | --- |
| Application | React and React DOM 19.2.7, React Router 7.18.1, Ant Design 6.5.0, and Axios 1.18.1 |
| Build and styling | TypeScript 6.0.3, Vite 8.0.16, and Sass 1.101.0 |
| Testing and linting | Vitest 4.1.10, Playwright 1.62.0, and ESLint 10.5.0 |

## Run locally

Use Node.js 22.13 or newer within the 22.x line, or Node.js 24.x, with npm. Start a local [HMAP API](https://github.com/genesis-morales/hmap-api#readme) for availability and account flows.

```bash
git clone https://github.com/genesis-morales/hmap-front.git
cd hmap-front
npm ci
npm run dev
```

Open `http://localhost:5173`. The checked-in `VITE_API_URL` defaults to `http://localhost:8080`. To override it locally, copy [.env.example](.env.example) to `.env.local` and set `VITE_API_URL` to your API origin. Vite exposes `VITE_*` values to the browser, so keep secrets out of those variables.

Run `npm run build` to create the static bundle in `dist/`. The [Vercel configuration](vercel.json) rewrites SPA routes to `index.html`.

## Testing

Use a running loopback API with a disposable PostgreSQL database and generated test accounts. [Backend test setup](https://github.com/genesis-morales/hmap-api#testing)

1. Copy [.env.test.example](.env.test.example) to `.env.test.local`. Set `VITE_API_URL` to a local HTTP origin such as `http://localhost:8080`.
2. Set the email and password for each fixture account.
   - Administrator — `HMAP_TEST_ADMIN_EMAIL` and `HMAP_TEST_ADMIN_PASSWORD`
   - Receptionist — `HMAP_TEST_RECEPTION_EMAIL` and `HMAP_TEST_RECEPTION_PASSWORD`
   - Guest — `HMAP_TEST_GUEST_EMAIL` and `HMAP_TEST_GUEST_PASSWORD`
3. Stop any dev server using port 5173 before running Playwright. Playwright starts its own Vite instance.

```bash
npm run test:api
npx playwright install chromium
npm run e2e
```

The Vitest client and Playwright browser fixture restrict API traffic to the configured loopback origin and reject API redirects. The suites create users and modify reservations in the test database. Keep test credentials and Playwright session files untracked.

## Project documentation

The [frontend reference index](docs/README.md) links to the academic requirements, user stories, and original API design notes.

## Author

Génesis Morales · Computer Engineering, Universidad Estatal a Distancia (UNED), Costa Rica.
