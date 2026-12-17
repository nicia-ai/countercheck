# upstage/solar-decide: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 592 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `upstage/solar-decide-20260928`. Completed-call latency p50 / p95: 727 / 2881 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 93.8 | 21.1 | 66.7 | 0.666 | 0.750 | 19 | 76 |
| scifact | 93.3 | 19.7 | 85.2 | 0.610 | 0.713 | 18 | 54 |
| contractnli | 100.0 | 26.9 | 70.5 | 0.638 | 0.738 | 6 | 62 |
| mnli | 100.0 | 19.4 | 86.5 | 0.661 | 0.743 | 16 | 50 |
| findver | 100.0 | 38.6 | 36.8 | 0.971 | 0.938 | 4 | 46 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
