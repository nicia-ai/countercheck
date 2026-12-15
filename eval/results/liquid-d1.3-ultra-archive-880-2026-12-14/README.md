# liquid/d1.3-ultra: archive-880 measurement

Measured 2026-12-15 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `liquid/d1.3-ultra-20261130`. Completed-call latency p50 / p95: 191 / 285 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.9 | 43.7 | 69.8 | 0.848 | 0.894 | 11 | 0 |
| scifact | 93.3 | 39.4 | 61.7 | 0.935 | 0.969 | 0 | 0 |
| contractnli | 100.0 | 50.0 | 71.1 | 0.932 | 0.986 | 0 | 0 |
| mnli | 97.4 | 55.2 | 63.2 | 0.947 | 0.970 | 0 | 0 |
| findver | 100.0 | 86.4 | 71.1 | 0.982 | 0.967 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
