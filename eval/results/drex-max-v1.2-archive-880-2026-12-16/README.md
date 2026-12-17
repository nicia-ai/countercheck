# drex-max-v1.2: archive-880 measurement

Measured 2026-12-17 through the `nace` evaluation backend: **880 observations**, 879 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `drex-max-v1.2`. Completed-call latency p50 / p95: 262 / 409 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.9 | 43.7 | 76.7 | 0.887 | 0.910 | 3 | 1 |
| scifact | 92.3 | 33.8 | 26.6 | 0.897 | 0.930 | 0 | 0 |
| contractnli | 100.0 | 34.6 | 38.7 | 0.869 | 0.962 | 0 | 0 |
| mnli | 100.0 | 62.7 | 57.1 | 0.974 | 0.986 | 0 | 0 |
| findver | 100.0 | 86.4 | 73.7 | 0.984 | 0.971 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
