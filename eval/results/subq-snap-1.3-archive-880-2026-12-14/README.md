# subq-snap-1.3: archive-880 measurement

Measured 2026-12-15 through the `subq` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `subq-snap-1.3`. Completed-call latency p50 / p95: 184 / 247 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 94.6 | 49.3 | 81.4 | 0.887 | 0.927 | 8 | 0 |
| scifact | 93.1 | 38.0 | 68.8 | 0.883 | 0.931 | 6 | 0 |
| contractnli | 93.8 | 57.7 | 72.3 | 0.869 | 0.964 | 1 | 0 |
| mnli | 95.7 | 65.7 | 85.0 | 0.958 | 0.974 | 1 | 0 |
| findver | 100.0 | 90.9 | 76.3 | 0.985 | 0.972 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
