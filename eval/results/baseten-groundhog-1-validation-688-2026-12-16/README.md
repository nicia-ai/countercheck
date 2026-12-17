# baseten/groundhog-1: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/groundhog-1-20261120`. Completed-call latency p50 / p95: 183 / 286 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.1 | 54.4 | 84.5 | 0.889 | 0.901 | 16 | 0 |
| scifact | 100.0 | 58.3 | 73.3 | 0.961 | 0.977 | 0 | 0 |
| contractnli | 100.0 | 56.7 | 92.1 | 0.970 | 0.992 | 1 | 0 |
| mnli | 97.8 | 64.7 | 69.1 | 0.961 | 0.980 | 1 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
