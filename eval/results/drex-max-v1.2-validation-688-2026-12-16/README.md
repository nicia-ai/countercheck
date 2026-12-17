# drex-max-v1.2: validation-688 measurement

Measured 2026-12-17 through the `nace` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `drex-max-v1.2`. Completed-call latency p50 / p95: 255 / 392 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 98.2 | 61.1 | 75.0 | 0.945 | 0.971 | 4 | 0 |
| scifact | 100.0 | 20.8 | 22.2 | 0.963 | 0.982 | 0 | 0 |
| contractnli | 100.0 | 36.7 | 39.4 | 0.938 | 0.978 | 0 | 0 |
| mnli | 97.4 | 54.4 | 52.2 | 0.950 | 0.967 | 1 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
