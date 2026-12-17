# Decision-model viability screen

Status: post-hoc analysis of committed observations. No new model calls. This narrows where evaluation effort goes; it changes no API catalog entry, default, prompt or threshold and qualifies no model for production.

## Rule

- **Quality:** paired source-group bootstrap of macro average precision across the cohort scorecards; the challenger interval must exclude zero and the candidate may not be significantly better on any scorecard.
- **Screened out:** quality-dominated in every shared cohort (at least 2) by a challenger whose successful p95 latency is no higher in each.
- **Deprioritized:** quality-dominated in every shared cohort without a consistent latency advantage, but unreplicated or with inconsistent latency ordering.
- **Viable:** not dominated, or consistently faster than every model that dominates it on quality.

Average precision ranks native contradictions by the raw contradiction score, so it does not depend on the shared 0.8/0.2 cutoff. It still depends on the shared `balanced-v1` prompt and on native labels that differ from the service contract. Latency is one sequential pass per route and varied severalfold between cohorts; it is used only as an ordering. The rule was written after these results were visible.

## Result

| Model | Status | archive-880: macro AP / p95 ms / errors | validation-688: macro AP / p95 ms / errors | Dominated by |
| --- | --- | ---: | ---: | --- |
| `baseten/groundhog-1` | viable | 0.911 / 282 / 0 | 0.945 / 286 / 0 | — |
| `baseten/mammoth-1` | viable | 0.924 / 435 / 0 | 0.943 / 298 / 0 | — |
| `clef-2` | viable | 0.924 / 323 / 0 | 0.953 / 297 / 0 | — |
| `drex-max-finance` | viable | 0.926 / 305 / 5 | 0.958 / 314 / 1 | — |
| `drex-max-v1.1` | viable | 0.918 / 332 / 1 | — | — |
| `drex-max-v1.2` | viable | 0.922 / 409 / 1 | 0.949 / 392 / 0 | — |
| `drex-max-v2` | viable | 0.922 / 436 / 0 | 0.949 / 341 / 1 | — |
| `fastino/GLiDE` | viable | 0.934 / 242 / 1 | 0.947 / 2129 / 75 ⚠ | — |
| `google/gemini-decision-2` | viable | 0.901 / 258 / 0 | 0.922 / 212 / 1 | — |
| `heygen/heygen-decision-1` | viable | 0.926 / 802 / 0 | 0.954 / 513 / 0 | — |
| `heygen/heygen-decision-1-turbo` | viable | 0.937 / 901 / 0 | 0.960 / 845 / 0 | — |
| `jev-1.14.0` | viable | 0.883 / 107 / 0 | 0.918 / 180 / 0 | — |
| `jev-1.16.0` | viable | 0.880 / 73 / 0 | 0.895 / 70 / 0 | — |
| `liquid/d1.3` | viable | 0.926 / 320 / 1 | 0.930 / 351 / 0 | — |
| `liquid/d1.3-ultra` | viable | 0.929 / 285 / 0 | 0.956 / 302 / 0 | — |
| `morph/reflex` | viable | 0.894 / 283 / 0 | 0.938 / 254 / 0 | — |
| `nvidia/nemotron-3.5-decision-8b` | viable | 0.890 / 269 / 0 | 0.927 / 219 / 0 | — |
| `perplexity/pplx-decider-v1.2` | viable | 0.925 / 865 / 3 | 0.950 / 688 / 0 | — |
| `perplexity/pplx-decider-v1.3:free` | viable | 0.922 / 416 / 1 | 0.939 / 904 / 0 | — |
| `baseten/elephant-1` | deprioritized | 0.911 / 330 / 0 | 0.926 / 269 / 0 | `fastino/GLiDE` |
| `clef-omni` | deprioritized | 0.885 / 694 / 1 | 0.911 / 146 / 0 | `baseten/mammoth-1`, `clef-2`, `drex-max-finance`, `drex-max-v1.1`, `drex-max-v1.2`, `drex-max-v2`, `fastino/GLiDE`, `liquid/d1.3-ultra`, `perplexity/pplx-decider-v1.3:free` |
| `drex-max` | deprioritized | 0.908 / 199 / 1 | 0.940 / 1515 / 3 | `drex-max-finance` |
| `drex-v1.5` | deprioritized | 0.871 / 249 / 0 | — | `drex-max`, `fastino/GLiDE`, `subq-snap-1.3` |
| `drex-v2.0` | deprioritized | 0.869 / 288 / 2 | — | `baseten/groundhog-1`, `drex-max`, `fastino/GLiDE`, `google/gemini-decision-2`, `liquid/d1.3-ultra`, `perplexity/pplx-decider-flash-v1.3:free`, `subq-snap-1.3` |
| `perplexity/pplx-decider-flash-v1.2` | deprioritized | 0.886 / 258 / 2 | 0.909 / 240 / 0 | `drex-max`, `fastino/GLiDE` |
| `perplexity/pplx-decider-flash-v1.3:free` | deprioritized | 0.899 / 256 / 1 | 0.905 / 347 / 0 | `baseten/mammoth-1`, `clef-2`, `drex-max-finance`, `drex-max-v2`, `fastino/GLiDE`, `liquid/d1.3-ultra` |
| `subq-snap-1.3` | deprioritized | 0.916 / 247 / 0 | 0.932 / 235 / 0 | `fastino/GLiDE` |
| `baseten/joey-1` | screened out | 0.756 / 276 / 0 | 0.716 / 267 / 0 | `google/gemini-decision-2`, `jev-1.14.0`, `jev-1.16.0`, `nvidia/nemotron-3.5-decision-8b`, `perplexity/pplx-decider-flash-v1.2`, `subq-snap-1.3` |
| `clef` | screened out | 0.866 / 787 / 1 | 0.896 / 579 / 0 | `baseten/elephant-1`, `baseten/groundhog-1`, `baseten/mammoth-1`, `clef-2`, `drex-max-finance`, `drex-max-v1.2`, `drex-max-v2`, `liquid/d1.3`, `liquid/d1.3-ultra`, `morph/reflex`, `subq-snap-1.3` |
| `clef-flash` | screened out | 0.848 / 261 / 0 | 0.880 / 520 / 0 | `subq-snap-1.3` |
| `google/gemini-decision-1` | screened out | 0.894 / 541 / 1 | 0.918 / 509 / 1 | `clef-2`, `drex-max-finance`, `liquid/d1.3-ultra` |
| `gpt-6-luna` | screened out | 0.795 / 534 / 2 | 0.797 / 412 / 0 | `baseten/elephant-1`, `baseten/groundhog-1`, `baseten/mammoth-1`, `clef-2`, `drex-max-finance`, `drex-max-v1.2`, `drex-max-v2`, `google/gemini-decision-2`, `jev-1.14.0`, `jev-1.16.0`, `liquid/d1.2`, `liquid/d1.3`, `liquid/d1.3-ultra`, `microsoft/microsoft-decision-1.1`, `morph/reflex`, `nvidia/nemotron-3.5-decision-8b`, `perplexity/pplx-decider-flash-v1.2`, `perplexity/pplx-decider-flash-v1.3:free`, `respan/span-02`, `subq-snap-1.3` |
| `liquid/d1.2` | screened out | 0.887 / 467 / 0 | 0.919 / 392 / 0 | `baseten/mammoth-1`, `clef-2`, `drex-max-finance`, `drex-max-v1.2`, `drex-max-v2`, `liquid/d1.3-ultra` |
| `liquid/d1.2-ultra` | screened out | 0.891 / 384 / 0 | 0.913 / 1153 / 0 | `drex-max-finance`, `liquid/d1.3-ultra` |
| `microsoft/microsoft-decision-1` | screened out | 0.852 / 403 / 0 | 0.842 / 334 / 0 | `baseten/elephant-1`, `baseten/groundhog-1`, `clef-2`, `drex-max-finance`, `liquid/d1.3-ultra`, `morph/reflex`, `nvidia/nemotron-3.5-decision-8b`, `perplexity/pplx-decider-flash-v1.2`, `subq-snap-1.3` |
| `microsoft/microsoft-decision-1.1` | screened out | 0.870 / 313 / 0 | 0.875 / 320 / 4 | `baseten/groundhog-1`, `drex-max-finance`, `liquid/d1.3-ultra`, `subq-snap-1.3` |
| `respan/span-02` | screened out | 0.895 / 338 / 2 | 0.913 / 377 / 2 | `clef-2`, `drex-max-finance`, `liquid/d1.3-ultra` |
| `upstage/solar-decide` | screened out | 0.709 / 2881 / 288 ⚠ | 0.636 / 2666 / 186 ⚠ | `baseten/elephant-1`, `baseten/groundhog-1`, `baseten/mammoth-1`, `clef`, `clef-2`, `clef-omni`, `drex-max`, `drex-max-finance`, `drex-max-v1.2`, `drex-max-v2`, `fastino/GLiDE`, `google/gemini-decision-1`, `google/gemini-decision-2`, `gpt-6-luna`, `heygen/heygen-decision-1`, `heygen/heygen-decision-1-turbo`, `jev-1.14.0`, `jev-1.16.0`, `liquid/d1.2`, `liquid/d1.2-ultra`, `liquid/d1.3`, `liquid/d1.3-ultra`, `microsoft/microsoft-decision-1`, `microsoft/microsoft-decision-1.1`, `morph/reflex`, `nvidia/nemotron-3.5-decision-8b`, `perplexity/pplx-decider-flash-v1.2`, `perplexity/pplx-decider-flash-v1.3:free`, `perplexity/pplx-decider-v1.2`, `perplexity/pplx-decider-v1.3:free`, `respan/span-02`, `subq-snap-1.3` |
| `upstage/solar-decide-flash` | screened out | 0.669 / 971 / 12 | 0.630 / 1191 / 9 | `baseten/elephant-1`, `baseten/groundhog-1`, `baseten/mammoth-1`, `clef`, `clef-2`, `clef-flash`, `clef-omni`, `drex-max-finance`, `drex-max-v1.2`, `drex-max-v2`, `google/gemini-decision-1`, `google/gemini-decision-2`, `gpt-6-luna`, `heygen/heygen-decision-1`, `heygen/heygen-decision-1-turbo`, `jev-1.14.0`, `jev-1.16.0`, `liquid/d1.2`, `liquid/d1.2-ultra`, `liquid/d1.3`, `liquid/d1.3-ultra`, `microsoft/microsoft-decision-1`, `microsoft/microsoft-decision-1.1`, `morph/reflex`, `nvidia/nemotron-3.5-decision-8b`, `perplexity/pplx-decider-flash-v1.2`, `perplexity/pplx-decider-flash-v1.3:free`, `perplexity/pplx-decider-v1.2`, `perplexity/pplx-decider-v1.3:free`, `respan/span-02`, `subq-snap-1.3` |

⚠ marks an error rate of at least 2% in that cohort. Errors are excluded from average precision and reported here instead, so a reliability problem is not mistaken for a ranking problem.

## Re-measuring or adding a model

A status describes the measured model version under the current prompt, not the vendor. To add a model or revisit a status: measure it on a cohort's frozen inputs with `pnpm eval:measure`, archive the run with `scripts/archive-measurement.py`, append the archive's redacted observations to the cohort's `sources` in `eval/model-screen.json`, and write a new dated screen with `python3 -B scripts/screen-models.py --out NEW_ARCHIVE`. A later source replaces the same model ID; a new version under a new ID is screened beside the old one. A model measured on one cohort can be deprioritized but not screened out. Each screen keeps its own `cohorts.json`, so earlier screens remain verifiable.

Verify this archive offline with `python3 -B scripts/screen-models.py --verify` followed by its directory.
