#!/usr/bin/env python3
"""Write the results tables in README.md and EVALUATION.md from a published model screen.

Usage: python3 -B scripts/results-tables.py eval/results/model-screen-YYYY-MM-DD
Run `pnpm format` afterwards to align the Markdown tables.
"""
import argparse
import gzip
import json
from pathlib import Path
import re
import runpy

ROOT = Path(__file__).resolve().parents[1]
METRICS_HELPER = Path('eval/results/business-2026-11-04/metrics.py')
REGISTRY = Path('eval/models.json')
README = Path('README.md')
EVALUATION = Path('EVALUATION.md')
ARCHIVE_COHORT = 'archive-880'
VALIDATION_COHORT = 'validation-688'
STATUS_LABELS = {'viable': 'Viable', 'deprioritized': 'Deprioritized', 'screened_out': 'Screened out'}
STATUS_ORDER = tuple(STATUS_LABELS)
API_BACKEND = 'hosted'
README_STATUSES = ('current', 'held')
NAME_OVERRIDES = {'fastino/GLiDE': 'GLiDE 27B'}
VENDORS = (
    ('jev-', 'TypeSafe'), ('clef', 'Cloudflare'), ('gpt-', 'OpenAI'), ('microsoft/', 'Microsoft'),
    ('perplexity/', 'Perplexity'), ('google/', 'Google'), ('liquid/', 'Liquid'), ('baseten/', 'Baseten'),
    ('drex-', 'Nace'), ('subq-', 'SubQ'), ('fastino/', 'Fastino'), ('nvidia/', 'NVIDIA'),
    ('upstage/', 'Upstage'), ('heygen/', 'HeyGen'), ('morph/', 'Morph'), ('respan/', 'Respan'),
    ('antdigital/', 'Ant Digital'),
)
DOMAINS = (
    ('vitaminc', 'Wikipedia'), ('scifact', 'Science'), ('contractnli', 'Contracts'),
    ('mnli', 'Business-adjacent'), ('findver', 'Finance'),
)

metrics = runpy.run_path(str(ROOT / METRICS_HELPER), run_name='table_metrics')['metrics']


class ResultsTableError(ValueError):
    """A table cannot be written from the given screen and documents."""


def vendor(model):
    for prefix, name in VENDORS:
        if model.startswith(prefix):
            return name
    raise ResultsTableError(f'No vendor mapping for {model}')


def archive_rows(cohort):
    """Observations per model and dataset; a later source replaces an earlier one for the same model."""
    observations = {}
    for source in cohort['sources']:
        found = {}
        for line in gzip.decompress((ROOT / source).read_bytes()).splitlines():
            item = json.loads(line)
            if item['dataset'] in cohort['datasets']:
                found.setdefault(item['model'], {}).setdefault(item['dataset'], []).append(item['row'])
        observations.update(found)
    return observations


def scorecard(rows):
    return metrics([row['pair'] for row in rows],
                   {row['pair']['id']: row['prediction'].get('verdict', row['prediction']['status']) for row in rows},
                   {row['pair']['id']: row['prediction']['probabilities']['contradiction']
                    for row in rows if row['prediction']['status'] == 'ok'})


def load(screen):
    analysis = json.loads((screen / 'analysis.json').read_bytes())
    cohorts = {cohort['id']: cohort['models'] for cohort in analysis['cohorts']}
    registry = {entry['id']: entry for entry in json.loads((ROOT / REGISTRY).read_bytes())['models']}
    models = []
    for decision in analysis['decisions']:
        model = decision['model']
        entry = registry[model]
        models.append({
            'id': model, 'name': NAME_OVERRIDES.get(model, entry['name']), 'vendor': vendor(model),
            'status': decision['status'], 'lifecycle': entry['status'], 'api': entry['backend'] == API_BACKEND,
            'archive': cohorts[ARCHIVE_COHORT].get(model), 'validation': cohorts[VALIDATION_COHORT].get(model),
        })
    return sorted(models, key=lambda item: (STATUS_ORDER.index(item['status']), -item['archive']['macro_average_precision']))


