# drex-max-v2: archive-880 measurement

Measured 2026-12-14 through the `nace` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `drex-max-v2`. Completed-call latency p50 / p95: 293 / 436 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 97.1 | 46.5 | 79.1 | 0.883 | 0.910 | 6 | 0 |
| scifact | 92.3 | 33.8 | 43.8 | 0.907 | 0.941 | 0 | 0 |
| contractnli | 100.0 | 46.2 | 49.7 | 0.862 | 0.957 | 0 | 0 |
| mnli | 97.9 | 68.7 | 63.9 | 0.975 | 0.987 | 1 | 0 |
| findver | 100.0 | 88.6 | 78.9 | 0.983 | 0.969 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
