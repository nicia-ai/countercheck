# respan/span-02: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 686 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `respan/span-02-20261015`. Completed-call latency p50 / p95: 256 / 377 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 97.8 | 50.0 | 79.8 | 0.818 | 0.837 | 22 | 1 |
| scifact | 92.3 | 50.0 | 80.0 | 0.910 | 0.944 | 0 | 0 |
| contractnli | 100.0 | 66.7 | 91.3 | 0.976 | 0.994 | 1 | 1 |
| mnli | 97.4 | 55.9 | 76.5 | 0.948 | 0.964 | 3 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
