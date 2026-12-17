# baseten/elephant-1: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/elephant-1-20261021`. Completed-call latency p50 / p95: 189 / 330 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 94.1 | 45.1 | 72.9 | 0.820 | 0.856 | 11 | 0 |
| scifact | 93.9 | 43.7 | 57.0 | 0.895 | 0.953 | 2 | 0 |
| contractnli | 84.2 | 61.5 | 72.3 | 0.908 | 0.979 | 0 | 0 |
| mnli | 100.0 | 71.6 | 77.4 | 0.960 | 0.972 | 2 | 0 |
| findver | 100.0 | 75.0 | 47.4 | 0.972 | 0.947 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
