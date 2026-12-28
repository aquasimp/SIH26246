# KaushalYuva (कौशलयुवा)

District-level skill-gap forecasting and seat-reallocation prototype built for Smart India Hackathon 2026 (PS 26246, MSDE). It compares projected occupation demand with staged training supply across 16 pilot districts, then models how shifting training seats changes the estimated shortfall under donor-safety guardrails.

Demo: https://kaushalyuva.vercel.app/ · API spec: [docs/openapi.json](docs/openapi.json) · Evidence ledger: [docs/FINAL_EVIDENCE_RECONCILIATION_LEDGER.md](docs/FINAL_EVIDENCE_RECONCILIATION_LEDGER.md)

![KaushalYuva district overview](docs/ui-audit/after-identity/overview-1440-en.png)

## Gorakhpur 97-seat example

In the scenario studio, Solar PV Installer (`7126.0101`) starts with demand 808, effective supply 97, deficit 711 (gap score 94), while Retail Sales Associate (`5223.0101`) starts with demand 380, 916 seats, and effective supply 404 (score 47). Under the default strict PuLP constraint (donor gap ratio <= 0.05), the solver reallocates **97 seats**, moving the donor to score 52 (Balanced). Reallocation alone closes ~6.2% of the shortfall; pairing it with a 150-seat lab reaches 15.6% (17.2% with 10% mobility) at a planning-assumption capex of ₹18.31 Lakh. See [ml/seat_reallocation_solver.py](ml/seat_reallocation_solver.py) and [tests/test_scenario_studio_policy_logic.py](tests/test_scenario_studio_policy_logic.py).

## Run locally

```bash
docker compose up --build
```

That starts Next.js on `http://localhost:3000` and FastAPI on `http://localhost:8000/api/overview`. Launcher scripts [run.sh](run.sh) and [run.ps1](run.ps1) are also included.

For manual runs and checks:

```bash
python -m venv .venv
.venv/bin/pip install -r requirements.txt      # Windows: .venv\Scripts\pip
.venv/bin/python -m pytest tests               # Windows: .venv\Scripts\python
```

```bash
cd frontend
npm install
npm run build
```

## Stack and pipeline

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, `d3-geo`, `topojson-client`, `@playwright/test`.
- **Backend / ML:** FastAPI, SQLite (`data/kaushal_pulse.db`), pandas, NumPy, LightGBM, scikit-learn, PuLP (CBC solver).
- **Forecasting code:** [ml/train_demand_model.py](ml/train_demand_model.py) trains the global lagged LightGBM model and saves `ml/model_artifacts/demand_model.pkl` (plus a duplicate copy at `models/demand_lightgbm.pkl`); [ml/predict.py](ml/predict.py) loads `ml/model_artifacts/demand_model.pkl` and blends it with ETS and Theta using inverse-WAPE weights. `ml/lightgbm_forecast.py` is an unused random-noise stub.
- **Other entry points:** [docs/ARCHITECTURE_SPECIFICATION.md](docs/ARCHITECTURE_SPECIFICATION.md), [tests/test_gap_engine_boundaries.py](tests/test_gap_engine_boundaries.py).

## Data and runtime caveats

- **Synthetic data only:** Both datasets in the repo—including `data/raw/sih_official_dummy_dataset.csv` / `.xlsx` (`data/sih_canonical_dataset.csv`, 16 pilot districts, 2022–2024) and `data/canonical_dataset.csv`—are synthetically generated.
- **Offline fixture fallback:** [frontend/src/lib/apiProxy.ts](frontend/src/lib/apiProxy.ts) hardcodes `http://127.0.0.1:8000` with a 1200 ms timeout catch fallback. Because container networking and Vercel do not reach `127.0.0.1:8000`, Docker Compose and Vercel deployments serve `demoData.ts` / `scenarioEngine.ts` fixtures unless the proxy URL is configured.
- **Model benchmark caveats:** In `ml/model_artifacts/metrics.json`, standalone LightGBM (7.11% WAPE at 6M) trails Theta (5.91%), Seasonal Naive (6.26%), and ETS (6.69%); the inverse-WAPE Tri-Model Ensemble Blend drives gains (3.46% WAPE at 12M). Separately, `ml/model_artifacts/out_of_sample_metrics.json` has no checked-in generator script.
- **Backend defaults:** `backend/main.py` configures CORS with `allow_origins=["*"]` and `allow_credentials=True`, and `/api/model-health` and `ml/predict.py` keep hardcoded fallback metric/RMSE values when artifact files are missing.
- **No CI:** No GitHub Actions workflow is configured. **License:** [Apache-2.0](LICENSE).
