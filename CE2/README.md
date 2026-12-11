# CE2 · Interview Intelligence backend

This is the Express API for Interview Intelligence. It uses MVC structure, MongoDB persistence, and Firebase ID token verification. The View layer is the React project in the sibling FE folder.

## Project structure

- `src/models/` contains database operations and catalog models.
- `src/controllers/` validates requests and prepares responses.
- `src/routes/` maps HTTP methods and paths to controllers.
- `src/middleware/` handles authentication, admin authorization, and errors.
- `src/config/` manages MongoDB and local startup.
- `src/data/` contains the bundled sample catalogs.
- `tests/` exercises every route over HTTP against an isolated MongoDB instance.

## Run locally

Use Node.js 22.12 or newer. Install MongoDB locally or supply a reachable MongoDB URI.

```powershell
npm.cmd ci
npm.cmd run dev
```

If no MongoDB URI is configured, development startup finds the local MongoDB executable and binds a project-local instance to loopback. Its data stays in `.mongo-dev/`. The API listens at `http://127.0.0.1:3001` by default. Open `/api/health` to check connectivity.

To enable authenticated endpoints, copy `.env.server.example` to `.env.server`, set `FIREBASE_PROJECT_ID` to the same project used in FE, and configure Firebase Admin credentials for your environment. Without a Firebase project, the local API serves public catalog and report routes. Use `MONGODB_URI` for a separate database and `CLIENT_ORIGINS` if you host FE separately. `npm.cmd start` requires explicit database and Firebase project settings.

## Run API tests

```powershell
npm.cmd test
```

The tests start a temporary MongoDB instance and verify all routes with synthetic user and admin identities. They leave your project database out of the test. If MongoDB is installed in a custom location, set `MONGODB_LOCAL_BIN` to the executable path before running the tests.

## Endpoints

Every path in this table starts with `/api`. Account routes accept a Firebase ID token in the Bearer authorization header. Moderation routes also require the Firebase custom claim `admin: true`.

| Method | Path | Access |
| --- | --- | --- |
| GET | `/health` | Public |
| GET | `/companies` | Public |
| GET | `/questions` | Public |
| GET | `/mentors` | Public |
| GET | `/experiences` | Public |
| GET | `/experiences/:id` | Public |
| POST | `/experiences` | Account |
| PUT | `/experiences/:id/helpful` | Account |
| GET | `/me` | Account |
| PUT | `/me/profile` | Account |
| GET | `/me/experiences` | Account |
| PUT | `/me/bookmarks/:type/:id` | Account |
| GET | `/me/plans` | Account |
| PUT | `/me/plans/day` | Account |
| PUT | `/me/plans/exercise` | Account |
| POST | `/bookings` | Account |
| GET | `/me/bookings` | Account |
| GET | `/me/bookings/:id` | Booking owner |
| PUT | `/me/bookings/:id/review` | Booking owner |
| GET | `/admin/experiences` | Admin |
| PUT | `/admin/experiences/:id/status` | Admin |

Bookings are for simulated sessions. Payment and live video are outside the classroom demo.
