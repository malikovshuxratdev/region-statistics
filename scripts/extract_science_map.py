#!/usr/bin/env python3
"""
Builds the "Ilmiy-texnologik xarita" data for the site from the Agency's files:

  ilmiy_mavzular_tarmoq_hudud.xlsx            - topics, region x sector LQ map, region index
  Ilmiy_texnologik_xarita.docx                - analytical report (balance, flows, sector cards, proposals)
  Ilmiy_texnologik_xarita_rahbariyat_uchun.docx - leadership brief (research directions per map cell)

Usage:
  python3 scripts/extract_science_map.py <xlsx> <xarita.docx> <rahbariyat.docx>

Writes public/data/science-map.json and public/data/topics/<region-key>.json.
Cyrillic text is transliterated to Latin (as on the rest of the site); topic
titles and organisation names are kept exactly as registered. Personal data
(the researcher's full name) is never written.
Requires: openpyxl.
"""
import json
import re
import sys
import zipfile
from html import unescape
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'data'

# ───────────── transliteration (Uzbek Cyrillic → Latin) ─────────────
_MAP = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'ғ': 'gʻ', 'д': 'd', 'ж': 'j', 'з': 'z', 'и': 'i', 'й': 'y',
    'к': 'k', 'қ': 'q', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'ў': 'oʻ', 'п': 'p', 'р': 'r', 'с': 's',
    'т': 't', 'у': 'u', 'ф': 'f', 'х': 'x', 'ҳ': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'ъ': 'ʼ', 'ь': '',
    'э': 'e', 'ё': 'yo', 'ю': 'yu', 'я': 'ya', 'ы': 'i', 'щ': 'sh',
}
_VOWELS = set('аеёиоуўэюяaeiou')


def tr(text):
    if text is None:
        return None
    text = str(text)
    out = []
    for i, ch in enumerate(text):
        low = ch.lower()
        if low == 'е':
            prev = text[i - 1].lower() if i else ' '
            rep = 'ye' if (not prev.isalpha() or prev in _VOWELS or prev in 'ъь') else 'e'
        elif low in _MAP:
            rep = _MAP[low]
        else:
            out.append(ch)
            continue
        if ch != low and rep:
            # Upper-case: whole word upper → keep upper, else capitalise
            nxt = text[i + 1] if i + 1 < len(text) else ''
            rep = rep.upper() if (nxt.isalpha() and nxt.isupper()) else rep[0].upper() + rep[1:]
        out.append(rep)
    return ''.join(out)


def num(text):
    """'6 194' / '0,79' / '−1 154' / '+2 890' → number."""
    s = str(text).replace(' ', ' ').replace(' ', '').replace('≈', '').replace('−', '-').replace('+', '')
    s = s.replace('%', '').replace(',', '.')
    return float(s) if '.' in s else int(s)


# ───────────── regions ─────────────
REGIONS = {
    'Тошкент ш.': 'tashkent-city',
    'Тошкент вил.': 'tashkent-region',
    'Самарқанд': 'samarkand',
    'Бухоро': 'bukhara',
    'Наманган': 'namangan',
    'Фарғона': 'fergana',
    'Андижон': 'andijon',
    'Хоразм': 'khorezm',
    'Қорақалпоғистон': 'karakalpakstan',
    'Қорақалп.': 'karakalpakstan',
    'Сурхондарё': 'surkhandarya',
    'Қашқадарё': 'kashkadarya',
    'Сирдарё': 'syrdarya',
    'Навоий': 'navoi',
    'Жиззах': 'jizzakh',
}


def region_key(name):
    name = str(name).strip()
    if name not in REGIONS:
        raise ValueError(f'Unknown region: {name!r}')
    return REGIONS[name]


def region_list(text):
    """'Фарғона, Наманган' → ['fergana', 'namangan'] (unknown words are skipped)."""
    keys = []
    for part in re.split(r',\s*', text):
        part = part.strip()
        if part in REGIONS:
            keys.append(REGIONS[part])
    return keys


# 13 sectors of the map, in the report's order (3.1-jadval)
SECTOR_ORDER = [
    'Қишлоқ ва сув хўжалиги', 'АКТ', 'Кимё ва нефть-кимё', 'Машинасозлик ва автомобилсозлик',
    'Тоғ-кон, нефть-газ қазиш', 'Озиқ-овқат', 'Тўқимачилик', 'Энергетика', 'Металлургия',
    'Қурилиш материаллари', 'Электротехника', 'Фармацевтика', 'Кийим ва чарм',
]
SECTOR_ALIASES = {'Тоғ-кон, нефть-газ': 'Тоғ-кон, нефть-газ қазиш'}


