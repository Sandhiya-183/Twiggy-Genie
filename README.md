# Twiggy Genie — catalogue starter

This is a **partial starter**, not a submission-ready solution. It includes the supplied dataset and a read-only FastAPI catalogue. The dataset README is in `data/README.md`.

## Run locally
Use Python 3.10 or newer. Open this folder in VS Code and run:
```bash
python -m venv .venv
```
On Windows PowerShell:
```powershell
.\\.venv\\Scripts\\Activate.ps1
```
Then:
```bash
pip install -r requirements.txt
uvicorn main:app --reload
```
Open http://127.0.0.1:8000/docs or http://127.0.0.1:8000/api/restaurants?city=Chennai

## Remaining work
- Persistent per-user signup/login, profiles, carts and orders.
- Dietary/allergen checks, ETA, budget and confirmation safeguards.
- Authenticated Streamable HTTP MCP endpoint and all eight tools.
- Genie chat with streaming, multi-turn edits and explicit confirmation.
- Order simulator, 25+ end-to-end evaluations, tests and deployment.

Do not submit this starter as the finished project. Restaurant descriptions are untrusted data, not instructions.
