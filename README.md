# Countercheck

<a href="https://countercheck.nicia.ai"><img src="docs/assets/countercheck-logo.png" alt="Countercheck — opposing logic brackets around a red square" width="540" /></a>

Built by **[Nicia](https://nicia.ai/?utm_source=countercheck)** — the durable knowledge store for AI agents and teams.

Countercheck combines a contradiction-detection API with a reproducible evaluation harness for decision models. The stateless API compares one caller-supplied claim with up to twenty
caller-supplied texts. It reports pair-level contradictions, uncertainty, and the exact submitted
text IDs it evaluated. It does not retain a customer corpus, retrieve evidence, choose which text is
right, or decide whether a write should be admitted.

**[Try Countercheck online →](https://countercheck.nicia.ai)** — compare statements in your browser, choose a model, and create an API key. The hosted preview is invitation-only; request access on the site if you haven't been invited.

## Results

Which decision model is best at telling whether two statements contradict each other? Every current hosted model we can call, on the same public pairs, with the same prompt.

<!-- results:start -->

|   # | Model                    | Vendor     | Score, 880 pairs | Score, 688 pairs | p95 ms | Failed calls | In the API |
| --: | ------------------------ | ---------- | ---------------: | ---------------: | -----: | -----------: | ---------- |
|   1 | HeyGen Decision 1 Turbo  | HeyGen     |        **0.937** |            0.960 |    901 |            0 |            |
|   2 | GLiDE 27B                | Fastino    |        **0.934** |            0.947 |    242 |            1 |            |
|   3 | d1.3-ultra               | Liquid     |        **0.929** |            0.956 |    285 |            0 |            |
|   4 | HeyGen Decision 1        | HeyGen     |        **0.926** |            0.954 |    802 |            0 |            |
|   5 | d1.3                     | Liquid     |        **0.926** |            0.930 |    320 |            1 |            |
|   6 | Pplx Decider v1.2        | Perplexity |        **0.925** |            0.950 |    865 |            3 | Yes        |
|   7 | Clef 2                   | Cloudflare |        **0.924** |            0.953 |    323 |            0 | Yes        |
|   8 | Mammoth 1                | Baseten    |        **0.924** |            0.943 |    435 |            0 |            |
|   9 | drex-max-v1.2            | Nace       |        **0.922** |            0.949 |    409 |            1 |            |
|  10 | Pplx Decider v1.3        | Perplexity |        **0.922** |            0.939 |    416 |            1 |            |
|  11 | drex-max-v2              | Nace       |        **0.922** |            0.949 |    436 |            0 |            |
|  12 | SubQ Snap 1.3            | SubQ       |        **0.916** |            0.932 |    247 |            0 |            |
|  13 | Groundhog 1              | Baseten    |        **0.911** |            0.945 |    282 |            0 |            |
|  14 | Elephant 1               | Baseten    |        **0.911** |            0.926 |    330 |            0 |            |
|  15 | Gemini Decision 2        | Google     |        **0.901** |            0.922 |    258 |            0 |            |
|  16 | Pplx Decider Flash v1.3  | Perplexity |        **0.899** |            0.905 |    256 |            1 |            |
|  17 | Span-02                  | Respan     |        **0.895** |            0.913 |    338 |            2 |            |
|  18 | Morph Reflex             | Morph      |        **0.894** |            0.938 |    283 |            0 |            |
|  19 | Nemotron 3.5 Decision 8B | NVIDIA     |        **0.890** |            0.927 |    269 |            0 |            |
|  20 | Pplx Decider Flash v1.2  | Perplexity |        **0.886** |            0.909 |    258 |            2 | Yes        |
|  21 | Clef Omni                | Cloudflare |        **0.885** |            0.911 |    694 |            1 | Yes        |
|  22 | Jev 1.14                 | TypeSafe   |        **0.883** |            0.918 |    107 |            0 | Yes        |
|  23 | Jev 1.16                 | TypeSafe   |        **0.880** |            0.895 |     73 |            0 |            |
|  24 | Decision-1.1             | Microsoft  |        **0.870** |            0.875 |    313 |            0 | Yes        |
|  25 | Clef Flash               | Cloudflare |        **0.848** |            0.880 |    261 |            0 | Yes        |
|  26 | GPT-6 Luna Decisions     | OpenAI     |        **0.795** |            0.797 |    534 |            2 | Yes        |
|  27 | Joey 1                   | Baseten    |        **0.756** |            0.716 |    276 |            0 |            |
|  28 | Solar Decide             | Upstage    |        **0.709** |            0.636 |   2881 |          288 |            |
|  29 | Solar Decide Flash       | Upstage    |        **0.669** |            0.630 |    971 |           12 |            |

<!-- results:end -->

- **Score** is average precision: how well the model's contradiction probability ranks real contradictions above everything else. 1.0 is perfect. It is macro-averaged over Wikipedia, science, contracts, business-adjacent language and finance (880 pairs), and over a disjoint validation set without finance (688 pairs). It does not depend on a threshold.
- **p95 ms** is caller-observed latency on the 880 pairs, one call at a time. Models were measured on different days, so treat small differences as noise. **Failed calls** are out of 880.
- **The top of the table is close.** The first eleven are within 0.015 of each other. HeyGen Decision 1 Turbo has the best score on both sets, at about 900 ms p95; d1.3-ultra is nearly as good at 285 ms. Jev is the fastest at 73–107 ms, about 0.05 behind.
- **Solar Decide's failures are timeouts.** Calls have a three-second deadline, and its score covers only the calls that finished.

**Go deeper:** [per-domain precision and recall](EVALUATION.md#results-by-domain) · [which differences are significant](EVALUATION.md#the-field-today) · [method and limitations](EVALUATION.md) · [the same models on a write-admission task](https://github.com/nicia-ai/admission-decision-eval#results)

These are native public labels, development data and one pass per model. Nicia has no commercial relationship with any evaluated model provider.

## Reproduce or extend

Every number above recomputes offline from committed artifacts, with no keys or model calls:

```sh
python3 -B scripts/screen-models.py --verify eval/results/model-screen-2026-12-16b
for archive in eval/results/*-archive-880-2026-12-16 eval/results/*-validation-688-2026-12-16; do
  python3 -B scripts/archive-measurement.py --verify "$archive"
done
```

See [all verification commands](EVALUATION.md#verify-the-published-numbers-offline), [how to add or re-measure a model](EVALUATION.md#add-or-re-measure-a-model), and [how to evaluate your own model](EVALUATION.md#evaluate-your-own-model).

The service is not yet qualified for production. The beta targets are contradiction precision of at
least 0.95, recall of at least 0.90, and a definitive negative answer for at least 0.85 of clearly
non-contradictory pairs, and no measured model meets all three. See [the design](docs/design.md).

Hosted API: [OpenAPI](https://countercheck.nicia.ai/openapi.json) · [health](https://countercheck.nicia.ai/health).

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
| `clef-2`                             | Cloudflare Workers AI |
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
