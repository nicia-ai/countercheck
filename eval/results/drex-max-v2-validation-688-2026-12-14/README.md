# drex-max-v2: validation-688 measurement

Measured 2026-12-15 through the `nace` evaluation backend: **688 observations**, 687 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `drex-max-v2`. Completed-call latency p50 / p95: 272 / 341 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 98.3 | 63.3 | 80.4 | 0.948 | 0.969 | 4 | 1 |
| scifact | 100.0 | 20.8 | 35.6 | 0.961 | 0.983 | 0 | 0 |
| contractnli | 100.0 | 40.0 | 61.4 | 0.934 | 0.982 | 0 | 0 |
| mnli | 97.6 | 58.8 | 55.1 | 0.952 | 0.970 | 1 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
