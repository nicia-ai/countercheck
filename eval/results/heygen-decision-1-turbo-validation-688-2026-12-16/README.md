# heygen/heygen-decision-1-turbo: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `heygen/heygen-decision-1-turbo-20261112`. Completed-call latency p50 / p95: 252 / 845 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 94.2 | 54.4 | 76.8 | 0.917 | 0.948 | 7 | 0 |
| scifact | 100.0 | 29.2 | 35.6 | 0.964 | 0.980 | 0 | 0 |
| contractnli | 100.0 | 86.7 | 79.5 | 0.988 | 0.996 | 1 | 0 |
| mnli | 97.8 | 66.2 | 52.2 | 0.969 | 0.982 | 0 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
