# KaushalYuva · कौशलयुवा

What happens if a district moves 500 training seats from retail to solar installation? In the Gorakhpur example, only **97 seats** can move before the retail shortfall would exceed 5%.

[Open the scenario](https://kaushalyuva.vercel.app/scenarios?preset=rec01) · [Python solver](ml/seat_reallocation_solver.py) · [Browser simulation](frontend/src/lib/scenarioEngine.ts) · [Checks](https://github.com/aquasimp/kaushalyuva/actions/workflows/scenario.yml)

**Data source** — Both datasets are synthetic. This Smart India Hackathon prototype (2026, PS 26246) models 16 districts. It has no live ministry feed. The figures illustrate a planning decision and do not describe actual district hiring needs.

## Try the trade-off

Open the preset and change the donor rule. Compare the seats moved with the fraction of the 711-person solar shortfall that the transfer closes. Training seats and trained workers differ because some candidates leave the training pipeline.

| Retail constraint | Seats moved | Solar shortfall closed by the transfer |
| --- | ---: | ---: |
| Strict, 5% maximum deficit | 97 | 6.2% |
| Moderate, 10% maximum deficit | 140 | 8.9% |
| Permissive, donor score up to 59 | 218 | 13.8% |

The browser computes the scenario locally with TypeScript. The separate FastAPI service runs the PuLP allocation model. [This test](tests/test_demo_scenario_numbers.py) independently checks the baseline against the SQLite records.

## Run locally

From the repository root, start both services with Docker Compose.

```sh
docker compose up --build
```

Open the [web app](http://localhost:3000/scenarios?preset=rec01) or inspect the [API response](http://localhost:8000/api/overview). Compose points `KAUSHAL_API_URL` at `http://backend:8000`. Outside Compose the [Next.js proxy](frontend/src/lib/apiProxy.ts) defaults to `http://127.0.0.1:8000`. Routes with a fallback can serve bundled examples if the service is unreachable or times out.

## Verify the numbers

Use Python 3.11 in a virtual environment and Node.js 24. From the repository root, run the policy tests, then build the UI and check the public preset.

```sh
python -m pip install -r requirements.txt
python -m pytest -q tests/test_scenario_studio_policy_logic.py tests/test_gap_engine_boundaries.py tests/test_demo_scenario_numbers.py
cd frontend
npm ci
npx playwright install chromium
npm run build
npm run test:e2e -- provenance.spec.ts
```

## Reading the forecasts

[Training](ml/train_demand_model.py) fits LightGBM on lagged inputs. [Prediction](ml/predict.py) blends it with ETS and Theta. At six months, the [saved metrics](ml/model_artifacts/metrics.json) put Theta at 5.91% WAPE and LightGBM at 7.11%. The separate out-of-sample report has no checked-in generator. Some endpoints use fallback metrics when artifacts are missing.

For a pilot deployment, restrict the API's permissive CORS defaults and check whether each response came from an artifact or fixture.

[API specification](docs/openapi.json) · [Architecture](docs/ARCHITECTURE_SPECIFICATION.md) · [Evidence ledger](docs/FINAL_EVIDENCE_RECONCILIATION_LEDGER.md) · [Apache-2.0](LICENSE)