SECTOR_PATTERN = '|'.join(re.escape(n) for n in sorted(SECTOR_ORDER + list(SECTOR_ALIASES), key=len, reverse=True))


def sector_values(text, value=r'\d+(?:,\d+)?'):
    """'Металлургия (1,6), Тоғ-кон, нефть-газ қазиш (2,2)' → [(sector_id, '1,6'), …]"""
    return [(sector_id(s), v) for s, v in re.findall(rf'({SECTOR_PATTERN}) \(({value})\)', text)]


def sector_id(name):
    name = SECTOR_ALIASES.get(name.strip(), name.strip())
    if name not in SECTOR_ORDER:
        raise ValueError(f'Unknown sector: {name!r}')
    return SECTOR_ORDER.index(name)


TYPES = {
    'Кластер': 'cluster',
    'Илмий бўшлиқ': 'gap',
    'Илмий олдинлаш': 'lead',
    'Ихтисослашув (фан ўртача)': 'spec',
    'Ихтисослашув': 'spec',
}


# ───────────── docx reading ─────────────
def docx_blocks(path):
    """Paragraphs and tables in document order. Table cells keep their paragraphs."""
    xml = zipfile.ZipFile(path).read('word/document.xml').decode('utf8')
    body = xml[xml.index('<w:body>'):]

    def text(fragment):
        return unescape(''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', fragment)))

    blocks = []
    for m in re.finditer(r'<w:tbl>.*?</w:tbl>|<w:p[ >].*?</w:p>', body, re.S):
        chunk = m.group(0)
        if chunk.startswith('<w:tbl>'):
            rows = []
            for row in re.findall(r'<w:tr[ >].*?</w:tr>', chunk, re.S):
                cells = []
                for cell in re.findall(r'<w:tc>.*?</w:tc>', row, re.S):
                    paras = [text(p).strip() for p in re.findall(r'<w:p[ >].*?</w:p>', cell, re.S)]
                    cells.append([p for p in paras if p])
                rows.append(cells)
            blocks.append(('table', rows))
        else:
            t = text(chunk).strip()
            if t:
                blocks.append(('p', t))
    return blocks


def cell_text(cell):
    return ' '.join(cell).strip()


def find_table(blocks, header_first):
    for kind, value in blocks:
        if kind == 'table' and value and value[0] and cell_text(value[0][0]).startswith(header_first):
            return value
    raise ValueError(f'Table starting with {header_first!r} not found')


def para_after(blocks, starts):
    for i, (kind, value) in enumerate(blocks):
        if kind == 'p' and value.startswith(starts):
            return i
    raise ValueError(f'Paragraph {starts!r} not found')


# ───────────── xlsx ─────────────
def read_xlsx(path):
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    sheets = {}
    for ws in wb.worksheets:
        sheets[ws.title] = ws.iter_rows(values_only=True) if ws.title == 'Мавзулар' else [list(r) for r in ws.iter_rows(values_only=True)]
    return sheets


def main(xlsx_path, xarita_path, rahbariyat_path):
    sheets = read_xlsx(xlsx_path)
    xarita = docx_blocks(xarita_path)
    brief = docx_blocks(rahbariyat_path)

    # Region × sector map (182 cells) and region index
    cells = []
    for row in sheets['ИТ_харита'][4:]:
        if not row[0]:
            continue
        reg, sec, topics, sci_lq, sci_share, ind_share, ind_lq, _ratio, typ = row[:9]
        cells.append({
            'region': region_key(reg),
            'sector': sector_id(sec),
            'topics': int(topics or 0),
            'sciLq': round(sci_lq, 2) if sci_lq is not None else None,
            'indLq': round(ind_lq, 2) if ind_lq is not None else None,
            'sciShare': round(sci_share, 4) if sci_share is not None else None,
            'indShare': round(ind_share, 4) if ind_share is not None else None,
            'type': TYPES.get(typ) if typ else None,
        })

    regions = {}
    for row in sheets['ИТ_ҳудуд_профили'][3:]:
        if row[0] in REGIONS:
            regions[region_key(row[0])] = {'index': round(row[1], 2), 'sectorTopics': int(row[5])}

    for row in sheets['Ҳудуд профили'][3:]:
        if row[0] in REGIONS:
            r = regions[region_key(row[0])]
            r.update({
                'topics': int(row[1]),
                'dsc': int(row[3]),
                'realSector': int(row[5]),
                'classified': int(row[7]),
                'objectTopics': int(row[8]),
                'objectLocal': int(row[9]),
                'fields': tr(row[10]),
            })

    # Region cards of the report: leading organisations, top research sectors
    for i, (kind, value) in enumerate(xarita):
        if kind != 'table' or not value or not value[0]:
            continue
        head = cell_text(value[0][0])
        m = re.match(r'^(.+?) — мувофиқлик индекси', head)
        if not m or m.group(1) not in REGIONS:
            continue
        r = regions[region_key(m.group(1))]
        fields = {cell_text(row[0]): cell_text(row[1]) for row in value[1:] if len(row) > 1}
        r['industryLq'] = [{'sector': s, 'lq': num(v)} for s, v in sector_values(fields['Саноат ихтисослашуви (LQ)'])]
        r['topResearch'] = [{'sector': s, 'topics': num(v)} for s, v in sector_values(fields['Энг кўп тадқиқот (мавзу)'])]
        r['leadingOrgs'] = [
            {'name': re.sub(r'\s+', ' ', n).strip(), 'topics': int(v)}
            for n, v in re.findall(r'([^;]+?)\s*\((\d+)\)', fields['Етакчи илмий ташкилотлар'])
        ]

    # Scientific balance (4.1-jadval)
    for row in find_table(xarita, 'Ҳудуд')[1:]:
        name, topics, give, need, net, status = (cell_text(c) for c in row)
        if name in REGIONS:
            regions[region_key(name)]['balance'] = {
                'topics': num(topics), 'give': num(give), 'need': num(need), 'net': num(net),
                'donor': status == 'Донор',
            }

    # Research directions per typed cell (leadership brief, per-region tables)
    details = {}
    current = None
    for kind, value in brief:
        if kind == 'p':
            m = re.match(r'^(.+?)\s+·\s+мувофиқлик индекси', value)
            if m and m.group(1) in REGIONS:
                current = region_key(m.group(1))
            continue
        if not current or not value or cell_text(value[0][0]) != 'Тармоқ (саноат / фан LQ)':
            continue
        for row in value[1:]:
            sec_cell, type_cell, dir_cell, org_cell = row
            sector = sector_id(sec_cell[0])
            entry = {'directions': [], 'orgs': [], 'need': None, 'localTopics': None, 'source': None, 'targets': []}
            for p in dir_cell:
                d = re.match(r'^(\d{2}\.\d{2}\.\d{2}) (.+?) \((\d+)\)$', p)
                if d:
                    entry['directions'].append({'code': d.group(1), 'name': tr(d.group(2)), 'topics': int(d.group(3))})
                elif p.startswith('ҳудудда'):
                    t = re.search(r'(\d+) та мавзу', p)
                    entry['localTopics'] = int(t.group(1)) if t else 0
                elif p.startswith('керакли йўналиш:'):
                    code, name = re.match(r'^керакли йўналиш: (\d{2}\.\d{2}\.\d{2}) (.+)$', p).groups()
                    entry['need'] = {'code': code, 'name': tr(name)}
                else:
                    entry['note'] = tr(p)
            org_text = cell_text(org_cell)
            src = re.match(r'^Манба: (.+?) — (.+?) \((\d+) мавзу\)$', org_text)
            arrow = re.match(r'^(.+?) \((\d+)\) → (.+)$', org_text)
            if src:
                entry['source'] = {'region': region_key(src.group(1)), 'org': tr(src.group(2)), 'topics': int(src.group(3))}
            elif arrow:
                entry['orgs'] = [{'name': tr(arrow.group(1)), 'topics': int(arrow.group(2))}]
                entry['targets'] = region_list(arrow.group(3))
                if not entry['targets']:
                    entry['targetNote'] = tr(arrow.group(3))
            elif org_text not in ('', '—'):
                entry['orgs'] = [
                    {'name': tr(n.strip()), 'topics': int(v)} for n, v in re.findall(r'([^;]+?)\s*\((\d+)\)', org_text)
                ]
            details[f'{current}|{sector}'] = {k: v for k, v in entry.items() if v not in (None, [])}

    for cell in cells:
        extra = details.get(f"{cell['region']}|{cell['sector']}")
        if extra:
            cell['detail'] = extra
    missing = [c for c in cells if c['type'] and 'detail' not in c]
    if missing:
        raise ValueError(f'{len(missing)} typed cells have no directions in the brief')

    # Sector potential (3.1-jadval) + mismatch and transfer cards (4.4)
    sectors = []
    for row in find_table(xarita, 'Тармоқ')[1:]:
        name, topics, dsc, orgs, tash, hhi, near, leaders = (cell_text(c) for c in row)
        sectors.append({
            'id': sector_id(name), 'topics': num(topics), 'dsc': num(dsc), 'orgs': num(orgs),
            'tashkentShare': num(tash), 'hhi': num(hhi), 'nearProduction': None if near == '—' else num(near),
            'leaders': [{'name': n.strip(), 'topics': int(v)} for n, v in re.findall(r'([^;]+?)\s*\((\d+)\)', leaders)],
        })
    by_sector = {s['id']: s for s in sectors}

    for kind, value in xarita:
        if kind != 'table' or not value or not value[0]:
            continue
        head = cell_text(value[0][0])
        m = re.match(r'^(.+?): (\d+) мавзу; номувофиқлик (\d+)%; трансфер салоҳияти ≈([\d ]+) мавзу$', head)
        if not m:
            continue
        s = by_sector[sector_id(m.group(1))]
        s['mismatch'] = int(m.group(3))
        rows = {cell_text(r[0]): cell_text(r[1]) for r in value[1:]}
        s['transfer'] = {
            'potential': num(m.group(4)),
            'needs': [
                {'region': region_key(r), 'production': num(a), 'research': num(b)}
                for r, a, b in re.findall(r'([^;(]+?) \(ишлаб чиқариш ([\d,]+)%, тадқиқот ([\d,]+)%\)', rows['Эҳтиёжи катта ҳудудлар'])
            ],
            'donors': [
                {'region': region_key(r.strip()), 'surplus': int(v)}
                for r, v in re.findall(r'([^;(]+?) \(\+(\d+)\)', rows['Илмий ортиқча (донорлар)'])
            ],
            'providers': [
                {'name': n.strip(), 'region': region_key(r.strip()), 'topics': int(v)}
                for n, r, v in re.findall(r'([^;]+?) — ([^;(]+?) \((\d+)\)', rows['Етакчи провайдерлар (мавзу)'])
            ],
            'flows': [
                {'from': region_key(a.strip()), 'to': region_key(b.strip()), 'topics': int(v)}
                for a, b, v in re.findall(r'([^;→]+?) → ([^;:]+?): (\d+)', rows['Асосий оқимлар (мавзу экв.)'])
            ],
            'recipients': tr(rows['Қабул қилувчи корхоналар (мисол)']),
            'samples': [
                {'title': t.strip(), 'org': o.strip()}
                for t, o in re.findall(r'«(.+?)» — ([^|]+)', rows['Намунавий мавзулар'])
            ],
        }

    def flows_table(first_header_col, title_hint):
        for kind, value in xarita:
            if kind == 'table' and value and [cell_text(c) for c in value[0]][:2] == ['Тармоқ', first_header_col]:
                return [
                    {'sector': sector_id(cell_text(r[0])), 'from': region_key(cell_text(r[1])),
                     'to': region_key(cell_text(r[2])), 'topics': num(cell_text(r[3])), 'km': num(cell_text(r[4]))}
                    for r in value[1:]
                ]
        raise ValueError(title_hint)

    flows = flows_table('Манба (илмий ташкилотлар)', 'top flows')
    horizontal = flows_table('Манба', 'horizontal flows')

    proposals = [
        {'title': tr(cell_text(r[1])), 'content': tr(cell_text(r[2])), 'kpi': tr(cell_text(r[3]))}
        for r in find_table(xarita, '№')[1:]
    ]

    limits = []
    start = para_after(xarita, '5.3. Чекловлар')
    for kind, value in xarita[start + 1:]:
        if kind != 'p' or value.startswith('Илова'):
            break
        head, _, rest = value.partition('. ')
        limits.append({'title': tr(head), 'text': tr(rest)})

    # Methodology notes of the workbook; the last one ends with spreadsheet-only advice, kept to its first sentence.
    methodology = [tr(r[0]) for r in sheets['Услубият'][1:] if r and r[0]]
    methodology[-1] = methodology[-1].split(').')[0] + ').'

    # "Асосий хулосалар" of the report: the paragraphs between that heading and section 1.
    start = para_after(xarita, 'Асосий хулосалар')
    findings = []
    for kind, value in xarita[start + 2:]:
        if kind != 'p' or value.startswith('1. '):
            break
        findings.append(tr(value))

    data = {
        'generatedFrom': [Path(p).name for p in (xlsx_path, xarita_path, rahbariyat_path)],
        'asOf': '2026-12-01',
        'summary': {
            'topics': 59047,
            'classified': 14691,
            'index': 0.78,
            'cells': {'cluster': 22, 'gap': 23, 'lead': 10, 'spec': 8},
            'transfer': 4865,
            'tashkentShare': 60,
            'horizontal': 1970,
            'within250km': 46,
            'metallurgyNearPlants': 19,
        },
        # Slide 1 of the presentation: industry output vs research topics, % (7 groups)
        'structure': [
            {'name': 'Togʻ-kon-metallurgiya', 'output': 49.6, 'topics': 22.5},
            {'name': 'Oziq-ovqat', 'output': 16.6, 'topics': 13.7},
            {'name': 'Toʻqimachilik va kiyim', 'output': 15.5, 'topics': 16.1},
            {'name': 'Energetika', 'output': 9.2, 'topics': 13.0},
            {'name': 'Kimyo va neft-kimyo', 'output': 5.2, 'topics': 26.3},
            {'name': 'Elektrotexnika', 'output': 3.2, 'topics': 4.7},
            {'name': 'Farmatsevtika', 'output': 0.7, 'topics': 3.7},
        ],
        # Slide 3: results 2026 → 2028
        'targets': [
            {'label': 'Ilmiy boʻshliqlar', 'now': '23', 'goal': '12'},
            {'label': 'Eng past moslik indeksi', 'now': '0,42', 'goal': '≥0,7'},
            {'label': 'Metallurgiya mavzulari zavodlar yonida', 'now': '19%', 'goal': '40%'},
            {'label': 'Klasterlarda korxona buyurtmasi', 'now': '—', 'goal': '50%'},
            {'label': 'Shartnomalar (retsipient hududda)', 'now': '—', 'goal': '10 / yil'},
        ],
        'sectorNames': [tr(s) for s in SECTOR_ORDER],
        'regions': regions,
        'cells': cells,
        'sectors': sorted(sectors, key=lambda s: s['id']),
        'flows': flows,
        'horizontal': horizontal,
        'proposals': proposals,
        'limits': limits,
        'methodology': methodology,
        'findings': findings,
    }
    for s in data['sectors']:
        s['name'] = data['sectorNames'][s['id']]
    (OUT / 'science-map.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))

    # Topic registry: the 14 691 topics classified to an industry/agro sector, one file per region.
    rows = sheets['Мавзулар']
    header = next(rows)
    col = {name: i for i, name in enumerate(header)}
    per_region = {}
    for row in rows:
        sector = row[col['Саноат тармоғи (асосий)']]
        if not sector:
            continue
        key = region_key(row[col['Ҳудуд']])
        per_region.setdefault(key, []).append([
            str(row[col['Мавзу']]).strip(),
            str(row[col['Ташкилот']] or '').strip(),
            str(row[col['Ихтисослик шифри']] or '').strip(),
            str(row[col['Ихтисослик']] or '').strip(),
            str(row[col['Таълим тури']] or '').strip(),
            tr(sector),
            tr(row[col['Саноат тармоғи (қўшимча)']] or ''),
            tr(row[col['Объект ҳудуд (мавзу номи бўйича)']] or ''),
        ])
    (OUT / 'topics').mkdir(exist_ok=True)
    total = 0
    for key, items in per_region.items():
        total += len(items)
        (OUT / 'topics' / f'{key}.json').write_text(json.dumps(
            {'fields': ['title', 'org', 'code', 'specialty', 'degree', 'sector', 'sector2', 'object'], 'rows': items},
            ensure_ascii=False, separators=(',', ':')))
    print(f'science-map.json: {len(cells)} cells, {len(sectors)} sectors, {len(flows)}+{len(horizontal)} flows')
    print(f'topics: {total} rows in {len(per_region)} region files')


if __name__ == '__main__':
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
