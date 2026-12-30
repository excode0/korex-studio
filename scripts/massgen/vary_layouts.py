#!/usr/bin/env python3
"""Variasikan layout.tsx per konten mengikuti kontrak Unlocked README channel:
- tidak ada layout identik antar-konten (varian posisi seeded per slug)
- chips daftar dihapus dari bab (anti-duplikasi VO di layar)
- stempel BERKAS bab dihapus; stempel vonis TN hanya untuk vonis-inkrah/historis
- angka bab besar (KO/EX) selektif per varian
- UnifiedGrade layer di Chrome semua scene
Master dibaca dari konten acuan lama per channel; komponen kit (Diagram/Footage/Narasi)
tetap dipanggil lewat caseKitFor — kontrak makeScenes tidak berubah.
Pakai: python scripts/massgen/vary_layouts.py [slug ...]
"""
import hashlib, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
MASTER = {"timenull": "timah-harvey-moeis", "korex": "great-blue-hole", "excode": "qr-code"}

def seed_of(slug): return int(hashlib.md5(slug.encode()).hexdigest(), 16)

def rep(text, old, new, slug, label):
    n = text.count(old)
    assert n == 1, f"{slug} [{label}]: ditemukan {n}, diharapkan 1"
    return text.replace(old, new)

def vary_tn(text, slug):
    v = seed_of(slug) % 4
    text = rep(text, "TNPanel, TNChips, TNNumbered, TNReveal", "TNPanel, TNNumbered, TNReveal, TNUnifiedGrade", slug, "import")
    text = rep(text, "<TNBg dir={dir} />", "<TNBg dir={dir} />\n      <TNUnifiedGrade />", slug, "grade")
    # chips bab + sesudahnya dihapus (anti-duplikasi VO)
    text = rep(text, "        <TNChips dir={dir} top={752} left={58} width={560} rotate={-2.2} rows={rows} />\n", "", slug, "chips-bab")
    text = rep(text, "        <TNChips dir={dir} top={476} left={520} width={486} rotate={1.6} rows={rows} />\n", "", slug, "chips-after")
    # stempel BERKAS bab dihapus (selektivitas artefak)
    stamp_bab = """        <div style={{
          position: "absolute", right: 44, top: 700, zIndex: 24, transform: "rotate(3.5deg)",
          border: `3px solid ${dir.accent}`, color: dir.accent, padding: "5px 14px",
          background: "rgba(7,6,12,0.82)", fontFamily: FONT.serif, fontSize: 24, lineHeight: 1.1,
        }}>{`BERKAS ${String(index + 1).padStart(2, "0")}`}</div>
"""
    text = rep(text, stamp_bab, "", slug, "stamp-bab")
    # stempel vonis: hanya bila putusan/status resmi (vonis-inkrah/historis)
    text = rep(text, '        <div style={{\n          position: "absolute", right: 84, top: 690,',
               '        {(c.status === "vonis-inkrah" || c.status === "historis") ? (<div style={{\n          position: "absolute", right: 84, top: 690,', slug, "stamp-von-open")
    text = rep(text, '{chapter.dateLabel.toUpperCase().slice(0, 36)}</div>\n        </div>',
               '{chapter.dateLabel.toUpperCase().slice(0, 36)}</div>\n        </div>) : null}', slug, "stamp-von-close")
    if v == 1:
        text = rep(text, "<Footage c={c} chapter={chapter} x={92} y={394} w={916} h={424} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={92} y={760} w={916} h={520} dir={dir} />", slug, "v1-foot")
        text = rep(text, '<TNReveal at={26} style={{ position: "absolute", left: 104, top: 1058, width: 900, height: 418, zIndex: 14 }}>',
                   '<TNReveal at={26} style={{ position: "absolute", left: 104, top: 340, width: 900, height: 360, zIndex: 14 }}>', slug, "v1-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={874} h={392} at={40} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={874} h={332} at={40} dir={dir} />", slug, "v1-diag")
    elif v == 2:
        text = rep(text, "<Footage c={c} chapter={chapter} x={92} y={394} w={916} h={424} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={64} y={380} w={430} h={760} dir={dir} />", slug, "v2-foot")
        text = rep(text, '<TNReveal at={26} style={{ position: "absolute", left: 104, top: 1058, width: 900, height: 418, zIndex: 14 }}>',
                   '<TNReveal at={26} style={{ position: "absolute", left: 530, top: 380, width: 470, height: 260, zIndex: 14 }}>', slug, "v2-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={874} h={392} at={40} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={440} h={232} at={40} dir={dir} />", slug, "v2-diag")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={440} h={232} at={40} dir={dir} />\n            </div>\n          </TNPanel>\n        </TNReveal>",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={440} h={232} at={40} dir={dir} />\n            </div>\n          </TNPanel>\n        </TNReveal>\n        <div style={{ position: \"absolute\", left: 530, top: 680, width: 470, zIndex: 22 }}><TNNumbered dir={dir} rows={rows} size={24} /></div>", slug, "v2-num")
    elif v == 3:
        text = rep(text, "<Footage c={c} chapter={chapter} x={92} y={394} w={916} h={424} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={0} y={300} w={1080} h={880} dir={dir} />", slug, "v3-foot")
        text = rep(text, '<TNReveal at={26} style={{ position: "absolute", left: 104, top: 1058, width: 900, height: 418, zIndex: 14 }}>',
                   '<TNReveal at={26} style={{ position: "absolute", left: 90, top: 1120, width: 900, height: 360, zIndex: 14 }}>', slug, "v3-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={874} h={392} at={40} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={874} h={332} at={40} dir={dir} />", slug, "v3-diag")
    if v % 2 == 1:  # prolog band di atas
        text = rep(text, "top: 760, height: 300", "top: 170, height: 300", slug, "prolog-band")
        text = rep(text, "<TNKicker dir={dir} y={802}>PROLOG</TNKicker>", "<TNKicker dir={dir} y={212}>PROLOG</TNKicker>", slug, "prolog-kick")
        text = rep(text, "<TNHeadline dir={dir} y={840} size={56}>", "<TNHeadline dir={dir} y={250} size={56}>", slug, "prolog-head")
        text = rep(text, "top: 1116", "top: 1010", slug, "prolog-sub")
    if v % 2 == 0:  # sesudahnya: footage kanan
        text = rep(text, "<Footage c={c} chapter={{ ...chapter, id: \"sesudahnya\" }} x={64} y={424} w={420} h={590} dir={dir} />",
                   "<Footage c={c} chapter={{ ...chapter, id: \"sesudahnya\" }} x={596} y={424} w={420} h={590} dir={dir} />", slug, "after-swap")
    return text

