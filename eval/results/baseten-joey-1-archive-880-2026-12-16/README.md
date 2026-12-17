# baseten/joey-1: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/joey-1-20261029`. Completed-call latency p50 / p95: 187 / 276 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 100.0 | 2.8 | 12.4 | 0.650 | 0.714 | 0 | 0 |
| scifact | 100.0 | 4.2 | 3.1 | 0.633 | 0.655 | 0 | 0 |
| contractnli | 100.0 | 3.8 | 3.5 | 0.866 | 0.957 | 0 | 0 |
| mnli | 100.0 | 1.5 | 5.3 | 0.730 | 0.788 | 0 | 0 |
| findver | 100.0 | 2.3 | 5.3 | 0.903 | 0.882 | 0 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
