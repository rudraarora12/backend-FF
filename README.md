# Interview Intelligence

Interview preparation for students. Explore company guides and candidate reports, practice questions, build a study plan, and try a simulated mentor session.

| Folder | Project |
| --- | --- |
| [CE1](CE1/README.md) | HTML, CSS, and JavaScript site with an Express API. Uses local file storage by default and supports MongoDB. |
| [CE2](CE2/README.md) | Express MVC backend with MongoDB, Firebase Authentication, and HTTP integration tests. |
| [FE](FE/README.md) | React frontend. Runs as a standalone classroom demo or connects to CE2. |

Use Node.js 22.12 or newer and run `npm ci` inside the folder you want to use. Start CE1 with `npm start` and open [port 3002](http://localhost:3002). For the React demo, run `npm run demo` in FE and open the address printed by Vite.

For Google sign-in and shared account data, configure the local environment files using the templates in CE2 and FE. Start CE2 with `npm run dev`, then start FE with `npm run dev` in another terminal.

Run `npm test` in CE2 to test its API. Run `npm run lint` and `npm run build` in FE to check the frontend.
