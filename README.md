# KaushalYuva · कौशलयुवा

A district-level labour-market planning prototype for Smart India Hackathon 2026, PS 26246. Choose an occupation and district, compare forecast demand with training supply, then explore how moving training seats changes the estimated shortfall.

[Open the demo](https://kaushalyuva.vercel.app/) · [API specification](docs/openapi.json)

![KaushalYuva district overview](docs/ui-audit/after-identity/overview-1440-en.png)

## Try the Gorakhpur case

Open the scenario studio and compare a strict donor-safety rule with a more permissive one. Moving seats can improve the receiving district’s position while worsening the donor’s. The solver makes that trade-off visible. The [allocation logic](ml/seat_reallocation_solver.py) and [donor-rule tests](tests/test_scenario_studio_policy_logic.py) are good entry points.

## Run locally

```bash
docker compose up --build
```

Open the [frontend](http://localhost:3000) or the [API overview](http://localhost:8000/api/overview). Compose starts a Next.js client and a FastAPI backend. The repository also includes [PowerShell](run.ps1) and [shell](run.sh) launchers.

## What the forecasts measure

The project carries separate SIH pilot data and synthetic benchmark data. Geographic coverage, time span and forecast denominators depend on the dataset and split. For a result you intend to cite, follow the [evidence ledger](docs/FINAL_EVIDENCE_RECONCILIATION_LEDGER.md) back to the saved artifact. The seat scenarios are planning exercises.

For backend tests, install `requirements.txt` in a Python virtual environment and run `python -m pytest tests`. Inside `frontend/`, run `npm install` and `npm run build` to check the web client.

[Architecture](docs/ARCHITECTURE_SPECIFICATION.md) · [Forecast code](ml/lightgbm_forecast.py) · [Scenario tests](tests/test_gap_engine_boundaries.py)

License: MIT.
