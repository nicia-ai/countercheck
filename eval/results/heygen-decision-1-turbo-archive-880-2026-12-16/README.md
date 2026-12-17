# heygen/heygen-decision-1-turbo: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `heygen/heygen-decision-1-turbo-20261112`. Completed-call latency p50 / p95: 260 / 901 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 92.3 | 50.7 | 77.5 | 0.847 | 0.913 | 6 | 0 |
| scifact | 92.6 | 35.2 | 45.3 | 0.929 | 0.963 | 0 | 0 |
| contractnli | 90.5 | 73.1 | 66.5 | 0.939 | 0.980 | 0 | 0 |
| mnli | 98.0 | 73.1 | 62.4 | 0.981 | 0.990 | 0 | 0 |
| findver | 100.0 | 84.1 | 71.1 | 0.989 | 0.983 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
