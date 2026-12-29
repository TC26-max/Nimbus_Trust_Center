# Deploying

The site is one Vercel project connected to this repository, with Root Directory `backend`. Every push to `main` deploys; the daily evidence commit does too.

1. `npm ci`, then `npm test`. All gates must pass.
2. Environment variables on the project: `PROVIDER` (`gemini`), `API_KEY` (entered in the dashboard, never in the repository) and, optionally, `CHAT_MODEL`. Without a key the control mapper falls back to keyword matching and the page says so.
3. After a deploy, open `/api/health` and check the version and the model.
4. In the repository settings, turn on private vulnerability reporting, because `/.well-known/security.txt` points to it.

The kill switch for the AI mapper is the same as control NC-PR-19: remove `API_KEY` and redeploy.
