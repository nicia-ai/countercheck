# liquid/d1.3-ultra: validation-688 measurement

Measured 2026-12-15 through the `openrouter-candidate` evaluation backend: **688 observations**, 688 completed, one sequential pass, shipped `balanced-v1` prompt and thresholds, no retries or fallback. Reported model identities: `liquid/d1.3-ultra-20261130`. Completed-call latency p50 / p95: 194 / 302 ms.

Evaluation only. Native dataset labels, not human-adjudicated service-contract labels; public development data; not contemporaneous with the cohort's earlier measurements, so latency is not directly comparable. This archive adds no model to the API catalog. Nicia has no commercial relationship with any evaluated model provider.

| Scorecard | Precision | Recall | Clear-negative coverage | Average precision | AUROC | False clears | Errors |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| vitaminc | 97.9 | 52.2 | 74.4 | 0.889 | 0.923 | 12 | 0 |
| scifact | 100.0 | 25.0 | 51.1 | 0.984 | 0.991 | 0 | 0 |
| contractnli | 100.0 | 73.3 | 84.3 | 0.981 | 0.994 | 1 | 0 |
| mnli | 97.3 | 52.9 | 55.1 | 0.969 | 0.983 | 0 | 0 |

Precision, recall and coverage are percentages at the shared 0.8/0.2 cutoff; errors and uncertainty stay in their denominators. Ranking metrics use completed calls only.

Verify offline with `python3 -B scripts/archive-measurement.py --verify` followed by this directory.
