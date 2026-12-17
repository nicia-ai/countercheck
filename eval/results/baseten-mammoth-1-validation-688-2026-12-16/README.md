# baseten/mammoth-1: validation-688 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/mammoth-1-20261021`. Completed-call latency p50 / p95: 204 / 298 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 96.0 | 53.3 | 77.4 | 0.893 | 0.919 | 9 | 0 |
| scifact | 100.0 | 20.8 | 53.3 | 0.983 | 0.991 | 0 | 0 |
| contractnli | 100.0 | 63.3 | 81.1 | 0.950 | 0.979 | 1 | 0 |
| mnli | 97.7 | 63.2 | 63.2 | 0.945 | 0.964 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
