# PV Assistant — AI Pharmacovigilance Chatbot

An educational drug-safety workspace for learning pharmacovigilance, practicing a fictional adverse drug reaction (ADR) report, and exploring general concepts with a local LLM.

**Research prototype only.** Not medical advice, a clinical tool, an official ICSR form, or a regulatory submission service. Never enter real patient information. For severe symptoms seek emergency care immediately.

## Two modes

| Mode | Capability | Cost |
| --- | --- | --- |
| Public static demo | Guided educational conversation, synthetic report, JSON export and official PvPI links. No generative AI or server data collection. | No API or backend hosting cost |
| Local AI | The same interface plus general educational questions answered by a locally running Ollama model. Model output is unverified; basic guardrails are not clinical validation. | No paid API; local compute required |

## Run locally

1. Install Python 3.11+ and [Ollama](https://ollama.com/download).
2. Clone this repository and change into its directory.
3. Run `ollama pull llama3.2`. Start Ollama if it is not already running.
4. Run `python AI_PHARMACOVIGILENCE_CHATBOT.py`.
5. Open http://127.0.0.1:7860. No Python package installation is required.

Set the optional environment variable `OLLAMA_MODEL` to select another installed model. The server binds to loopback only and calls Ollama on loopback. Do not expose the server to the internet. The local AI answers one question at a time; the original Gradio streaming implementation remains in Git history.

## Public demo deployment (GitHub Pages)

Publish the `docs/` directory using GitHub Pages on this public repository: **Settings → Pages → Deploy from a branch → main → /docs → Save** after reviewed changes are merged. No cloud model, API key, paid plan or database is needed. Until this setting is configured and the site is checked, the deployment is not verified.

The demo is entirely static; GitHub Pages cannot run the Python/Ollama backend. The public site intentionally does not accept arbitrary patient text or pretend to run a model.

## Architecture

- `docs/index.html`, `styles.css`: responsive accessible-first workspace.
- `docs/guide.mjs`: fixed educational topics, validated fictional scenario and export schema.
- `docs/app.mjs`: browser interaction and local-only AI connection.
- `AI_PHARMACOVIGILENCE_CHATBOT.py`: loopback HTTP server and Ollama adapter.
- `tests/`: deterministic unit tests; model calls mocked.
- `.github/workflows/ci.yml`: syntax and unit checks.

## Verification

Run `node --test tests/guide.test.mjs`, `node --check docs/app.mjs` and `python -m unittest discover -s tests -v`. For browser testing, install the pinned test-only dependency with `npm install --no-save --package-lock=false playwright@1.56.1`, then `npx playwright install chromium` and `node --test tests/browser.test.mjs`. Live model quality and clinical safety are not established by these tests. Verify the local model and deployed demo separately before release.

## Official resources

- [PvPI ADR reporting](https://ipc.gov.in/PvPI/adr.html)
- [PvPI FAQs](https://ipc.gov.in/PvPI/faq.html)

No causality assessment, diagnosis, prescribing, or official submissions. The public mode uses no cookies, analytics, database, or arbitrary text input. Local prompts are sent only to the local Ollama service by this application.

## Author

Sailesh Chikkam — B.Tech CSE (AI & ML). Educational portfolio project; no license is asserted beyond existing repository terms.
