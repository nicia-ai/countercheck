# baseten/mammoth-1: archive-880 measurement

Measured 2026-12-17 through the `openrouter-candidate` evaluation backend: **880 observations**, 880 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `baseten/mammoth-1-20261021`. Completed-call latency p50 / p95: 207 / 435 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 88.2 | 42.3 | 80.6 | 0.845 | 0.885 | 11 | 0 |
| scifact | 96.8 | 42.3 | 62.5 | 0.941 | 0.975 | 3 | 0 |
| contractnli | 100.0 | 53.8 | 70.5 | 0.902 | 0.977 | 0 | 0 |
| mnli | 100.0 | 65.7 | 73.7 | 0.951 | 0.966 | 2 | 0 |
| findver | 97.7 | 95.5 | 65.8 | 0.979 | 0.958 | 2 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
