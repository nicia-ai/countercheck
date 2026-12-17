# morph/reflex: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `morph/reflex-20261103`. Completed-call latency p50 / p95: 170 / 254 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.6 | 62.2 | 78.0 | 0.915 | 0.929 | 8 | 0 |
| scifact | 88.9 | 33.3 | 35.6 | 0.920 | 0.958 | 0 | 0 |
| contractnli | 100.0 | 43.3 | 66.1 | 0.964 | 0.988 | 0 | 0 |
| mnli | 98.0 | 72.1 | 61.0 | 0.952 | 0.973 | 0 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
