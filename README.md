<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/3ef4b709-602c-4448-b83e-58b3b646a48f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Configure Supabase keys. Copy `.env.sample` to `.env` and fill values for:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server, keep secret)
3. Run frontend (Vite):
   `npm run dev`
4. Run backend proxy server (optional, recommended to use service role key server-side):
   `npm run server`

Notes:
- The frontend Supabase client is at `src/supabaseClient.ts` and uses Vite env vars.
- The server exposes simple endpoints at `/api/transactions` and proxies requests to your Supabase `transactions` table. See `server/index.js`.
