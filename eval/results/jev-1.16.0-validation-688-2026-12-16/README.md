# jev-1.16.0: validation-688 measurement

Measured 2026-12-16 through the `typesafe-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `jev-1.16.0`. Completed-call latency p50 / p95: 56 / 70 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 98.0 | 54.4 | 90.5 | 0.820 | 0.873 | 25 | 0 |
| scifact | 100.0 | 29.2 | 71.1 | 0.927 | 0.946 | 0 | 0 |
| contractnli | 95.5 | 70.0 | 82.7 | 0.910 | 0.963 | 2 | 0 |
| mnli | 100.0 | 51.5 | 80.9 | 0.922 | 0.941 | 5 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
