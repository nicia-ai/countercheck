# google/gemini-decision-2: validation-688 measurement

Measured 2026-12-16 through the `openrouter-candidate` evaluation backend: **688 observations**, 687 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `google/gemini-decision-2-20261215`. Completed-call latency p50 / p95: 156 / 212 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 97.6 | 45.6 | 72.6 | 0.845 | 0.874 | 15 | 0 |
| scifact | 100.0 | 33.3 | 80.0 | 0.977 | 0.985 | 0 | 0 |
| contractnli | 100.0 | 63.3 | 74.8 | 0.947 | 0.984 | 1 | 0 |
| mnli | 96.6 | 41.2 | 58.8 | 0.919 | 0.955 | 1 | 1 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
