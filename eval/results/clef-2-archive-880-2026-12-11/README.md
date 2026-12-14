# clef-2: archive-880 measurement

Measured 2026-12-11 through the `workers-ai-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `clef-2`. Completed-call latency p50 / p95: 197 / 323 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 83.3 | 49.3 | 73.6 | 0.820 | 0.877 | 11 | 0 |
| scifact | 91.7 | 46.5 | 56.2 | 0.930 | 0.965 | 2 | 0 |
| contractnli | 100.0 | 61.5 | 90.2 | 0.939 | 0.990 | 1 | 0 |
| mnli | 94.5 | 77.6 | 75.9 | 0.966 | 0.979 | 3 | 0 |
| findver | 100.0 | 52.3 | 60.5 | 0.963 | 0.942 | 6 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
