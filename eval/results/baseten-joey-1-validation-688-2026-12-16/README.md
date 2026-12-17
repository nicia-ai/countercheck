# baseten/joey-1: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/joey-1-20261029`. Completed-call latency p50 / p95: 180 / 267 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 100.0 | 5.6 | 16.1 | 0.700 | 0.746 | 0 | 0 |
| scifact | 100.0 | 4.2 | 4.4 | 0.586 | 0.686 | 0 | 0 |
| contractnli | 100.0 | 6.7 | 3.1 | 0.857 | 0.942 | 0 | 0 |
| mnli | 100.0 | 4.4 | 2.9 | 0.719 | 0.762 | 0 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
