# Jev 1.16: check your thresholds before you upgrade

December 16, 2026

TypeSafe released Jev 1.16. We ran it against Jev 1.14 the same day on two evaluations we maintain: contradiction detection ([Countercheck](https://github.com/nicia-ai/countercheck), 1,568 labeled pairs) and knowledge-base write admission ([admission-decision-eval](https://github.com/nicia-ai/admission-decision-eval), 85 labeled cases, seven passes).

**Short version: 1.16 has lower tail latency and clears more harmless inputs, but at the same probability thresholds it also confidently clears things that 1.14 flags. It is not a drop-in replacement if you act on its probabilities.**

## Contradiction detection

Same pairs, same prompt, same day. A pair is called a contradiction at P(contradiction) ≥ 0.8 and cleared at ≤ 0.2; anything between is uncertain. There are two disjoint cohorts, so every result has a replication.

|                                 | 880 pairs: 1.14 | 880 pairs: 1.16 | 688 pairs: 1.14 | 688 pairs: 1.16 |
| ------------------------------- | --------------: | --------------: | --------------: | --------------: |
| **Real contradictions cleared** |       **20.1%** |       **28.0%** |       **18.9%** |       **28.3%** |
| Non-contradictions cleared      |           91.3% |           95.0% |           93.7% |           97.9% |
| Recall at 0.8                   |           54.1% |           54.1% |           48.6% |           52.8% |
| Precision at 0.8                |           95.6% |           95.0% |           98.1% |           98.2% |
| Macro average precision         |           0.881 |           0.880 |           0.918 |           0.895 |
| p95 latency                     |          183 ms |           73 ms |           98 ms |           70 ms |
| Failed calls                    |               0 |               0 |               0 |               0 |

The increase in cleared contradictions is +7.9 percentage points (paired source-group bootstrap, 95% CI [3.7, 12.4]) on the first cohort and +9.4 points [4.7, 14.4] on the second. Ranking quality is tied on the first cohort (−0.001 [−0.030, 0.019]) and slightly lower on the second (−0.023 [−0.050, −0.002]).

## Most of this is a shift in the scores

1.16 puts lower contradiction probabilities on many pairs. If the clear threshold is lowered until 1.16 clears no more non-contradictions than 1.14 does (about 0.06 on the first cohort and 0.04 on the second), it clears 21.5% and 21.2% of real contradictions, against 20.1% and 18.9% for 1.14. That is most of the gap.

We chose those cutoffs after seeing these results, so they show the shape of the change and are **not recommended values**. Fit your own on your own data.

## Knowledge-base write admission

A second task with a different prompt: each request asks whether an incoming record contradicts or restates each of 5 to 9 accepted records. A write is admitted automatically only if both probabilities are under 0.2. The two versions ran interleaved in one session, 595 calls each.

|                                |    Jev 1.14 |     Jev 1.16 |
| ------------------------------ | ----------: | -----------: |
| Contradicting writes admitted  |     0 / 231 |      0 / 231 |
| **Restating writes admitted**  | **6 / 161** | **20 / 161** |
| Harmless writes sent to review |     0 / 203 |      7 / 203 |
| Passes meeting every gate      |      7 of 7 |       1 of 7 |
| p50 / p95 latency              | 58 / 105 ms |   64 / 78 ms |
| Failed calls                   |           0 |            0 |

Both versions caught every contradiction here. The difference is restatements, in particular writes that combine facts from two existing records: on one HR case, 1.14 scored the restatement 0.65–0.93 across the seven passes and 1.16 scored it 0.02–0.08. The seven needless reviews are one typo-fix case, repeated in every pass.

## If you are upgrading

- Pin `jev-1.16.0` rather than `jev-preview`, so the model cannot change under your evaluation.
- Re-check any threshold below which you take an action automatically. That is where we saw the change.
- Look at your false negatives specifically. Precision, recall at 0.8 and average precision would not have told you about this on their own.

## Limits

These are two tasks, ours, with prompts and thresholds originally developed against earlier Jev versions, which may favor 1.14. Contradiction results use public datasets' native labels and one pass per version. The admission set is 85 synthetic cases, so repeated passes are not independent examples. Latency is from one location on one afternoon; on the contradiction cohorts the two versions ran sequentially, not interleaved. We did not tune a prompt for 1.16. Nicia has no commercial relationship with TypeSafe or any other evaluated model provider.

## Reproduce

Every per-pair score is committed. Claim and evidence text is redacted from the contradiction archives.

- Jev 1.16: [880 pairs](../../eval/results/jev-1.16.0-archive-880-2026-12-16/), [688 pairs](../../eval/results/jev-1.16.0-validation-688-2026-12-16/)
- Jev 1.14, same-day control: [880 pairs](../../eval/results/jev-1.14.0-control-archive-880-2026-12-16/), [688 pairs](../../eval/results/jev-1.14.0-control-validation-688-2026-12-16/)
- Admission runs: [admission-decision-eval/results](https://github.com/nicia-ai/admission-decision-eval/tree/main/results), directories `jev-1.16-2026-12-16-*`

```sh
python3 -B scripts/archive-measurement.py --verify eval/results/jev-1.16.0-archive-880-2026-12-16
```
