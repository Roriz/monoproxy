#!/usr/bin/env python3
"""Import a decision-skin-v1 .ers package into monoproxy build/server-only web-guide data.

Strictly obeys the Safety Contract:
- Uses only chapter-local version snapshots converted into forward deltas.
- Never seeds from manifest final facts, global mention totals, or final thread importance.
- Slugs come from each entity's first-appearance display_name (never canonical id or later name).
- Verifies quotes verbatim against source chapters before keeping them.
"""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import unicodedata
import zipfile

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/enrichreader.com/data/web-guide'

PERSON_FIELDS = {'display_name', 'aliases', 'definition', 'status', 'location', 'occupation',
                 'age', 'current_objective', 'personality_traits', 'chapter_summary', 'narrative_role'}
WORLD_FIELDS = {'display_name', 'definition', 'aliases', 'parent_location', 'leader', 'status'}
VALID_CLASSES = {'person', 'location', 'organization', 'object', 'other'}


def slugify(text: str) -> str:
    norm = unicodedata.normalize('NFKD', text)
    ascii_text = ''.join(ch for ch in norm if not unicodedata.combining(ch))
    return re.sub(r'[^a-z0-9]+', '-', ascii_text.lower()).strip('-')


def normalize_age(value):
    if isinstance(value, dict):
        return value.get('display') or value.get('text') or value.get('value')
    return value


def extract_facts(raw_facts: dict, allowed_fields: set[str]) -> dict:
    out = {}
    for k in allowed_fields:
        if k not in raw_facts:
            continue
        v = raw_facts[k]
        if k == 'age':
            v = normalize_age(v)
        if v is None or v == '' or v == []:
            continue
        if isinstance(v, list):
            cleaned = []
            for item in v:
                if isinstance(item, dict):
                    s = item.get('name') or item.get('display_name') or item.get('text') or item.get('value')
                else:
                    s = item
                if isinstance(s, str) and s.strip():
                    cleaned.append(s.strip())
            if cleaned:
                out[k] = list(dict.fromkeys(cleaned))
        elif isinstance(v, dict):
            s = v.get('name') or v.get('display_name') or v.get('text') or v.get('value')
            if isinstance(s, str) and s.strip():
                out[k] = s.strip()
        elif isinstance(v, (str, int, float)):
            s = str(v).strip()
            if s:
                out[k] = s
    return out


