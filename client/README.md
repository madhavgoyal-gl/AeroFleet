# AeroFleet — Client

A complete React + TypeScript frontend for the AeroFleet drone-delivery platform,
built strictly against `AeroFleet_Documentation.md` (the backend's Spring Boot
microservices API — Gateway on port 8080, JWT auth, 4 roles).

## Stack

React 18 · Vite · TypeScript · Material UI · React Router DOM · Axios ·
React Hook Form · Framer Motion · React Icons. No Redux/Context API/Zustand —
global state (auth session, theme, toasts) is handled by small
`useSyncExternalStore`-backed stores in `src/store`.

## Getting started

```bash
npm install
cp .env.example .env   # point VITE_API_BASE_URL at your Gateway, default :8080
npm run dev
```

The app expects the AeroFleet API Gateway (and the services behind it) running
per the documentation's port map (Eureka 8761, Gateway 8080, Auth 8081, User
8082, Warehouse 8083, Drone 8084, Delivery 8085, Notification 8086).

## Structure

```
src/
  assets/          static assets
  components/      reusable UI: GlassCard, StatCard, DataTable, StatusChip,
                    ConfirmDialog, SearchBar, RadarSweep/DroneIllustration…
  layouts/         AuthLayout (split-screen), DashboardLayout, Sidebar, Navbar
  pages/
    auth/          Login, Register (3-step)
    shared/        Profile (GET/PUT /users/me — shared by every role)
    customer/      Dashboard, book-delivery wizard, delivery history
    warehouse/     Hub overview, package verify/reject
    operator/      Fleet command, dispatch console, maintenance logs
    admin/         Overview, users, warehouses, drones, deliveries
  routes/          ProtectedRoute (auth + role guard)
  services/        One file per microservice, all through a single Axios
                    instance (apiClient.ts) with a JWT request interceptor
                    and centralized 401/403/404/500 handling
  store/           authStore, themeStore, toastStore (external stores)
  theme/           MUI theme tokens — see "Design" below
  types/           TypeScript types mirroring every documented DTO
  utils/           status-color maps, date/role formatting
```

## Design

Palette and type system live in `src/theme/theme.ts`. The identity is a
"flight-ops console": near-black glass panels, Skyline Blue primary, Signal
Amber for telemetry warnings, Radar Cyan reserved for the signature motion
(the radar sweep + flight path on the login screen). Space Grotesk carries
headings, Inter carries body copy, and JetBrains Mono is used specifically
for live data values (IDs, battery %, coordinates) to read like telemetry
rather than generic UI text.

## Notes on API coverage

Every request maps 1:1 to a documented endpoint — nothing was invented.
Two screens work around gaps in the documented API rather than assuming
undocumented endpoints exist:

- **Admin → Users**: only `GET /users/{authUserId}` is documented (no
  list-all endpoint), so the page is a lookup-by-ID tool instead of a table.
- **Warehouse → Package intake**: only `POST /packages/verify` and
  `POST /packages/reject` are documented (no `GET /packages` listing), so
  verification is driven by entering a package ID rather than a live table
  of pending packages.

Both pages say this explicitly in-app so it's clear it's a documentation gap,
not a missing feature.
