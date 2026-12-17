# upstage/solar-decide-flash: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 679 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `upstage/solar-decide-flash-20261008`. Completed-call latency p50 / p95: 498 / 1191 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 100.0 | 4.4 | 51.8 | 0.558 | 0.654 | 25 | 2 |
| scifact | 100.0 | 4.2 | 73.3 | 0.586 | 0.739 | 7 | 1 |
| contractnli | — | 0.0 | 84.3 | 0.707 | 0.839 | 12 | 4 |
| mnli | — | 0.0 | 72.8 | 0.668 | 0.767 | 22 | 2 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
