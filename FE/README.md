# FE · Interview Intelligence React frontend

This is the React version of the CE1 interview preparation website. It includes the company explorer, question bank, candidate reports, study planner, dashboard, and simulated interview room.

## Classroom demo

Use Node.js 22.12 or newer.

```powershell
npm.cmd ci
npm.cmd run demo
```

Open the address printed by Vite. Choose **Continue with demo** on the sign-in page to use the sample profile. Demo mode uses bundled data and browser storage.

## Connect to CE2

1. In the sibling `CE2` folder, configure Firebase Admin and MongoDB as described in the CE2 README, then run `npm.cmd run dev`.
2. In `FE`, copy `.env.example` to `.env.local` and fill in the Firebase web configuration for the same project. Enable the email/password or Google provider you plan to use.
3. In `FE`, run `npm.cmd run dev`. Vite forwards `/api` to the CE2 API on port 3001. If the API is hosted separately, set `VITE_API_URL` to the API base URL ending in `/api` and configure the allowed frontend origin in CE2.

`npm.cmd run build` creates a production build in `dist/`. `npm.cmd run lint` checks JavaScript and JSX.