def score(cohort):
    return f"{cohort['macro_average_precision']:.3f}" if cohort else '—'


def pair(models_cohorts, render):
    return ' / '.join(render(cohort) if cohort else '—' for cohort in models_cohorts)


def table(header, alignment, rows):
    return '\n'.join(['| ' + ' | '.join(cells) + ' |' for cells in (header, alignment, *rows)])


def readme_table(models):
    shown = sorted((item for item in models if item['lifecycle'] in README_STATUSES),
                   key=lambda item: -item['archive']['macro_average_precision'])
    rows = [(str(rank), item['name'], item['vendor'], f"**{score(item['archive'])}**", score(item['validation']),
             f"{item['archive']['successful_p95_ms']:.0f}", str(item['archive']['errors']), 'Yes' if item['api'] else '')
            for rank, item in enumerate(shown, 1)]
    return table(('#', 'Model', 'Vendor', 'Score, 880 pairs', 'Score, 688 pairs', 'p95 ms', 'Failed calls', 'In the API'),
                 ('--:', '---', '---', '---:', '---:', '---:', '---:', '---'), rows)


def field_table(models):
    rows = []
    for item in models:
        cohorts = (item['archive'], item['validation'])
        rows.append((item['name'], item['vendor'], STATUS_LABELS[item['status']], score(item['archive']), score(item['validation']),
                     pair(cohorts, lambda cohort: f"{cohort['successful_p95_ms']:.0f}"),
                     pair(cohorts, lambda cohort: str(cohort['errors'])), 'Yes' if item['api'] else 'No'))
    return table(('Model', 'Vendor', 'Status', 'Macro AP, 880 pairs', 'Macro AP, 688 validation', 'p95 ms, 880 / 688', 'Errors, 880 / 688', 'In the API'),
                 ('---', '---', '---', '---:', '---:', '---:', '---:', '---'), rows)


def domain_tables(models, observations):
    percent = lambda value: '—' if value is None else f'{100 * value:.1f}'
    operating, ranking = [], []
    for item in models:
        cards = [scorecard(observations[item['id']][dataset]) for dataset, _ in DOMAINS]
        operating.append((item['name'], *(' / '.join(percent(card[key]) for key in ('precision', 'recall', 'clear_negative_coverage')) for card in cards)))
        ranking.append((item['name'], *(f"{item['archive']['average_precision'][dataset]:.3f}" for dataset, _ in DOMAINS)))
    labels = ('Wikipedia (VitaminC)', 'Science (SciFact)', 'Contracts (ContractNLI)', 'Business-adjacent (MultiNLI)', 'Finance (FinDVer)')
    alignment = ('---', *('---:' for _ in DOMAINS))
    return (table(('Model', *labels), alignment, operating),
            table(('Model', *(label for _, label in DOMAINS)), alignment, ranking))


def replace(path, name, content):
    start, end = f'<!-- {name}:start -->', f'<!-- {name}:end -->'
    text = (ROOT / path).read_text()
    pattern = re.compile(re.escape(start) + '.*?' + re.escape(end), re.DOTALL)
    updated, count = pattern.subn(lambda _: f'{start}\n\n{content}\n\n{end}', text)
    if count != 1:
        raise ResultsTableError(f'{path} needs exactly one {start} … {end} block')
    (ROOT / path).write_text(updated)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('screen', type=Path)
    screen = parser.parse_args().screen
    models = load(screen)
    cohorts = json.loads((screen / 'cohorts.json').read_bytes())['cohorts']
    archive = next(cohort for cohort in cohorts if cohort['id'] == ARCHIVE_COHORT)
    operating, ranking = domain_tables(models, archive_rows(archive))
    replace(README, 'results', readme_table(models))
    replace(EVALUATION, 'field', field_table(models))
    replace(EVALUATION, 'domains', operating)
    replace(EVALUATION, 'domain-ranking', ranking)
    print(f'Wrote tables for {len(models)} models from {screen}')


if __name__ == '__main__':
    main()
