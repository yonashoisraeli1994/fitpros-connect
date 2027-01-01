#!/usr/bin/env python3
"""Builds the case study in Hebrew (index.html) and in English (en/index.html).

Both pages come from one template, src/page.html, and one file of texts, src/text.json, where every
text sits next to its translation. So the two pages always hold the same content: a text missing in
one language, or a text the template does not use, stops the build.

    python3 case-study/build.py

In a text, [[word]] marks a Latin word inside Hebrew (it gets the product's typeface); in English the
brackets are simply dropped. In the template, {{key}} places a text, {{a:key}} places it inside an
attribute, and {{@name}} places one of the values worked out below.
"""
import html, json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE / 'src'
LANGS = {
    'he': dict(dir='rtl', out=HERE / 'index.html', root='', proto='../index.html', he='./', en='en/',
               other='en/', otherlang='en', othername='English',
               fonts='https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&family=Outfit:wght@500;600;700&display=swap'),
    'en': dict(dir='ltr', out=HERE / 'en' / 'index.html', root='../', proto='../../index.html', he='../', en='./',
               other='../', otherlang='he', othername='עברית',
               fonts='https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap'),
}

# The flow chart is drawn right to left, as Hebrew reads. For English every x is mirrored.
W = 1240
EDGES = [  # (path, ends in an arrow)
    ('M1138 222H1095', 1), ('M960 222H917', 1), ('M826 222H783', 1), ('M644 222H621V160H601', 1),
    ('M621 222V284H601', 1), ('M490 160H467V222H447', 1), ('M490 284H467V222', 0), ('M286 222H263V160H243', 1),
    ('M263 222V284H243', 1), ('M144 160H121V222H101', 1), ('M144 284H121V222', 0), ('M1186 198V79', 1),
    ('M1138 52H933', 1), ('M870 198V79', 1), ('M810 52H365V195', 1),
]
NODES = [  # (class, x, y, width, text: a key in text.json, or a product word kept as it is)
    ('pill', 1138, 198, 96, 'p3.flow.dash'), ('', 960, 198, 132, 'p3.flow.icon'), ('', 826, 198, 88, '=Inbox'),
    ('', 644, 198, 136, '=New message'), ('key', 286, 198, 158, 'p3.flow.write'), ('pill', 14, 198, 84, 'p3.flow.sent'),
    ('', 490, 136, 108, '=Classes'), ('', 490, 260, 108, '=Trainees'), ('', 144, 136, 96, 'p3.flow.now'),
    ('', 144, 260, 96, 'p3.flow.later'), ('', 1138, 28, 96, 'p3.flow.notif'), ('', 810, 28, 120, 'p3.flow.chat'),
]
LABELS = [(870, 141, 'p3.flow.l.chat'), (544, 226, 'p3.flow.l.pick'), (587, 42, 'p3.flow.l.write')]


def flow(lang, text):
    ltr = LANGS[lang]['dir'] == 'ltr'
    mx = (lambda x: W - x) if ltr else (lambda x: x)
    def path(d):
        return re.sub(r'([MH])(\d+)', lambda m: m.group(1) + str(mx(int(m.group(2)))), d)
    out = [f'<svg class="flow" viewBox="0 0 {W} 330" role="img" aria-label="{html.escape(plain(text("p3.flow.aria")), quote=True)}">'
           '<defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">'
           '<path d="M1 1l6 3-6 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>']
    head = ' marker-end="url(#ah)"'
    out += [f'<path class="e" d="{path(d)}"{head if arrow else ""}/>' for d, arrow in EDGES]
    for cls, x, y, w, key in NODES:
        x = mx(x + w) if ltr else x
        word = key[1:] if key[0] == '=' else plain(text(key))
        lines = word.split('|')
        cx, en = x + w / 2, ' lang="en"' if key[0] == '=' else ''
        label = (f'<text x="{cx:g}" y="{y + 29}"{en}>{lines[0]}</text>' if len(lines) == 1 else
                 f'<text{en}><tspan x="{cx:g}" y="{y + 21}">{lines[0]}</tspan><tspan x="{cx:g}" y="{y + 38}">{lines[1]}</tspan></text>')
        out.append(f'<g class="n {cls}"><rect x="{x}" y="{y}" width="{w}" height="48" rx="{24 if cls == "pill" else 10}"/>{label}</g>')
    out += [f'<text class="l" x="{mx(x)}" y="{y}">{plain(text(key))}</text>' for x, y, key in LABELS]
    return ''.join(out) + '</svg>'


def plain(s):
    """A text as bare words: for attributes and for the drawing."""
    return re.sub(r'<[^>]+>', '', s.replace('[[', '').replace(']]', ''))


def build():
    texts = json.loads((SRC / 'text.json').read_text(encoding='utf8'))
    page = (SRC / 'page.html').read_text(encoding='utf8')
    propi = (SRC / 'propi.svg').read_text(encoding='utf8').strip()

    problems = [f'{k}: no {l} text' for k, v in texts.items() for l in LANGS if not str(v.get(l, '')).strip()]
    used = set(re.findall(r'\{\{(?:a:)?([a-z0-9.]+)\}\}', page))
    drawn = {k for *_, k in NODES if k[0] != '='} | {k for *_, k in LABELS} | {'p3.flow.aria'}
    says = sorted(k for k in texts if k.startswith('say.'))
    problems += [f'{k}: in the template, not in text.json' for k in sorted(used | drawn) if k not in texts]
    problems += [f'{k}: in text.json, not used' for k in texts if k not in used | drawn | set(says)]
    if problems:
        sys.exit('The two pages would not match:\n  ' + '\n  '.join(problems))

    for lang, cfg in LANGS.items():
        def text(key):
            s = texts[key][lang]
            return re.sub(r'\[\[(.+?)\]\]', r'<span lang="en">\1</span>' if lang == 'he' else r'\1', s)
        computed = dict(cfg, lang=lang, propi=propi, flow=flow(lang, lambda k: texts[k][lang]),
                        says=json.dumps([texts[k][lang] for k in says], ensure_ascii=False))
        def place(m):
            kind, key = m.group(1), m.group(2)
            if kind == '@':
                return str(computed[key])
            if kind == 'a:':
                return html.escape(plain(texts[key][lang]), quote=True)
            return text(key)
        out = re.sub(r'\{\{(@|a:)?([a-z0-9.]+)\}\}', place, page)
        cfg['out'].parent.mkdir(exist_ok=True)
        cfg['out'].write_text(out, encoding='utf8')
        print(f'{lang}: {cfg["out"].relative_to(HERE.parent)} ({len(texts)} texts)')


if __name__ == '__main__':
    build()
