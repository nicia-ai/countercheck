# nvidia/nemotron-3.5-decision-8b: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `nvidia/nemotron-3.5-decision-8b-20261208`. Completed-call latency p50 / p95: 129 / 219 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 94.6 | 58.9 | 88.1 | 0.862 | 0.899 | 19 | 0 |
| scifact | 90.9 | 41.7 | 71.1 | 0.946 | 0.975 | 0 | 0 |
| contractnli | 100.0 | 46.7 | 84.3 | 0.964 | 0.984 | 1 | 0 |
| mnli | 98.1 | 75.0 | 78.7 | 0.934 | 0.968 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