def vary_ko(text, slug):
    v = seed_of(slug) % 4
    text = rep(text, "KOChips, KOText, KOReveal", "KOText, KOReveal, KOUnifiedGrade", slug, "import")
    text = rep(text, "<KOBg dir={dir} />", "<KOBg dir={dir} />\n      <KOUnifiedGrade />", slug, "grade")
    chips = """        <div style={{ position: "absolute", left: SAFE.left, top: 1016, zIndex: 22, fontFamily: FONT.mono, fontWeight: 700, fontSize: 12, letterSpacing: "0.2em", color: dir.ink, opacity: 0.6 }}>
          YANG PERLU DIINGAT
        </div>
        <KOChips dir={dir} top={1052} rows={rows} />
"""
    text = rep(text, chips, "", slug, "chips-bab")
    if v in (2, 3):
        text = rep(text, "        <BigNumber dir={dir} index={index} />\n", "", slug, "bignum-off")
    if v == 1:
        text = rep(text, '<KOReveal at={14} style={{ position: "absolute", left: SAFE.left, top: 428, width: SAFE.width, height: 566, zIndex: 14 }}>',
                   '<KOReveal at={14} style={{ position: "absolute", left: SAFE.left, top: 360, width: SAFE.width, height: 470, zIndex: 14 }}>', slug, "v1-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={566} at={28} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={440} at={28} dir={dir} />", slug, "v1-diag")
        text = rep(text, "<Footage c={c} chapter={chapter} x={668} y={918} w={352} h={460} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={SAFE.left} y={880} w={SAFE.width} h={520} dir={dir} />", slug, "v1-foot")
    elif v == 2:
        text = rep(text, "<Footage c={c} chapter={chapter} x={668} y={918} w={352} h={460} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={SAFE.left} y={430} w={430} h={760} dir={dir} />", slug, "v2-foot")
        text = rep(text, '<KOReveal at={14} style={{ position: "absolute", left: SAFE.left, top: 428, width: SAFE.width, height: 566, zIndex: 14 }}>',
                   '<KOReveal at={14} style={{ position: "absolute", left: 520, top: 430, width: 500, height: 265, zIndex: 14 }}>', slug, "v2-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={566} at={28} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={470} h={237} at={28} dir={dir} />", slug, "v2-diag")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={470} h={237} at={28} dir={dir} />\n        </KOReveal>",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={470} h={237} at={28} dir={dir} />\n        </KOReveal>\n        <div style={{ position: \"absolute\", left: 520, top: 720, width: 500, zIndex: 22 }}><KOText dir={dir} lines={rows.lines} starts={rows.starts} size={26} /></div>", slug, "v2-num")
    elif v == 3:
        text = rep(text, "<Footage c={c} chapter={chapter} x={668} y={918} w={352} h={460} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={96} y={430} w={900} h={620} dir={dir} />", slug, "v3-foot")
        text = rep(text, '<KOReveal at={14} style={{ position: "absolute", left: SAFE.left, top: 428, width: SAFE.width, height: 566, zIndex: 14 }}>',
                   '<KOReveal at={14} style={{ position: "absolute", left: SAFE.left, top: 1090, width: SAFE.width, height: 400, zIndex: 14 }}>', slug, "v3-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={566} at={28} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={SAFE.width} h={372} at={28} dir={dir} />", slug, "v3-diag")
    if v % 2 == 1:
        text = rep(text, "<Footage c={c} chapter={{ ...chapter, id: \"prolog\" }} x={96} y={456} w={900} h={700} dir={dir} />",
                   "<Footage c={c} chapter={{ ...chapter, id: \"prolog\" }} x={96} y={380} w={900} h={760} dir={dir} />", slug, "prolog-foot")
        text = rep(text, "position: \"absolute\", right: 56, top: 160, width: 138, height: 138",
                   "position: \"absolute\", right: 56, top: 980, width: 138, height: 138", slug, "verdict-stamp-pos")
    return text

