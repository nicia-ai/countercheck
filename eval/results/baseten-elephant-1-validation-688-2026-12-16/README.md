# baseten/elephant-1: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/elephant-1-20261021`. Completed-call latency p50 / p95: 185 / 269 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 95.7 | 48.9 | 76.8 | 0.866 | 0.870 | 16 | 0 |
| scifact | 100.0 | 29.2 | 60.0 | 0.927 | 0.961 | 0 | 0 |
| contractnli | 100.0 | 73.3 | 85.8 | 0.971 | 0.989 | 1 | 0 |
| mnli | 96.0 | 70.6 | 61.8 | 0.941 | 0.957 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
