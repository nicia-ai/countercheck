# google/gemini-decision-2: archive-880 measurement

Measured 2026-12-16 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `google/gemini-decision-2-20261215`. Completed-call latency p50 / p95: 156 / 258 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 93.8 | 21.1 | 79.8 | 0.813 | 0.868 | 17 | 0 |
| scifact | 93.9 | 43.7 | 69.5 | 0.947 | 0.974 | 3 | 0 |
| contractnli | 78.9 | 57.7 | 67.1 | 0.817 | 0.961 | 1 | 0 |
| mnli | 100.0 | 49.3 | 72.9 | 0.946 | 0.959 | 2 | 0 |
| findver | 95.3 | 93.2 | 63.2 | 0.982 | 0.974 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
