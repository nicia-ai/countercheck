# liquid/d1.3: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `liquid/d1.3-20261210`. Completed-call latency p50 / p95: 216 / 351 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 90.7 | 43.3 | 72.0 | 0.858 | 0.914 | 9 | 0 |
| scifact | 100.0 | 29.2 | 48.9 | 0.980 | 0.987 | 0 | 0 |
| contractnli | 100.0 | 73.3 | 79.5 | 0.960 | 0.986 | 1 | 0 |
| mnli | 96.4 | 39.7 | 51.5 | 0.923 | 0.954 | 1 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
