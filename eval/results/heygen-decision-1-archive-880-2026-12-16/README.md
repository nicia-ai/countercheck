# heygen/heygen-decision-1: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `heygen/heygen-decision-1-20261112`. Completed-call latency p50 / p95: 269 / 802 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 89.5 | 47.9 | 78.3 | 0.834 | 0.906 | 8 | 0 |
| scifact | 92.3 | 33.8 | 48.4 | 0.923 | 0.963 | 0 | 0 |
| contractnli | 91.3 | 80.8 | 65.9 | 0.912 | 0.969 | 0 | 0 |
| mnli | 98.1 | 76.1 | 66.9 | 0.976 | 0.987 | 2 | 0 |
| findver | 100.0 | 88.6 | 73.7 | 0.985 | 0.975 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