def vary_ex(text, slug):
    v = seed_of(slug) % 4
    text = rep(text, "EXChips, EXNumbered, EXReveal", "EXNumbered, EXReveal, EXUnifiedGrade", slug, "import")
    text = rep(text, "<EXBg dir={dir} />", "<EXBg dir={dir} />\n      <EXUnifiedGrade />", slug, "grade")
    chips = """        <div style={{ position: "absolute", left: SAFE.left, top: 356, zIndex: 22, fontFamily: FONT.mono, fontWeight: 700, fontSize: 11.5, letterSpacing: "0.2em", color: dir.muted }}>POIN KUNCI</div>
        <EXChips dir={dir} top={384} rows={rows} />
"""
    text = rep(text, chips, "", slug, "chips-bab")
    bignum = '        <div style={{ position: "absolute", right: 44, top: 118, zIndex: 8, fontFamily: FONT.display, fontWeight: 800, fontSize: 236, lineHeight: 1, color: "transparent", WebkitTextStroke: `2px ${dir.accent}`, opacity: 0.34 }}>{String(chronoIdx + 1).padStart(2, "0")}</div>\n'
    if v in (2, 3):
        text = rep(text, bignum, "", slug, "bignum-off")
    if v == 1:
        text = rep(text, "<Footage c={c} chapter={chapter} x={SAFE.left} y={568} w={1020} h={292} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={SAFE.left} y={900} w={1020} h={420} dir={dir} />", slug, "v1-foot")
        text = rep(text, '<EXReveal at={26} style={{ position: "absolute", left: 60, top: 908, width: 960, height: 470, zIndex: 14 }}>',
                   '<EXReveal at={26} style={{ position: "absolute", left: 60, top: 380, width: 960, height: 460, zIndex: 14 }}>', slug, "v1-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={960} h={470} at={40} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={960} h={430} at={40} dir={dir} />", slug, "v1-diag")
    elif v == 2:
        text = rep(text, "<Footage c={c} chapter={chapter} x={SAFE.left} y={568} w={1020} h={292} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={60} y={390} w={430} h={760} dir={dir} />", slug, "v2-foot")
        text = rep(text, '<EXReveal at={26} style={{ position: "absolute", left: 60, top: 908, width: 960, height: 470, zIndex: 14 }}>',
                   '<EXReveal at={26} style={{ position: "absolute", left: 530, top: 390, width: 490, height: 245, zIndex: 14 }}>', slug, "v2-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={960} h={470} at={40} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={460} h={230} at={40} dir={dir} />", slug, "v2-diag")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={460} h={230} at={40} dir={dir} />\n        </EXReveal>",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={460} h={230} at={40} dir={dir} />\n        </EXReveal>\n        <div style={{ position: \"absolute\", left: 530, top: 660, width: 490, zIndex: 22 }}><EXNumbered dir={dir} lines={rows.lines} starts={rows.starts} size={24} /></div>", slug, "v2-num")
    elif v == 3:
        text = rep(text, "<Footage c={c} chapter={chapter} x={SAFE.left} y={568} w={1020} h={292} dir={dir} />",
                   "<Footage c={c} chapter={chapter} x={SAFE.left} y={360} w={1020} h={560} dir={dir} />", slug, "v3-foot")
        text = rep(text, '<EXReveal at={26} style={{ position: "absolute", left: 60, top: 908, width: 960, height: 470, zIndex: 14 }}>',
                   '<EXReveal at={26} style={{ position: "absolute", left: 60, top: 980, width: 960, height: 400, zIndex: 14 }}>', slug, "v3-rev")
        text = rep(text, "<Diagram c={c} chapter={chapter} dur={dur} w={960} h={470} at={40} dir={dir} />",
                   "<Diagram c={c} chapter={chapter} dur={dur} w={960} h={372} at={40} dir={dir} />", slug, "v3-diag")
    if v % 2 == 1:
        text = rep(text, "<Footage c={c} chapter={{ ...chapter, id: \"prolog\" }} x={SAFE.left} y={392} w={1020} h={568} dir={dir} />",
                   "<Footage c={c} chapter={{ ...chapter, id: \"prolog\" }} x={SAFE.left} y={320} w={1020} h={640} dir={dir} />", slug, "prolog-foot")
        text = rep(text, '<EXReveal at={50} style={{ position: "absolute", left: 250, top: 1048, width: 720, height: 360, zIndex: 14 }}>',
                   '<EXReveal at={50} style={{ position: "absolute", left: 60, top: 1048, width: 720, height: 360, zIndex: 14 }}>', slug, "after-diag")
    return text

