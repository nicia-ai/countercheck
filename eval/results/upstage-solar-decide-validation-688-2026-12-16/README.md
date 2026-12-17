# upstage/solar-decide: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 502 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `upstage/solar-decide-20260928`. Completed-call latency p50 / p95: 747 / 2666 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.3 | 28.9 | 84.5 | 0.749 | 0.821 | 28 | 59 |
| scifact | 100.0 | 8.3 | 77.8 | 0.449 | 0.650 | 5 | 26 |
| contractnli | 90.0 | 30.0 | 78.7 | 0.666 | 0.791 | 9 | 37 |
| mnli | 100.0 | 19.1 | 79.4 | 0.679 | 0.759 | 15 | 64 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
