#!/usr/bin/env python3
"""Ling Studio Grammar Gym sheet (.xlsx export) -> content JSON used by GymFlowE / GymFlowF (`const GYMS = ...`).

Usage:  python3 sheet_to_content.py sheet.xlsx > content-sr.json
Needs:  pip install openpyxl

Sheet: "Serbian Grammar Gym – One Topic per Gym, Units 1-10" (tabs "Gyms" and "Exercises").
When the sheet gets separate target/source and description columns, read them here instead of parsing `prompt`.
"""
import json, re, sys
import openpyxl


def s(v):
    return '' if v is None else str(v).strip()


def rows(wb, name):
    ws = wb[name]
    hdr = [c.value for c in ws[1]]
    return [dict(zip(hdr, r)) for r in ws.iter_rows(min_row=2, values_only=True) if r[0]]


def split_prompt(p):
    """'Hotel je ___. (The hotel is new.)' -> ('Hotel je ___.', 'The hotel is new.'); only the last bracket at the end."""
    m = re.match(r'^(.*?)\s*\(([^()]*)\)\s*$', p)
    return (m.group(1).strip(), m.group(2).strip()) if m else (p.strip(), '')


def table(t):
    """teach_table: rows split by ' // ', cells by ' = ' (or ': '); a row with neither spans the table."""
    out = []
    for part in [x.strip() for x in s(t).split('//') if x.strip()]:
        if ' = ' in part:
            a, b = part.split(' = ', 1)
            out.append([a.strip(), b.strip()])
        elif ': ' in part and not part.endswith(':'):
            a, b = part.split(': ', 1)
            if a.count('(') > a.count(')'):  # colon inside brackets: keep as one cell
                out.append([part])
            else:
                out.append([a.strip(), b.strip()])
        else:
            out.append([part])
    return out


def example(t):
    t = re.sub(r'\s*\((U\d+|new example)\)\s*$', '', s(t))
    if ' = ' in t:
        a, b = t.split(' = ', 1)
        return [a.strip(), b.strip()]
    return [t, '']


def card(g):
    return {'id': s(g['section_id']), 'title': s(g['teach_heading']), 'body': s(g['teach_rule']),
            'table': table(g['teach_table']), 'example': example(g['teach_example']),
            'tips': [x.strip() for x in s(g['teach_tip']).split('//') if x.strip()]}


def main(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    G, X = rows(wb, 'Gyms'), rows(wb, 'Exercises')
    gyms = []
    for gid in sorted({g['gym_id'] for g in G}):
        secs = [g for g in G if g['gym_id'] == gid]
        s1 = [g for g in secs if int(g['section_order']) == 1][0]
        s2 = [g for g in secs if int(g['section_order']) == 2][0]
        ff = []
        for x in [x for x in X if x['group_id'] == s1['section_id']]:
            sent, tr = split_prompt(s(x['prompt']))
            full, en = (s(x['translation']).split(' = ', 1) + [''])[:2]
            opts = [s(x['correct'])] + [s(x[k]) for k in ['wrong_1', 'wrong_2', 'wrong_3', 'wrong_4', 'wrong_5'] if s(x[k])]
            ff.append({'id': s(x['exercise_id']), 'mode': s(x['mode']), 'sentence': sent, 'translation': tr,
                       'stem': s(x['before_gap']), 'after': s(x['after_gap']), 'correct': s(x['correct']),
                       'options': opts, 'full': full.strip(), 'meaning': en.strip(), 'feedback': s(x['feedback'])})
        ls_rows = [x for x in X if x['group_id'] == s2['section_id']]
        lanes = []
        for part in s(ls_rows[0]['option_order']).split('|'):
            m = re.match(r'^(.*?)\s*\(([^()]*)\)\s*$', part.strip())
            lanes.append([m.group(1), m.group(2)] if m else [part.strip(), ''])
        labels = [l[0] for l in lanes]
        cards = []
        for x in ls_rows:
            w, en = split_prompt(s(x['prompt']))
            cards.append({'id': s(x['exercise_id']), 'word': w, 'en': en, 'lane': labels.index(s(x['correct'])), 'feedback': s(x['feedback'])})
        gyms.append({'id': gid, 'afterUnit': int(float(s1['after_unit'])), 'unit': s(s1['unit_title']), 'topic': s(s1['topic']),
                     'cards': [card(s1), card(s2)], 'ff': ff, 'lanes': lanes, 'ls': cards})
    json.dump(gyms, sys.stdout, ensure_ascii=False)


if __name__ == '__main__':
    main(sys.argv[1])
