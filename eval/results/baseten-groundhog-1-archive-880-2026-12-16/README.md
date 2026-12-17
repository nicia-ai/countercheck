# baseten/groundhog-1: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/groundhog-1-20261120`. Completed-call latency p50 / p95: 184 / 282 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 91.4 | 45.1 | 82.9 | 0.854 | 0.903 | 13 | 0 |
| scifact | 95.2 | 56.3 | 78.1 | 0.915 | 0.951 | 1 | 0 |
| contractnli | 86.7 | 50.0 | 80.3 | 0.840 | 0.967 | 0 | 0 |
| mnli | 100.0 | 73.1 | 75.9 | 0.980 | 0.989 | 1 | 0 |
| findver | 97.1 | 77.3 | 81.6 | 0.967 | 0.948 | 3 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