VARY = {"timenull": vary_tn, "korex": vary_ko, "excode": vary_ex}

def jitter(text, ch, slug):
    """Micro-variation posisi per slug agar tidak ada layout identik antar-konten."""
    import re as _re
    s = seed_of(slug)
    dtop = ((s >> 3) % 5 - 2) * 10
    dleft = ((s >> 5) % 5 - 2) * 8
    dsize = ((s >> 7) % 3 - 1) * 4
    def bump(pattern, pairs, label):
        nonlocal text
        m = _re.search(pattern, text)
        assert m, f"{slug} [jitter-{label}]: pola tak ditemukan"
        out = m.group(0)
        for gi, dv in sorted(pairs, key=lambda p: -m.start(p[0])):
            val = int(m.group(gi)) + dv
            a, b = m.span(gi)
            out = out[:a - m.start()] + str(val) + out[b - m.start():]
        text = text[:m.start()] + out + text[m.end():]
    if ch == "timenull":
        bump(r'at=\{26\} style=\{\{ position: "absolute", left: (\d+), top: (\d+),', [(1, dleft), (2, dtop)], "tn-reveal")
        bump(r'<TNHeadline dir=\{dir\} y=\{176\} size=\{(\d+)\}>', [(1, dsize)], "tn-head")
    elif ch == "korex":
        bump(r'at=\{14\} style=\{\{ position: "absolute", left: (?:SAFE\.left|\d+), top: (\d+),', [(1, dtop)], "ko-reveal-top")
        bump(r'<KOHeadline dir=\{dir\} y=\{202\} size=\{(\d+)\}>', [(1, dsize)], "ko-head")
    else:
        bump(r'at=\{26\} style=\{\{ position: "absolute", left: (\d+), top: (\d+),', [(1, dleft), (2, dtop)], "ex-reveal")
        bump(r'<EXHeadline dir=\{dir\} y=\{180\} size=\{(\d+)\}>', [(1, dsize)], "ex-head")
    return text

