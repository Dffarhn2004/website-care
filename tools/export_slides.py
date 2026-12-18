"""Ekspor slide dari deck-html/build.py ke data web (src/generated/slides.json + src/slide.css).
Jalankan: python -I tools/export_slides.py   (dari folder care-web)"""
import json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent.parent
DECK = HERE.parent / 'deck-html'
sys.path.insert(0, str(DECK))
import build  # noqa: E402

OLD_ICON = build.ICON
OLD_POSTER = 'file:///C:/main/S2/Tesis/Presentasi-Proposal/gambar_cerita/vid/poster.jpg'

out = []
css = None
for n in sorted(build.SLIDES):
    html = build.SLIDES[n](n)
    if css is None:
        css = re.search(r'<style>(.*?)</style>', html, re.S)[1]
    body = re.search(r'<body>(.*)</body>', html, re.S)[1]
    body = re.sub(r'<div class="pg">[^<]*</div>', '', body)
    body = body.replace(OLD_ICON, '/assets/icons/').replace(OLD_POSTER, '/assets/poster.jpg')
    assert 'file:///' not in body, n
    t = re.search(r'<div class="ttl">(.*?)</div>', body, re.S)
    title = re.sub(r'<[^>]+>', '', t[1]).strip() if t else ''
    k = re.search(r'<div class="kick">(.*?)</div>', body, re.S)
    kick = re.sub(r'<[^>]+>', '', k[1]).strip() if k else ''
    out.append({'id': f's{n}', 'old': n, 'title': title, 'kick': kick, 'dark': 'class="s dark"' in body,
                'alt': build.ALT[n], 'notes': build.NOTES[n], 'html': body})

css = re.sub(r'html,body\{[^}]*\}\n?', '', css)
(HERE / 'src' / 'slide.css').write_text(css, encoding='utf-8')
(HERE / 'src' / 'generated' / 'slides.json').write_text(json.dumps(out, ensure_ascii=False), encoding='utf-8')
print(len(out), 'slide;', sum(len(s['html']) for s in out) // 1024, 'KB html')
for s in out:
    print(s['old'], '|', s['kick'], '|', s['title'][:60])
