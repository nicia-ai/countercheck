# morph/reflex: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `morph/reflex-20261103`. Completed-call latency p50 / p95: 177 / 283 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 90.2 | 52.1 | 75.2 | 0.846 | 0.891 | 7 | 0 |
| scifact | 93.8 | 42.3 | 33.6 | 0.890 | 0.938 | 0 | 0 |
| contractnli | 92.9 | 50.0 | 58.4 | 0.786 | 0.931 | 0 | 0 |
| mnli | 98.1 | 76.1 | 65.4 | 0.972 | 0.985 | 2 | 0 |
| findver | 100.0 | 75.0 | 71.1 | 0.977 | 0.961 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