def jitter2(text, ch, slug):
    """Jitter tahap-2 pada anchor berbeda (headline y + prolog footage y). Sekali jalan."""
    import re as _re
    s = seed_of(slug)
    dy = ((s >> 11) % 5 - 2) * 8
    dy2 = ((s >> 13) % 5 - 2) * 12
    def bump(pattern, pairs, label):
        nonlocal text
        m = _re.search(pattern, text)
        assert m, f"{slug} [jitter2-{label}]: pola tak ditemukan"
        out = m.group(0)
        for gi, dv in sorted(pairs, key=lambda p: -m.start(p[0])):
            val = int(m.group(gi)) + dv
            a, b = m.span(gi)
            out = out[:a - m.start()] + str(val) + out[b - m.start():]
        text = text[:m.start()] + out + text[m.end():]
    if ch == "timenull":
        bump(r'id: "prolog" \}\} x=\{0\} y=\{(\d+)\}', [(1, dy2)], "tn-prolog-y")
    elif ch == "korex":
        bump(r'<KOHeadline dir=\{dir\} y=\{(\d+)\} size=\{62\}>', [(1, dy)], "ko-head-y")
        bump(r'id: "prolog" \}\} x=\{96\} y=\{(\d+)\}', [(1, dy2)], "ko-prolog-y")
    else:
        bump(r'id: "prolog" \}\} x=\{SAFE\.left\} y=\{(\d+)\}', [(1, dy2)], "ex-prolog-y")
    return text

def jitter3_ex(text, slug):
    import re as _re
    s = seed_of(slug)
    dv = ((s >> 17) % 5 - 2) * 14
    m = _re.search(r'at=\{50\} style=\{\{ position: "absolute", left: (\d+), top: 1048,', text)
    assert m, f"{slug} [jitter3]: pola tak ditemukan"
    val = int(m.group(1)) + dv
    a, b = m.span(1)
    out = m.group(0)[:a - m.start()] + str(val) + m.group(0)[b - m.start():]
    return text[:m.start()] + out + text[m.end():]

def main():
    wanted = sys.argv[1:]
    if wanted and wanted[0] == "jitter3-only":
        n = 0
        base = ROOT / "src/content" / "excode"
        for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
            cur = (d / "layout.tsx").read_text(encoding="utf-8")
            (d / "layout.tsx").write_text(jitter3_ex(cur, d.name), encoding="utf-8")
            n += 1
        print(f"jitter3 diterapkan: {n} konten excode")
        return
    if wanted and wanted[0] == "jitter2-only":
        slugs = wanted[1:]
        n = 0
        for ch in ["timenull", "korex", "excode"]:
            base = ROOT / "src/content" / ch
            for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
                if slugs and d.name not in slugs: continue
                cur = (d / "layout.tsx").read_text(encoding="utf-8")
                (d / "layout.tsx").write_text(jitter2(cur, ch, d.name), encoding="utf-8")
                n += 1
        print(f"jitter2 diterapkan: {n} konten")
        return
    if wanted and wanted[0] == "jitter-only":
        # Terapkan jitter posisi seeded di atas layout yang sudah bervarian
        # (master asli sudah ikut ter-overwrite pada batch pertama).
        slugs = wanted[1:]
        n = 0
        for ch in ["timenull", "korex", "excode"]:
            base = ROOT / "src/content" / ch
            for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
                if slugs and d.name not in slugs: continue
                cur = (d / "layout.tsx").read_text(encoding="utf-8")
                (d / "layout.tsx").write_text(jitter(cur, ch, d.name), encoding="utf-8")
                n += 1
        print(f"jitter diterapkan: {n} konten")
        return
    n = 0
    for ch in ["timenull", "korex", "excode"]:
        master = (ROOT / "src/content" / ch / MASTER[ch] / "layout.tsx").read_text(encoding="utf-8")
        base = ROOT / "src/content" / ch
        for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
            if wanted and d.name not in wanted: continue
            out = jitter(VARY[ch](master, d.name), ch, d.name)
            (d / "layout.tsx").write_text(out, encoding="utf-8")
            n += 1
    print(f"layout divariasikan: {n} konten")

if __name__ == "__main__":
    main()
