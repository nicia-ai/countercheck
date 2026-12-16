# jev-1.16.0: archive-880 measurement

Measured 2026-12-16 through the `typesafe-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `jev-1.16.0`. Completed-call latency p50 / p95: 57 / 73 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.6 | 39.4 | 86.0 | 0.776 | 0.824 | 16 | 0 |
| scifact | 92.6 | 35.2 | 86.7 | 0.908 | 0.953 | 13 | 0 |
| contractnli | 85.7 | 69.2 | 76.3 | 0.814 | 0.936 | 2 | 0 |
| mnli | 97.6 | 59.7 | 86.5 | 0.926 | 0.946 | 5 | 0 |
| findver | 97.6 | 90.9 | 78.9 | 0.975 | 0.964 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