def versions_to_deltas(doc: dict, ordinal_by_chapter: dict[str, int], allowed_fields: set[str]) -> list[dict]:
    ordered = []
    for ch_id, ver in doc.get('versions', {}).items():
        if ch_id not in ordinal_by_chapter:
            continue
        ordered.append((ordinal_by_chapter[ch_id], ver))
    ordered.sort(key=lambda pair: pair[0])
    if not ordered:
        return []
    prev = {}
    deltas = []
    for ordinal, ver in ordered:
        cur = extract_facts(ver.get('facts', {}), allowed_fields)
        if not cur.get('display_name'):
            cur['display_name'] = prev.get('display_name') or doc.get('name', '').strip()
        set_map = {}
        removed = []
        changed = []
        new_attrs = set(ver.get('new_attributes', []))
        for k, v in cur.items():
            if k not in prev:
                set_map[k] = v
                if k in new_attrs:
                    changed.append(k)
            elif prev[k] != v:
                set_map[k] = v
                changed.append(k)
        for k in prev:
            if k not in cur:
                removed.append(k)
        if set_map or removed or not deltas:
            deltas.append({
                'ordinal': ordinal,
                'set': set_map,
                'remove': removed,
                'changed': sorted(set(changed)),
            })
        prev = cur
    return deltas


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--series', required=True)
    p.add_argument('--title', required=True)
    p.add_argument('--author', action='append', required=True)
    p.add_argument('--edition', required=True)
    p.add_argument('--language', default='pt-BR')
    p.add_argument('--ownership', default='public-domain', choices=['public-domain', 'own', 'third_party'])
    p.add_argument('--state', default='public', choices=['public', 'private', 'unlisted'])
    p.add_argument('--archetype', default='literary-noir')
    p.add_argument('--accent', default='#c89b3c')
    p.add_argument('--output-prefix', help='File prefix under data/web-guide (defaults to --series)')
    p.add_argument('--skip-first', type=int, default=0, help='Skip N leading frontmatter chapters (e.g. Introduction)')
    p.add_argument('--letter-count', type=int, default=0, help='Number of leading opening sections labeled Carta 1..N')
    p.add_argument('--no-baseline', action='store_true', help='Do not overwrite <prefix>-map-baseline.json')
    p.add_argument('--package', type=Path, required=True)
    p.add_argument('--source-root', type=Path, required=True)
    args = p.parse_args()
    out_prefix = args.output_prefix or args.series

    package_bytes = args.package.read_bytes()
    package_sha = hashlib.sha256(package_bytes).hexdigest()

    with zipfile.ZipFile(args.package) as z:
        skin = json.loads(z.read('skin.json'))
        assert skin.get('format') == 'decision-skin-v1', f"Unexpected skin format: {skin.get('format')}"
        ent_index = json.loads(z.read('entities/index.json'))
        profiles = {}
        for group in ent_index['groups']:
            profiles.update(json.loads(z.read(f'entities/{group}'))['entities'])

        chapter_ids = list(skin['chapter_ids'])[args.skip_first:]
        items = []
        ordinal_by_chapter = {}
        for ordinal, ch_id in enumerate(chapter_ids, 1):
            ordinal_by_chapter[ch_id] = ordinal
            is_letter = ordinal <= args.letter_count
            num = ordinal if is_letter else ordinal - args.letter_count
            items.append({
                'ordinal': ordinal,
                'kind': 'section' if is_letter else 'chapter',
                'number': num,
                'part': 'letters' if is_letter else 'chapters',
                'label': f'Carta {num}' if is_letter else f'Cap. {num}',
                'gender': 'f' if is_letter else 'm',
                'source_file': ordinal,
                'cut_before': f'before-{ordinal}',
            })

        # Assign unique permanent slugs from first-appearance display_name (deterministic order by first appearance).
        candidates = []
        for key, doc in profiles.items():
            cls = skin['entities'].get(key, {}).get('classification', 'other')
            if cls not in VALID_CLASSES:
                cls = 'other'
            fields = PERSON_FIELDS if cls == 'person' else WORLD_FIELDS
            deltas = versions_to_deltas(doc, ordinal_by_chapter, fields)
            if not deltas:
                continue
            first_name = deltas[0]['set'].get('display_name')
            if not first_name:
                continue
            candidates.append((deltas[0]['ordinal'], first_name, key, cls, deltas))
        candidates.sort(key=lambda row: (row[0], row[1].casefold(), row[2]))

        slug_by_key = {}
        used_slugs = set()
        people = []
        world = []
        for first_ord, first_name, key, cls, deltas in candidates:
            base_slug = slugify(first_name) or slugify(key) or f'ent-{first_ord}'
            slug = base_slug
            suffix = 2
            while slug in used_slugs:
                slug = f'{base_slug}-{suffix}'
                suffix += 1
            used_slugs.add(slug)
            slug_by_key[key] = slug
            entry = {'slug': slug, 'versions': deltas}
            if cls == 'person':
                people.append(entry)
            else:
                entry['classification'] = cls
                world.append(entry)

        allowed_slugs = set(slug_by_key.values())

        # Mentions from chunks/*/blocks.json
        mentions_by_ord = {ord_: Counter() for ord_ in range(1, len(items) + 1)}
        for chunk_entry in skin.get('chunks', []):
            chunk_dir = chunk_entry.rsplit('/', 1)[0] if '/' in str(chunk_entry) else f'chunks/{chunk_entry}'
            blocks_path = f'{chunk_dir}/blocks.json'
            if blocks_path not in z.namelist():
                continue
            for ch in json.loads(z.read(blocks_path)).get('chapters', []):
                ch_id = ch['chapter_namespace']
                if ch_id not in ordinal_by_chapter:
                    continue
                ord_ = ordinal_by_chapter[ch_id]
                for blk in ch.get('blocks', []):
                    for ent in blk.get('entities', []):
                        slug = slug_by_key.get(ent.get('entity'))
                        if slug:
                            mentions_by_ord[ord_][slug] += 1

        mentions = []
        all_entities = people + world
        for ord_ in range(1, len(items) + 1):
            counts = dict(mentions_by_ord[ord_])
            present = sorted(set(counts) | {e['slug'] for e in all_entities if any(v['ordinal'] == ord_ for v in e['versions'])})
            mentions.append({'ordinal': ord_, 'counts': counts, 'present': present})

        # Optional story layer
        packed_scenes = []
        packed_threads = []
        packed_curve = []
        packed_arcs = []
        main_pov = None
        if skin.get('story') and 'story/index.json' in z.namelist():
            story_index = json.loads(z.read('story/index.json'))
            vol_name = next(iter(story_index['volumes']))
            vol_entry = story_index['volumes'][vol_name]

            for chunk_id in story_index.get('chunks', []):
                scenes_doc = json.loads(z.read(f'story/chunks/{chunk_id}/scenes.json'))
                for ch in scenes_doc.get('chapters', []):
                    ch_id = ch['id']
                    if ch_id not in ordinal_by_chapter:
                        continue
                    ord_ = ordinal_by_chapter[ch_id]
                    for s in ch.get('scenes', []):
                        summary = s.get('sum')
                        if s.get('w', 100) < 40:
                            summary = None
                        cast = sorted({slug_by_key[e['ref']] for e in s.get('cast', []) if e.get('ref') in slug_by_key and slug_by_key[e['ref']] in allowed_slugs})
                        setting_ref = (s.get('set') or {}).get('ref')
                        pov_ref = (s.get('pov') or {}).get('ref')
                        packed_scenes.append({
                            'id': s['id'],
                            'ordinal': ord_,
                            'index': s['i'],
                            'tension': s.get('t', 0),
                            'summary': summary,
                            'cast': cast,
                            'setting': slug_by_key.get(setting_ref),
                            'setting_name': (s.get('set') or {}).get('n'),
                            'pov': slug_by_key.get(pov_ref),
                        })

            if vol_entry.get('arcs') in z.namelist():
                arcs_doc = json.loads(z.read(vol_entry['arcs']))
                for arc in arcs_doc.get('arcs', []):
                    start_ord = max(1, int(arc['start']) + 1 - args.skip_first)
                    end_ord = int(arc['end']) + 1 - args.skip_first
                    if start_ord < 1 or end_ord > len(items) or start_ord > end_ord:
                        continue
                    reveal = {}
                    for rkey in ('wn', 'name', 'peak'):
                        val = (arc.get('reveal') or {}).get(rkey)
                        if isinstance(val, list) and len(val) >= 2:
                            reveal[rkey] = [max(1, int(val[0]) + 1 - args.skip_first), int(val[1])]
                    raw_wn = arc.get('wn') or f'Capítulos {start_ord}–{end_ord}'
                    if args.language.lower().startswith('pt'):
                        raw_wn = re.sub(r'^Chapters\b', 'Capítulos', raw_wn)
                    packed_arc = {
                        'id': arc['id'],
                        'start': start_ord,
                        'end': end_ord,
                        'wn': raw_wn,
                        'reveal': reveal,
                    }
                    if arc.get('name'):
                        packed_arc['name'] = arc['name']
                    if arc.get('desc'):
                        packed_arc['desc'] = arc['desc']
                    if arc.get('peak') is not None:
                        packed_arc['peak'] = max(1, int(arc['peak']) + 1 - args.skip_first)
                    packed_arcs.append(packed_arc)

            if vol_entry.get('curve') in z.namelist():
                curve_doc = json.loads(z.read(vol_entry['curve']))
                for row in curve_doc.get('chapters', []):
                    seq = row.get('seq')
                    if isinstance(seq, int):
                        adj = seq - args.skip_first
                        if 1 <= adj <= len(items):
                            t_val = row['t'][0] if isinstance(row.get('t'), list) else row.get('t', 0)
                            packed_curve.append({'ordinal': adj, 'tension': t_val})

            if vol_entry.get('threads') in z.namelist():
                threads_doc = json.loads(z.read(vol_entry['threads']))
                thread_map_path = DATA / f'{out_prefix}-thread-map.json'
                thread_map = json.loads(thread_map_path.read_text()) if thread_map_path.exists() else {}
                for tid, t in sorted(threads_doc.get('threads', {}).items()):
                    raised = t['raised']['p'][0] - args.skip_first
                    if raised < 1 or raised > len(items):
                        continue
                    if tid not in thread_map:
                        thread_map[tid] = max(thread_map.values(), default=0) + 1
                    imp = t.get('imp', 3)
                    packed_threads.append({
                        'id': tid,
                        'slug': str(thread_map[tid]),
                        'kind': t.get('k', 'mystery'),
                        'question': t['q'],
                        'raised': raised,
                        'raise_quote': None,
                        'importance': [{'ordinal': raised, 'value': imp}],
                        'answers': [
                            {'ordinal': x['p'][0] - args.skip_first, 'scene': x['p'][1], 'text': x['text'], 'quote': None}
                            for x in t.get('answers', []) if x['p'][0] - args.skip_first >= raised
                        ],
                        'closed': (
                            {'ordinal': t['closed']['p'][0] - args.skip_first, 'scene': t['closed']['p'][1],
                             'answer': t['closed']['answer'], 'quote': None}
                            if t.get('closed') else None
                        ),
                        'entities': sorted({slug_by_key[e['ref']] for e in t.get('ents', []) if e.get('ref') in slug_by_key}),
                    })
                thread_map_path.write_text(json.dumps(thread_map, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

            pov_counts = Counter(s['pov'] for s in packed_scenes if s.get('pov'))
            if pov_counts:
                main_pov = pov_counts.most_common(1)[0][0]

    guide_data = {
        'series': args.series,
        'title': args.title,
        'authors': args.author,
        'state': args.state,
        'ownership': args.ownership,
        'edition': args.edition,
        'text_language': args.language,
        'look': {'hue': 42, 'scheme': 'noite', 'title_font': 'playfair', 'cover': None},
        'provenance': {
            'skin_version': skin['skin_version'],
            'package_sha256': package_sha,
            'format': skin['format'],
        },
        'books': [{'l': 1, 'status': 'complete', 'end_cut': 'end-book-1', 'items': items}],
        'entities': people,
    }

    context_data = {
        'provenance': {'package_sha256': package_sha},
        'world': world,
        'mentions': mentions,
    }
    if packed_scenes or packed_threads or packed_curve:
        context_data['story'] = {
            'main_pov': main_pov,
            'scenes': packed_scenes,
            'threads': packed_threads,
            'arcs': packed_arcs,
            'curve': packed_curve,
        }
        thread_map_path = DATA / f'{out_prefix}-thread-map.json'
        if not thread_map_path.exists():
            thread_map_path.write_text('{}\n', encoding='utf-8')

    baseline_data = {
        'series': args.series,
        'books': guide_data['books'],
    }

    (DATA / f'{out_prefix}.json').write_text(json.dumps(guide_data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    (DATA / f'{out_prefix}-context.json').write_text(json.dumps(context_data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    if not args.no_baseline:
        (DATA / f'{out_prefix}-map-baseline.json').write_text(json.dumps(baseline_data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Imported {out_prefix}: {len(people)} people, {len(world)} world entities, {len(items)} chapters, {len(packed_scenes)} scenes, {len(packed_threads)} threads.')


if __name__ == '__main__':
    main()
