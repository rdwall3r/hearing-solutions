# Python backend roadmap

Work through these in order. Each step is done when the last column is true.

| Step | Build this | Read | Done when |
|---|---|---|---|
| 1 | A virtual environment and a `requirements.txt` | [venv](https://docs.python.org/3/library/venv.html), [Python tutorial](https://docs.python.org/3/tutorial/) | A fresh install from the file works |
| 2 | A health check route | [FastAPI: First Steps](https://fastapi.tiangolo.com/tutorial/first-steps/) | `/api/py/health` returns `{"status": "ok"}` |
| 3 | A test for that route | [FastAPI: Testing](https://fastapi.tiangolo.com/tutorial/testing/) | `pytest` passes |
| 4 | A connection from the site to the backend | [Vite: server.proxy](https://vite.dev/config/server-options#server-proxy) | The health check loads through `localhost:5173` |
| 5 | A `POST` route that validates its input | [FastAPI: Request Body](https://fastapi.tiangolo.com/tutorial/body/), [MDN: HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) | Bad input gets a 422 |
| 6 | Saving data to a database | [SQLModel tutorial](https://sqlmodel.tiangolo.com/tutorial/) | Data survives a restart |
| 7 | A first AI feature | [Claude API docs](https://platform.claude.com/docs) | The key stays on the server and out of git |

## Setup (step 1)

From `backend/`:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install "fastapi[standard]" pytest
python -m pip list
```

Put your two direct dependencies in `requirements.txt`, each with `==` and the
version from `pip list`. Check the file with
`python -m pip install -r requirements.txt`.

Later, you could switch to [uv](https://docs.astral.sh/uv/), which replaces
`venv` and `pip`.

## Notes

- Don't move a `.venv`. Its paths are fixed when it's created. Delete it and
  make a new one instead.
- Activate from `backend/`. After that the venv stays active in that terminal,
  wherever you `cd`. Run `deactivate` when you're done.
- Use `python -m pip`, not `python3 pip`.
- Keep routes under `/api/py` so they don't collide with the order form's
  `/api/order`.
- Add `.venv/`, `__pycache__/` and `.env` to `.gitignore` if they aren't
  covered.
- Cloudflare Pages won't run FastAPI. Deploying the backend is a separate step.
- The order form deliberately collects no health or hearing information. Keep
  that rule for anything you store or send to an AI service.
