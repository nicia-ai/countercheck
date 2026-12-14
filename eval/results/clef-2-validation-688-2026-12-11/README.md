# clef-2: validation-688 measurement

Measured 2026-12-11 through the `workers-ai-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `clef-2`. Completed-call latency p50 / p95: 183 / 297 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 98.1 | 58.9 | 76.8 | 0.905 | 0.928 | 12 | 0 |
| scifact | 100.0 | 41.7 | 57.8 | 0.977 | 0.987 | 1 | 0 |
| contractnli | 100.0 | 56.7 | 94.5 | 0.985 | 0.995 | 2 | 0 |
| mnli | 98.1 | 76.5 | 71.3 | 0.947 | 0.982 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
