# CE1 · Interview Intelligence

Interview preparation for students. Explore company guides and candidate reports, practice interview questions, build a study plan, and try a mock interview.

## Run the project

Use Node.js 22 or later. In the `CE1` folder, run:

```powershell
npm ci
npm start
```

Open [Interview Intelligence](http://localhost:3002). Express serves the HTML, CSS, JavaScript, and REST API from the same address. The default storage creates `data/ce1.json` when the app starts. Bookmarks, reports, solved questions, study plan settings and progress, and demo bookings persist across restarts. Mock interview notes stay in the browser.

If you use VS Code Live Server, open `public/index.html` through the extension and keep `npm start` running on port 3002 in a terminal. The preview loads its styles and pages from Live Server and reads and saves data through the CE1 API. If you configure a different backend port, open the app directly on that port.

MongoDB is also supported. Copy `.env.example` to `.env` on a fresh checkout, set `CE1_STORAGE=mongo`, and configure `MONGODB_URI` for a running server. Each mode keeps its own saved data.

## Pages

| URL | Feature |
| --- | --- |
| `/` | Home and preparation toolkit |
| `/companies` | Company search, filters, and bookmarks |
| `/companies/amazon` | Example company guide |
| `/experiences` | Searchable candidate reports |
| `/share` | Publish an interview report |
| `/questions` | Question bank and solved status |
| `/preparation` | Study planner, interview countdown, and focus timer |
| `/dashboard` | Saved companies, plan progress, and practice activity |
| `/connect` | Demo mentor slots and bookings |
| `/mock-interview` | Practice prompts and session notes |

## Backend API

| Method and path | Purpose |
| --- | --- |
| GET `/api/health` | Check server and storage availability |
| GET `/api/bootstrap` | Load the catalog and saved data |
| POST `/api/experiences` | Publish a report |
| PUT `/api/bookmarks/:companyId` | Save or remove a company |
| PUT `/api/questions/:id` | Update solved status |
| PUT `/api/plan-preferences` | Save target, length, pace, and date |
| PUT `/api/plans/:length/days/:day` | Update completion for a study day |
| POST `/api/bookings` | Reserve a demo mentor slot |

This is a single-student classroom demo. Candidate reports marked Sample report and mentor slots are demonstration data. Company difficulty scores are sample estimates.

## Submission contents

Include `public/`, `server.js`, `storage.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, and this README in the `CE1` folder. Dependencies install with `npm ci`. Local configuration and generated data are excluded by `.gitignore`.
