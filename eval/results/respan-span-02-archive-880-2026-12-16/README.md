# respan/span-02: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 878 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `respan/span-02-20261015`. Completed-call latency p50 / p95: 252 / 338 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 83.3 | 49.3 | 82.9 | 0.810 | 0.863 | 16 | 0 |
| scifact | 95.1 | 54.9 | 79.7 | 0.891 | 0.935 | 4 | 0 |
| contractnli | 89.5 | 65.4 | 79.2 | 0.869 | 0.972 | 0 | 2 |
| mnli | 97.9 | 68.7 | 82.7 | 0.957 | 0.976 | 3 | 0 |
| findver | 100.0 | 68.2 | 86.8 | 0.947 | 0.922 | 8 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
