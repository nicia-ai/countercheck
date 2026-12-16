# jev-1.14.0: validation-688 measurement

Measured 2026-12-16 through the `hosted` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `jev-1.14.0`. Completed-call latency p50 / p95: 54 / 98 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 97.7 | 47.8 | 82.1 | 0.837 | 0.854 | 16 | 0 |
| scifact | 100.0 | 37.5 | 80.0 | 0.966 | 0.981 | 1 | 0 |
| contractnli | 100.0 | 50.0 | 72.4 | 0.932 | 0.976 | 1 | 0 |
| mnli | 97.3 | 52.9 | 77.2 | 0.937 | 0.968 | 1 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
