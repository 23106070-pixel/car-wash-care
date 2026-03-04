# Smart Car Care & Wash — Deployment Notes

Recommended approach for safe deployment:

1. Deploy the static frontend to Vercel
   - The `client/` folder contains the static site.
   - This repository includes `vercel.json` which serves the `client` folder as static files.
   - On Vercel, set the project root to this repo and deploy — no backend required for static pages.

2. Host the API and MySQL elsewhere
   - Host the Express API (the `server/` folder) on Render, Railway, or another provider that supports long-running Node processes.
   - Use a managed database (PlanetScale, Amazon RDS, Neon) and set DB credentials via the host's environment variables: `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`, `DB_PORT`.

3. Server changes made
   - `server/config/db.js` now reads DB config from env vars and logs connection errors without crashing the server.
   - `server/app.js` serves `client/` statically and uses `compression` for gzip.

Quick local test:

```powershell
npm install
npm start
```

If you want, I can:
- Convert the API into Vercel Serverless Functions (requires DB changes), or
- Create a small `Dockerfile` and deployment instructions for Render/Railway.
- Or run `npm run build:client` to produce bundled JS in `client/dist`.

---

Additional deployment artifacts included:

- `api/` — Vercel serverless endpoints mirror existing Express routes. These use fresh DB connections per invocation and read DB config from environment variables.
- `vercel.json` — updated to allow `/api` serverless functions and serve `client/` as static files.
- `Dockerfile` — simple Node container to run the Express `server/` on platforms like Render or Railway. Build with `docker build -t smart-car-care .` and run with `docker run -p 5000:5000 --env-file .env smart-car-care`.

Render / Railway quick guide:

1. Create a new service, choose Docker (or direct Node) and point to this repo.
2. Add environment variables (in service settings): `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`, `DB_PORT`.
3. Ensure the build/start command is `npm start` (or Docker will use the `Dockerfile`).

Vercel serverless notes:

- Deploy the repo to Vercel. The static frontend will be served from `client/`, and API routes will be available under `/api/*`.
- Set the same DB environment variables in Vercel if you intend to use the serverless API functions.

