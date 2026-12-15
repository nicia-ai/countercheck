# subq-snap-1.3: validation-688 measurement

Measured 2026-12-15 through the `subq` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `subq-snap-1.3`. Completed-call latency p50 / p95: 180 / 235 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 98.3 | 63.3 | 85.7 | 0.927 | 0.956 | 10 | 0 |
| scifact | 85.7 | 25.0 | 57.8 | 0.919 | 0.964 | 0 | 0 |
| contractnli | 95.0 | 63.3 | 80.3 | 0.945 | 0.987 | 0 | 0 |
| mnli | 95.6 | 63.2 | 75.7 | 0.936 | 0.972 | 1 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
