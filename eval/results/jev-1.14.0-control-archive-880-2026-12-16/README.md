# jev-1.14.0: archive-880 measurement

Measured 2026-12-16 through the `hosted` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `jev-1.14.0`. Completed-call latency p50 / p95: 59 / 183 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 90.6 | 40.8 | 79.1 | 0.812 | 0.866 | 9 | 0 |
| scifact | 94.4 | 47.9 | 82.8 | 0.923 | 0.966 | 3 | 0 |
| contractnli | 85.7 | 46.2 | 62.4 | 0.725 | 0.932 | 2 | 0 |
| mnli | 100.0 | 59.7 | 83.5 | 0.967 | 0.978 | 3 | 0 |
| findver | 100.0 | 81.8 | 71.1 | 0.978 | 0.963 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
