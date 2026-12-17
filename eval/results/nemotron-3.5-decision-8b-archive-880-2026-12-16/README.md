# nvidia/nemotron-3.5-decision-8b: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `nvidia/nemotron-3.5-decision-8b-20261208`. Completed-call latency p50 / p95: 140 / 269 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 82.2 | 52.1 | 81.4 | 0.796 | 0.877 | 16 | 0 |
| scifact | 92.9 | 54.9 | 73.4 | 0.922 | 0.961 | 5 | 0 |
| contractnli | 78.6 | 42.3 | 74.0 | 0.809 | 0.961 | 1 | 0 |
| mnli | 94.3 | 74.6 | 83.5 | 0.947 | 0.970 | 5 | 0 |
| findver | 97.4 | 84.1 | 94.7 | 0.975 | 0.954 | 3 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
