# Countercheck

<a href="https://countercheck.nicia.ai"><img src="docs/assets/countercheck-logo.png" alt="Countercheck — opposing logic brackets around a red square" width="540" /></a>

**Reproducible benchmark of 20 hosted decision models on 1,568 contradiction pairs**, plus a stateless contradiction-detection API. Built by **[Nicia](https://nicia.ai/?utm_source=countercheck)**, the governed knowledge store for AI agents and teams.

> **Headline result (November 22, 2026):** **0 of 20 hosted decision models** pass all three quality gates together (≥95% contradiction precision, ≥90% recall, ≥85% clear-negative coverage), even with thresholds fitted per model (best validated recall caps at **69.8%** at 96.7% precision). Every number is verifiable offline from committed JSONL with no API keys or Countercheck account.

Companion write-up: **[Benchmarking hosted decision models on 1,568 contradiction pairs](https://nicia.ai/articles/decision-model-contradiction-benchmark?utm_source=countercheck)** · Full domain tables & methodology: **[EVALUATION.md](EVALUATION.md)** · Disclosure: Nicia has no commercial relationship with any evaluated model provider.

## The field today (20 models, 880 public + 688 validation pairs)

Ranked by threshold-independent Macro Average Precision across five domains (Wikipedia, science, commercial contracts, business-adjacent language, and finance). Seventeen models are also measured on a disjoint 688-pair validation cohort. Failed and uncertain calls stay in the denominators.

| Model                   | Vendor     | Status        | Macro AP, 880 pairs | Macro AP, 688 validation | p95 ms, 880 / 688 | Errors, 880 / 688 | In the API |
| ----------------------- | ---------- | ------------- | ------------------: | -----------------------: | ----------------: | ----------------: | ---------- |
| GLiDE 27B               | Fastino    | Viable        |               0.934 |                    0.947 |        242 / 2129 |            1 / 75 | No         |
| drex-max-finance        | Nace       | Viable        |               0.926 |                    0.958 |         305 / 314 |             5 / 1 | No         |
| Pplx Decider v1.2       | Perplexity | Viable        |               0.925 |                    0.950 |         865 / 688 |             3 / 0 | Yes        |
| Pplx Decider v1.3       | Perplexity | Viable        |               0.922 |                    0.939 |         416 / 904 |             1 / 0 | No         |
| drex-max-v1.1           | Nace       | Viable        |               0.918 |                        — |           332 / — |             1 / — | No         |
| Jev 1.14                | TypeSafe   | Viable        |               0.883 |                    0.918 |         107 / 180 |             0 / 0 | Yes        |
| drex-max                | Nace       | Deprioritized |               0.908 |                    0.940 |        199 / 1515 |             1 / 3 | No         |
| Pplx Decider Flash v1.3 | Perplexity | Deprioritized |               0.899 |                    0.905 |         256 / 347 |             1 / 0 | No         |
| Pplx Decider Flash v1.2 | Perplexity | Deprioritized |               0.886 |                    0.909 |         258 / 240 |             2 / 0 | Yes        |
| Clef Omni               | Cloudflare | Deprioritized |               0.885 |                    0.911 |         694 / 146 |             1 / 0 | Yes        |
| drex-v1.5               | Nace       | Deprioritized |               0.871 |                        — |           249 / — |             0 / — | No         |
| drex-v2.0               | Nace       | Deprioritized |               0.869 |                        — |           288 / — |             2 / — | No         |
| Clef Flash              | Cloudflare | Deprioritized |               0.848 |                    0.880 |         261 / 520 |             0 / 0 | Yes        |
| Gemini Decision 1       | Google     | Screened out  |               0.894 |                    0.918 |         541 / 509 |             1 / 1 | No         |
| d1.2-ultra              | Liquid     | Screened out  |               0.891 |                    0.913 |        384 / 1153 |             0 / 0 | No         |
| d1.2                    | Liquid     | Screened out  |               0.887 |                    0.919 |         467 / 392 |             0 / 0 | No         |
| Decision-1.1            | Microsoft  | Screened out  |               0.870 |                    0.875 |         313 / 320 |             0 / 4 | Yes        |
| Clef                    | Cloudflare | Screened out  |               0.866 |                    0.896 |         787 / 579 |             1 / 0 | Yes        |
| Decision-1              | Microsoft  | Screened out  |               0.852 |                    0.842 |         403 / 334 |             0 / 0 | No         |
| GPT-6 Luna Decisions    | OpenAI     | Screened out  |               0.795 |                    0.797 |         534 / 412 |             2 / 0 | Yes        |

Verify the full viability screen offline in one command (Python only, no keys):

```sh
python3 -B scripts/screen-models.py --verify eval/results/model-screen-2026-11-22
```

- **No model meets all three quality targets together** on any scorecard, with the shared thresholds or with thresholds fitted per model.
- **Five models lead on ranking quality and are not separable:** GLiDE 27B, drex-max-finance, Pplx Decider v1.2, Pplx Decider v1.3 and drex-max-v1.1.
- **Pplx Decider v1.3 and Flash v1.3 tie their v1.2 predecessors** in both cohorts. They were measured through OpenRouter's `:free` variants, the only v1.3 endpoints listed so far, and are evaluation-only.
- **Jev 1.14 is the fastest route** (107 ms p95 on the 880 pairs) and completed every call; it ranks below the leaders.
- **Gemini Decision 1 was measured on its release day and lands mid-field:** eighth of twenty on ranking, best on science, and set aside because drex-max-finance ranks better in both cohorts at lower latency.
- **Liquid d1.2 and d1.2-ultra rank with Jev 1.14 and are screened out** behind drex-max-finance; ultra does not rank better than d1.2.
- **Fitted thresholds help but do not close the gap.** The best validated results are 96.7% precision / 69.8% recall / 70.6% negative coverage (drex-max-finance) and 96.0 / 67.5 / 74.2 (Pplx Decider v1.2); their difference is within its paired interval.
- **Decision-1.1 replaced Decision-1 in the API on November 22.** It ranks above Decision-1 in both cohorts without a significant macro difference, with lower p95 latency in both, and is screened out behind drex-max-finance.
- **The API catalog trails the measurements.** Only two of the eight selectable models are viable; GLiDE, Nace Drex, Gemini Decision 1, the v1.3 Deciders and Liquid d1.2 are evaluation-only.

A status comes from the [viability screen](eval/results/model-screen-2026-11-22/README.md): a paired comparison of ranking quality and latency across both cohorts. It directs evaluation effort and changes nothing in the API. These are native public labels, development data and one pass per model, not human-adjudicated service-contract results.

Read **[the evaluation page](EVALUATION.md)** for the full field table, results by domain, fitted-threshold results, method, limitations, and how the study evolved. It also covers [adding or re-measuring a model](EVALUATION.md#add-or-re-measure-a-model), which takes one runner, one archiver and one screen. The 204-item human labelling packet is prepared, not yet labelled.

## Stateless contradiction API

The hosted stateless API compares one caller-supplied claim with up to twenty caller-supplied texts. It reports pair-level contradictions, uncertainty, and the exact submitted text IDs it evaluated. It does not retain a customer corpus, retrieve evidence, choose which text is right, or decide whether a write should be admitted.

**[Try Countercheck online →](https://countercheck.nicia.ai)** — compare statements in your browser, choose a model, and create an API key. The hosted preview is invitation-only; request access on the site if you haven't been invited.

Hosted API: [OpenAPI](https://countercheck.nicia.ai/openapi.json) · [health](https://countercheck.nicia.ai/health). Hosting and authentication are separate from the evaluation toolkit.

The service is not yet qualified for production. The approved beta targets are evaluation gates, not measured results: contradiction precision of at least 0.95, recall of at least 0.90, and a definitive negative answer for at least 0.85 of clearly non-contradictory pairs, with confidence intervals and category-level reporting. See [the design](docs/design.md) for the complete contract and release protocol.

## Verify all published archives offline

```sh
python3 -B scripts/verify-eval-release.py
python3 -B scripts/verify-calibration-followup.py
python3 -B scripts/compare-nace.py --verify eval/results/nace-2026-11-06
python3 -B scripts/analyze-nace-calibration.py --archive eval/results/nace-calibration-2026-11-06
python3 -B scripts/archive-measurement.py --verify eval/results/gemini-decision-1-archive-880-2026-11-11
python3 -B scripts/archive-measurement.py --verify eval/results/gemini-decision-1-validation-688-2026-11-11
python3 -B scripts/archive-measurement.py --verify eval/results/pplx-decider-v1.3-free-archive-880-2026-11-14
python3 -B scripts/archive-measurement.py --verify eval/results/pplx-decider-flash-v1.3-free-archive-880-2026-11-15
python3 -B scripts/archive-measurement.py --verify eval/results/pplx-decider-v1.3-free-validation-688-2026-11-16
python3 -B scripts/archive-measurement.py --verify eval/results/pplx-decider-flash-v1.3-free-validation-688-2026-11-17
python3 -B scripts/archive-measurement.py --verify eval/results/liquid-d1.2-archive-880-2026-11-17
python3 -B scripts/archive-measurement.py --verify eval/results/liquid-d1.2-ultra-archive-880-2026-11-17
python3 -B scripts/archive-measurement.py --verify eval/results/liquid-d1.2-validation-688-2026-11-17
python3 -B scripts/archive-measurement.py --verify eval/results/liquid-d1.2-ultra-validation-688-2026-11-17
python3 -B scripts/archive-measurement.py --verify eval/results/microsoft-decision-1.1-archive-880-2026-11-22
python3 -B scripts/archive-measurement.py --verify eval/results/microsoft-decision-1.1-validation-688-2026-11-22
python3 -B scripts/screen-models.py --verify eval/results/model-screen-2026-11-22
```

To exercise the runner without credentials or model calls:

```sh
pnpm install --frozen-lockfile
pnpm eval:smoke
```

To run new experiments, see [bounded live runs](EVALUATION.md#run-a-new-evaluation), [custom scorer replay](EVALUATION.md#evaluate-your-own-model), the [runner reference](eval/README.md), and [business dataset preparation](eval/business/README.md). Each provider requires your own credentials; HTTPS-provider evaluations do not require a Nicia account. Live calls need explicit opt-in and call/spend reservations. Unknown billed cost is not reported as zero.

The [earlier profile-regression investigation](docs/evaluations/profile-regression-diagnosis.md), [controlled iterations](eval/results/quality-iterations-2026-11-03/README.md), and [offline DeBERTa baseline](eval/results/deberta-dev-2026-11-03/README.md) retain useful negative results and distinct training/coverage disclosures. The historical request-level admission benchmark is a different task and is not pair-level contradiction gold. None of these runs certifies production capacity or the service's human-adjudicated release gate.

## Dashboard beta

The dashboard includes invitation-only Better Auth accounts, one-time API key creation, a session-authenticated
playground, usage views and administrative pause controls. See [self-service beta](docs/self-service-beta.md)
for limits, telemetry and account behavior. Cloudflare Workers Builds deploys `main` from
[`nicia-ai/countercheck`](https://github.com/nicia-ai/countercheck); GitHub Actions runs checks only.
GitHub checks also exercise the offline analysis verifier. See [deployment](docs/deployment.md) for runtime setup and release gates.

## Local service quickstart

For evaluation only, use the [evaluation quickstart](EVALUATION.md#verify-the-published-numbers-offline); the dashboard and database are unnecessary.

The checked-in Wrangler configuration names the maintainer's Cloudflare account, domain and resources. For your own service deployment, configure your own account/resources and named Wrangler profile first; see [deployment setup](docs/deployment.md). The following commands are for a checkout already configured for your account.

Requirements: Node.js 24.22.2 and pnpm 11.20.0.

```sh
pnpm install
pnpm exec wrangler auth activate YOUR_PROFILE .
cp .dev.vars.example .dev.vars
pnpm exec wrangler d1 migrations apply countercheck --local --config wrangler.jsonc
pnpm dev
```

Set the account variables described in `.dev.vars.example`, including a dedicated auth secret,
Resend credential and bootstrap administrator email. Open `/dashboard`, request a sign-in link for that address,
and follow the emailed link to verify mailbox access and create a key. The dashboard displays the `cck_...` API key once; save it securely.
The server stores only its SHA-256 hash. Existing operator-issued keys require explicit tenant
enrollment through the authenticated operator controls; creating a key alone no longer grants
inference access. Use `pnpm keys ... --remote` only when deliberately operating on the configured
remote database.

Set a valid provider credential in `.dev.vars` as `TYPESAFE_API_KEY` before calling the API. This
credential is used by the Jev provider; the local API does not have an auth bypass or a fake-model
fallback. The `AI` binding and optional `OPENAI_API_KEY` and `OPENROUTER_API_KEY` secrets enable the
other hosted routes described in [supported models](docs/models.md). Keep `.dev.vars` private and
never commit it. Start the Worker with `pnpm dev`; Wrangler
prints its local address (normally `http://localhost:8787`).

Call the local Worker with curl:

```sh
export COUNTERCHECK_URL=http://localhost:8787
read -rs COUNTERCHECK_API_KEY
export COUNTERCHECK_API_KEY
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer $COUNTERCHECK_API_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"claim":{"id":"new-policy","text":"The Starter plan includes SSO."},"against":[{"id":"current-policy","text":"The Starter plan does not include SSO."}]}' \
  "$COUNTERCHECK_URL/v1/check"
unset COUNTERCHECK_API_KEY
```

The same request using Node's built-in `fetch`:

```sh
read -rs COUNTERCHECK_API_KEY
export COUNTERCHECK_API_KEY
node --input-type=module <<'NODE'
const response = await fetch(`${process.env.COUNTERCHECK_URL}/v1/check`, {
  method: "POST",
  headers: {
    authorization: `Bearer ${process.env.COUNTERCHECK_API_KEY}`,
    "content-type": "application/json",
  },
  body: JSON.stringify({
    claim: { id: "new-policy", text: "The Starter plan includes SSO." },
    against: [{ id: "current-policy", text: "The Starter plan does not include SSO." }],
  }),
});
console.log(response.status, await response.json());
NODE
unset COUNTERCHECK_API_KEY
```

The response is probabilistic. `no_contradiction_detected` means the detector did not identify a
contradiction in that submitted pair; it is not proof that the texts are consistent. A `completed`
response means all requested pairs were assessed, including pairs whose verdict is `uncertain`.
Verdicts belong to `comparisons[]` only; there is no top-level verdict.
See [the API and semantic contract](docs/design.md#http-api).

## Supported models

Jev 1.14 is the default. The hosted selector includes:

| Request `model`                      | Provider route        |
| ------------------------------------ | --------------------- |
| `jev-1.14.0`                         | TypeSafe              |
| `clef`                               | Cloudflare Workers AI |
| `clef-flash`                         | Cloudflare Workers AI |
| `clef-omni`                          | Cloudflare Workers AI |
| `gpt-6-luna`                         | OpenAI Decisions      |
| `microsoft/microsoft-decision-1.1`   | OpenRouter            |
| `perplexity/pplx-decider-v1.2`       | OpenRouter            |
| `perplexity/pplx-decider-flash-v1.2` | OpenRouter            |

The dashboard lists every supported ID and marks models whose provider is not configured; all models
share account limits. `GET /v1/models` exposes the same catalog and configuration flags without
running inference. `configured` reflects credential or binding presence, not credential validity or
provider health. OpenAI Decisions and OpenRouter credentials are optional runtime secrets. See
[model selection and provider details](docs/models.md) and [deployment](docs/deployment.md).

## Experimental decision profiles

The default remains `balanced-v1`. Explicitly select `semantic-v2` for a compact shared rubric
with contrastive examples, or `structured-value-v1` for bounded value selection and deterministic
interval comparisons. Both are experimental. Structured responses expose a choice distribution
rather than inventing four-way `raw_scores`; check the signal representation before reading it.
See [profile behavior and qualification](docs/decision-engineering.md) and the
[engineering evaluation workflow](eval/engineering/README.md). Local changes do not update the hosted preview automatically.

## Development checks

```sh
pnpm check       # TypeScript, ESLint, and Prettier
pnpm test        # Unit and integration tests
pnpm smoke       # Local API smoke test
pnpm build       # Wrangler Worker dry run; does not deploy
```

An IP ingress limiter protects checks and private readiness before parsing or D1 lookup; an independent
per-key limiter protects inference. Both are approximate per Cloudflare location, not global quotas.
Ingress and body parsing share a 2-second budget.

The service stores API key hashes and daily aggregate usage in D1, but no request text or provider
output. Application code must not log customer text, caller IDs, keys, upstream error bodies, or
model outputs. Wrangler enables Workers observability with query-string redaction and disables
automatic invocation logs; the platform retention limit for Workers Logs is seven days. Do not add
request-body logging or trace payloads.

Usage counters are advisory: their token counter is the subtotal of reported input tokens, with
`unknown_token_requests` tracking missing usage separately. They are not a billing ledger. The
response preserves missing provider usage as `null`.

A daily midnight-UTC scheduled handler removes aggregate usage outside the current and preceding
29 UTC dates, even when no successful requests arrive. Operational failures of that cleanup must
be monitored like other scheduled-worker failures; this is a daily retention policy, not a precise
per-row thirty-day timer.

## Deployment

Deployment is pinned to a dedicated Cloudflare D1 database and account ID in `wrangler.jsonc`, plus
Cloudflare account credentials and a provider credential in the `TYPESAFE_API_KEY` secret. The
configured custom domain is `countercheck.nicia.ai`; the production WAF rule must cover it before
customer traffic. A controlled authenticated preview uses the native ingress limiter while that
production gate is pending. Cloudflare Workers Builds deploys `main` from
`nicia-ai/countercheck` using `pnpm ci:build` and `pnpm ci:deploy`; GitHub Actions runs checks only.
The deploy preflight verifies runtime secret names and applies D1 migrations before publishing.
Runtime secrets stay on the Worker, separate from build credentials. Deployment does not create
Cloudflare resources or qualify the model for production use. Follow
[the deployment notes](docs/deployment.md) and the release gates in
[the design](docs/design.md#evaluation-and-release-gates).

## Licensing

Original software and documentation are licensed under [Apache 2.0](LICENSE). See [NOTICE](NOTICE) for project attribution and [DATA_NOTICE.md](DATA_NOTICE.md) for the separate dataset, model, and third-party terms. The [publication review](docs/publication-review.md) records the credential/data checks, omitted internal material, and the Git-history cleanup and its limits.
