# upstage/solar-decide-flash: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 868 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `upstage/solar-decide-flash-20261008`. Completed-call latency p50 / p95: 499 / 971 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 77.8 | 9.9 | 22.5 | 0.506 | 0.590 | 8 | 1 |
| scifact | 100.0 | 2.8 | 86.7 | 0.698 | 0.775 | 25 | 4 |
| contractnli | — | 0.0 | 75.7 | 0.694 | 0.881 | 5 | 2 |
| mnli | 100.0 | 1.5 | 85.7 | 0.701 | 0.788 | 21 | 4 |
| findver | — | 0.0 | 21.1 | 0.748 | 0.653 | 7 | 1 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
