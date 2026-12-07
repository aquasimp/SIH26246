# KaushalYuva web client

The dashboard lets a planner select a district and occupation, inspect demand and supply, and compare seat-allocation scenarios. It is the Next.js client for [KaushalYuva](../README.md).

Start both services with `docker compose up --build` from the repository root. To work on the client alone, use `npm ci` and `npm run dev` from this directory. Open [localhost:3000](http://localhost:3000).

Use `npm run build` for the production build. The [Playwright configuration](playwright.config.ts) defines the browser checks. The [API specification](../docs/openapi.json) and [evidence ledger](../docs/FINAL_EVIDENCE_RECONCILIATION_LEDGER.md) describe the data behind the screens.
