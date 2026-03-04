Deploying Frontend to Vercel

Local deploy (recommended for quick test):

1. Install Vercel CLI and login:

```bash
npm install -g vercel
vercel login
```

2. Build the client bundle:

```bash
npm run build:client
```

3. Deploy static frontend only (uses `vercel.frontend.json`):

```bash
npm run deploy:vercel
```

This will deploy the `client/` folder as static files and ignore `api/` and `server/`.

Deploy via GitHub:

- Option A: Connect your repo to Vercel via the Vercel dashboard and set the project root (no extra config needed).
- Option B: Use GitHub Actions. Add repository secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`. The existing workflow `.github/workflows/deploy-vercel.yml` will deploy the repo to Vercel on pushes to `main`/`master`.

Notes:

- If you'd later like to enable the serverless `api/` endpoints on Vercel, remove `api/` and `server/` from `.vercelignore` and use `vercel.json` instead of `vercel.frontend.json`.
- Store any production environment variables in the Vercel project settings (e.g., Firebase keys if used client-side, or DB vars if you deploy serverless APIs).
