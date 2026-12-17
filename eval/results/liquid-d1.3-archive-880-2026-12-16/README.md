# liquid/d1.3: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 879 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `liquid/d1.3-20261210`. Completed-call latency p50 / p95: 205 / 320 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 100.0 | 33.8 | 78.3 | 0.861 | 0.901 | 12 | 0 |
| scifact | 96.0 | 33.8 | 52.3 | 0.943 | 0.975 | 0 | 0 |
| contractnli | 100.0 | 53.8 | 65.9 | 0.913 | 0.980 | 0 | 0 |
| mnli | 96.8 | 44.8 | 63.9 | 0.933 | 0.957 | 0 | 0 |
| findver | 100.0 | 79.5 | 76.3 | 0.981 | 0.969 | 2 | 1 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
