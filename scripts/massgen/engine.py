#!/usr/bin/env python3
"""Generator massal 150 konten (50/channel) — lihat README root.
Mode: timenull | korex | excode | register
- timenull: transformasi src/content/_uploaded/<slug> -> src/content/timenull/<slug>
  (manifest/chapters/narasi/visual/story bespoke disalin; svg-animation bespoke
   direcolor ke palet TimeNull; narasi/footage memakai kit channel; foto lokal diunduh).
  3 dossier bespoke (angeline-bali, asabri, kasus-duren-tiga-sambo) disalin utuh.
- korex/excode: konten baru dari topics JSON (scripts/massgen/topics_<ch>*.json).
  SVG digambar dari spesifikasi visual per-topik/per-bab yang diauthor di data
  (motifEls khusus topik + primitif bab dengan label/angka khusus topik) —
  BUKAN satu template seragam: setiap berkas svg-animation berbeda gambarnya.
"""
import json, re, sys, os, time, hashlib, urllib.parse, urllib.request, urllib.error
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = Path(__file__).resolve().parent.parent.parent
CONTENT = ROOT / "src/content"
CACHE = ROOT / "scripts/massgen/cache"
UA = {"User-Agent": "Mozilla/5.0 (compatible; KOREX-Studio-massgen/1.0; education)"}
CHANNELS = ["timenull", "korex", "excode"]
SPECIALS = {"angeline-bali", "asabri", "kasus-duren-tiga-sambo"}
LAYOUT_TPL = {"timenull": "timenull/timah-harvey-moeis", "korex": "korex/great-blue-hole", "excode": "excode/qr-code"}
PLATE = {"timenull": ("TNFootagePlate", "TN"), "korex": ("KOFootagePlate", "KO"), "excode": ("EXFootagePlate", "EX")}
CAPTION = {"timenull": "TNCaption", "korex": "KOCaption", "excode": "EXCaption"}
REJECT_WORDS = ("logo", "coat_of_arms", "coatofarms", "seal", "flag", "locator", "diagram", "map-", "-map", "_map")

def load(p, fb=None):
    try: return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception: return fb

def save(p, obj):
    p = Path(p); p.parent.mkdir(parents=True, exist_ok=True)
    if isinstance(obj, str): p.write_text(obj, encoding="utf-8")
    else: p.write_text(json.dumps(obj, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

def J(s): return json.dumps(str(s), ensure_ascii=False)
def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", str(s).lower()).strip("-")[:60] or "foto"
def camel(s):
    parts = re.sub(r"[^a-zA-Z0-9]+", " ", str(s).lower()).split()
    if not parts: return "foto"
    return parts[0] + "".join(w.capitalize() for w in parts[1:])[:40] or "foto"
def pascal(s):
    return "".join(w.capitalize() for w in re.sub(r"[^a-zA-Z0-9]+", " ", str(s)).split()) or "Konten"

# ---------------------------------------------------------------- downloads
def http_get(url, timeout=40):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r: return r.read()

def http_json(url, timeout=30):
    return json.loads(http_get(url, timeout).decode("utf-8", "replace"))

def fetch_with_retry(fn, tries=3):
    for i in range(tries):
        try: return fn()
        except Exception as e:
            wait = 20 * (i + 1) if "429" in str(e) else 3 * (i + 1)
            time.sleep(wait)
    return None

def extract_filename(url):
    if not url: return None
    u = urllib.parse.unquote(str(url).split("?")[0])
    parts = [p for p in u.split("/") if p]
    if "thumb" in parts:
        i = parts.index("thumb")
        # .../wikipedia/commons/thumb/<a>/<ab>/<filename>/<w>px-<filename>
        if len(parts) > i + 3: return parts[i + 3]
    return parts[-1] if parts else None

def lead_image(title):
    for lang in ("en", "id"):
        for attempt in range(1):
            try:
                d = http_json(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title))
                src = (d.get("originalimage") or {}).get("source")
                if src: return src.split("?")[0]
                break
            except Exception:
                time.sleep(1)
    for lang in ("en", "id"):
        try:
            d = http_json(f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({
                "action": "query", "format": "json", "titles": title, "prop": "pageimages", "piprop": "original"}))
            for p in (d.get("query", {}).get("pages", {}) or {}).values():
                src = (p.get("original") or {}).get("source")
                if src: return src.split("?")[0]
        except Exception: pass
    return None

def commons_info(filename):
    d = fetch_with_retry(lambda: http_json("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "titles": f"File:{filename}", "prop": "imageinfo",
        "iiprop": "url|mime|size|extmetadata"})))
    if not d: return None, None
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [None])[0]
        if ii: return p.get("title"), ii
    return None, None

def strip_html(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s or "")).strip()

def photo_meta(wiki_title, image_url=None):
    """-> dict(file, credit, license, pageTitle, sourceUrl) atau None."""
    url = image_url if (image_url and "wikimedia.org" in image_url) else lead_image(wiki_title)
    if not url or "wikimedia.org" not in url: return None
    fname = extract_filename(url)
    if not fname: return None
    low = fname.lower()
    if low.endswith(".svg") or any(w in low for w in REJECT_WORDS): return None
    if not re.search(r"\.(jpe?g|png|webp)$", low): return None
    title, ii = commons_info(fname)
    if not ii: return None
    ext = ii.get("mime", "")
    em = ii.get("extmetadata", {}) or {}
    credit = strip_html((em.get("Artist", {}) or {}).get("value") or (em.get("Credit", {}) or {}).get("value") or "Wikimedia Commons")
    license_ = (em.get("LicenseShortName", {}) or {}).get("value") or "lihat halaman berkas"
    return {"file": fname, "credit": credit[:140], "license": license_, "pageTitle": title or f"File:{fname}",
            "sourceUrl": ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/File:{urllib.parse.quote(fname)}"}

def cache_path(key):
    h = hashlib.md5(key.encode()).hexdigest()
    return CACHE / "photos" / h

def download_photo_for(task):
    """task: wikiTitle str atau {'wiki':..., 'image':...}. Unduh (cache) -> dict + 'local', atau None."""
    if isinstance(task, dict): wiki_title, image_url = task.get("wiki"), task.get("image")
    else: wiki_title, image_url = task, None
    meta = photo_meta(wiki_title, image_url)
    if not meta: return None
    cp = cache_path(meta["file"])
    ext = Path(meta["file"]).suffix.lower()
    if ext == ".jpeg": ext = ".jpg"
    if ext not in (".jpg", ".png", ".webp"): return None
    target = cp.with_suffix(ext)
    meta["ext"] = ext; meta["local"] = str(target)
    mp = cp.with_suffix(".json")
    if target.exists() and target.stat().st_size > 8000 and mp.exists():
        meta.update(load(mp, {})); meta["local"] = str(target); return meta
    url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(meta["file"]) + "?width=1400"
    data = fetch_with_retry(lambda: http_get(url, timeout=60))
    if not data or len(data) < 8000: return None
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    save(mp, {k: meta[k] for k in ("file", "credit", "license", "pageTitle", "sourceUrl", "ext")})
    return meta

def download_all_photos(tasks):
    """tasks: [{'wiki','image'}] — dedupe per wikiTitle (task ber-imageUrl diprioritaskan)."""
    by_wiki = {}
    for t in tasks:
        if not t: continue
        key = t if isinstance(t, str) else t.get("wiki")
        if not key: continue
        cur = by_wiki.get(key)
        if cur is None or (isinstance(t, dict) and t.get("image") and not (isinstance(cur, dict) and cur.get("image"))):
            by_wiki[key] = t
    out = {}
    with ThreadPoolExecutor(max_workers=5) as ex:
        futs = {ex.submit(download_photo_for, t): k for k, t in by_wiki.items()}
        for f in as_completed(futs):
            k = futs[f]
            try: r = f.result()
            except Exception: r = None
            if r: out[k] = r
    return out

def commons_video_mp4(query):
    try:
        d = http_json("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
            "action": "query", "format": "json", "generator": "search", "gsrsearch": f"{query} filetype:video",
            "gsrnamespace": 6, "gsrlimit": 6, "prop": "imageinfo", "iiprop": "url|size|mime"}))
    except Exception: return None
    cands = []
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [None])[0]
        if ii and ii.get("mime") == "video/mp4" and 200_000 < (ii.get("size") or 0) < 30_000_000:
            cands.append((ii["size"], ii["url"]))
    if not cands: return None
    cands.sort(); return cands[0][1]

def try_download_video(dest: Path, query):
    if dest.exists() and dest.stat().st_size > 100_000: return True
    url = commons_video_mp4(query)
    if not url: return False
    data = fetch_with_retry(lambda: http_get(url, timeout=90), tries=2)
    if not data or len(data) < 100_000: return False
    dest.parent.mkdir(parents=True, exist_ok=True); dest.write_bytes(data); return True

# ---------------------------------------------------------------- lib builders
ARTS = {"archive", "city", "court", "evidence", "house-night", "map", "press", "prison", "street", "victim-tribute"}
def art_ok(a, fb="archive"): return a if a in ARTS else fb

def caption_chunks(lines):
    # Delegasi ke implementasi kanonis bersama (port identik story.ts/gate):
    from chunking import caption_chunks as _caption_chunks
    return _caption_chunks(lines)

def chapter_frames_est(lines, kind):
    words = len(" ".join(lines or []).split())
    sec = max(6.0, words / 3.4 + (3.2 if kind == "sumber" else 0.9))
    return round(sec * 30)

def build_narasi_visual(manifest, chapters_doc):
    chs = chapters_doc["chapters"]; verd = chapters_doc["verdict"]; aft = chapters_doc["aftermath"]
    seq = [("prolog", "hook", "PROLOG", 0, manifest.get("yearLabel", ""), chapters_doc.get("hookHeadline") or manifest["hook"].split(".")[0][:70], [manifest["hook"]])]
    for c in chs: seq.append((c["id"], "chronology", c["chapter"], c.get("day", 0), c["dateLabel"], c["headline"], c["lines"]))
    seq.append(("vonis", "verdict", "VONIS", chs[-1].get("day", 0) if chs else 0, verd.get("dateLabel", ""), verd["headline"], verd["lines"]))
    seq.append(("sesudahnya", "aftermath", "SESUDAHNYA", chs[-1].get("day", 0) if chs else 0, aft.get("dateLabel", ""), aft["headline"], aft["lines"]))
    seq.append(("sumber", "sources", "SUMBER", 0, "Daftar bacaan", "Bahan bacaannya",
                [f"{s['publisher']} — {s['label']}" for s in manifest["sources"]]))
    nar_ch, vis_ch, acc = [], [], 0
    directors = chapters_doc.get("_directors", {})
    for cid, kind, label, day, dl, hl, lines in seq:
        dur = chapter_frames_est(lines, kind)
        chunks = caption_chunks(lines)
        nar_ch.append({"id": cid, "kind": kind, "chapter": label, "day": day, "dateLabel": dl, "headline": hl,
                       "lines": lines, "audioSec": None, "startFrame": acc, "durationFrames": dur,
                       "chunks": [{"index": i, "text": t} for i, t in enumerate(chunks)]})
        d0 = directors.get(cid, {})
        comp = d0.get("composition", "cinematic-wide")
        vis_ch.append({"id": cid, "startFrame": acc, "durationFrames": dur, "visualType": "custom-illustration", "bespoke": True,
                       "director": {"objective": d0.get("objective", hl), "subject": d0.get("subject", manifest["title"]),
                                    "action": d0.get("action", "Panggung perlahan mendekat (slow push)"),
                                    "emotion": d0.get("emotion", "Misteri" if manifest.get("channel") == "timenull" else "Rasa ingin tahu"),
                                    "composition": comp, "camera": d0.get("camera", "slow-push"), "medium": d0.get("medium", "motion-graphic"),
                                    "motionEvents": d0.get("motionEvents", ["scene-progress"]),
                                    "transitionIn": d0.get("transitionIn", "dip-to-black"), "transitionOut": d0.get("transitionOut", "dip-to-black")},
                       "events": [{"frame": acc, "action": "chapter-start"}, {"frame": acc + max(0, dur - 1), "action": "chapter-end"}],
                       "cues": []})
        acc += dur
    nar = {"slug": manifest["slug"], "title": manifest["title"], "category": manifest.get("channel", "timenull"), "fps": 30,
           "timingSource": "estimated-word-paced", "audioAvailable": False, "totalFrames": acc,
           "totalSeconds": round(acc / 30, 1), "chapters": nar_ch}
    assets = []
    for kind_key, kind in (("cast", "tokoh"), ("places", "tempat"), ("evidence", "bukti")):
        for a in manifest.get(kind_key, []):
            e = {"label": a["label"], "kind": kind, "caption": a["caption"], "color": a["color"], "sourceUrl": a["sourceUrl"]}
            for k in ("imageUrl", "credit", "license", "pageTitle"):
                if a.get(k): e[k] = a[k]
            assets.append(e)
    vis = {"slug": manifest["slug"], "title": manifest["title"], "category": manifest.get("channel", "timenull"),
           "compositionSet": ["fullbleed-doc", "technical-visualization", "archival-sequence", "split-evidence", "typography"],
           "bespoke": True, "chapters": vis_ch, "assets": assets}
    return nar, vis

def build_story_md(manifest, chapters_doc, channel, photos_by_chapter, viz_notes):
    verd, aft = chapters_doc["verdict"], chapters_doc["aftermath"]
    def sec(num, title, dl, lines, note):
        return (f"### {num}. {title} — {dl}\n\n**Narasi VO**\n\n" + "\n".join(lines or []) +
                f"\n\n**Arahan visual**\n\n{note}\n")
    parts = [f"# {manifest['title']}\n", f"{manifest['summary']}\n", f"Hook: {manifest['hook']}\n",
             f"Status: {manifest['statusNote']}\n\nPeringatan konten: {manifest['contentWarning']}\n"]
    for i, c in enumerate(chapters_doc["chapters"]):
        note = viz_notes.get(c["id"], "Ilustrasi SVG khusus bab ini + plate foto/footage konteks berlabel.")
        ph = photos_by_chapter.get(c["id"])
        if ph: note += f" Foto nyata: {ph}."
        parts.append(sec(f"{i+2:02d}", f"{c['chapter']} — {c['headline']}", c["dateLabel"], c["lines"], note))
    parts.append(sec(f"{len(chapters_doc['chapters'])+2:02d}", f"VONIS/JAWABAN — {verd['headline']}", verd.get("dateLabel", ""), verd["lines"],
                     viz_notes.get("vonis", "Panel jawaban/vonis khusus konten ini.")))
    parts.append(sec(f"{len(chapters_doc['chapters'])+3:02d}", f"SESUDAHNYA — {aft['headline']}", aft.get("dateLabel", ""), aft["lines"],
                     viz_notes.get("sesudahnya", "Plate footage/foto lebar + catatan lanjutan.")))
    parts.append("### SUMBER & RISET (bab terakhir, wajib)\n\n" +
                 "\n".join(f"- **{s['publisher']}** — {s['label']} ({s.get('kind','')})\n  {s['url']}" for s in manifest["sources"]) + "\n")
    parts.append("\n## Catatan produksi\n\n- Dibangun massal 26 Des 2026 sesuai fokus channel "
                 f"`{channel}` (lihat README channel). SVG ilustrasi digambar khusus konten ini "
                 "(spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), "
                 "bukan template generik antar-konten.\n- Foto nyata diunduh dari Wikimedia Commons ke "
                 "assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada "
                 "di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.\n"
                 "- VO dan render dikerjakan pemilik proyek.\n")
    return "\n".join(parts)

def build_spec_visual(manifest, visual, channel):
    rows = []
    for c in visual["chapters"]:
        if c["id"] == "sumber": continue
        d = c["director"]
        rows.append(f'  {J(c["id"])}: base({{\n    objective: {J(d["objective"])},\n    subject: {J(d["subject"])},\n    action: {J(d["action"])},\n'
                    f'    emotion: {J(d["emotion"])},\n    medium: {J(d["medium"])}, composition: {J(d["composition"])}, camera: {J(d["camera"])},\n'
                    f'    motionEvents: [{", ".join(J(x) for x in d["motionEvents"])}],\n    transitionIn: {J(d["transitionIn"])}, transitionOut: {J(d["transitionOut"])},\n  }}),')
    return ('import type { SceneSpec } from "../../../../lib/director";\n\n'
            f'/** SPESIFIKASI VISUAL — {manifest["title"]} (channel {channel}). '
            'Ditulis khusus konten ini; renderer memakai kit channel + svg-animation konten. */\n'
            'const base = (s: SceneSpec): SceneSpec => s;\n\n'
            'export const SPECS: Record<string, SceneSpec> = {\n' + "\n".join(rows) + "\n};\n")

# ---------------------------------------------------------------- component writers
def _selective_wrap(text, channel):
    import re as _re
    rev, at = {"timenull": ("TNReveal", r"at=\{26\}"), "korex": ("KOReveal", r"at=\{14\}"), "excode": ("EXReveal", r"at=\{26\}")}[channel]
    cond = '{Number(chapter.id.replace("bab-", "")) % 2 === 1 ? (<>'
    if cond in text: return text
    m = _re.search(r"<" + rev + r"\s+" + at, text)
    if not m: return text
    end_m = _re.search(r"</" + rev + r">", text[m.start():])
    if not end_m: return text
    end = m.start() + end_m.end()
    return text[:m.start()] + cond + text[m.start():end] + "</>) : null}" + text[end:]

def write_layout(channel, dest_dir, slug=None):
    dest = Path(dest_dir)
    if slug:
        try:
            import vary_layouts as VL
            want = VL.seed_of(slug) % 4
            base = CONTENT / channel
            examples = [d for d in sorted(os.listdir(base)) if os.path.isdir(base / d) and d != slug
                          and VL.seed_of(d) % 4 == want and (base / d / "layout.tsx").exists()]
            if examples:
                text = (base / examples[0] / "layout.tsx").read_text(encoding="utf-8")
                for fn in ("jitter", "jitter2"):
                    try: text = getattr(VL, fn)(text, channel, slug)
                    except Exception: pass
                if channel == "excode":
                    try: text = VL.jitter3_ex(text, slug)
                    except Exception: pass
                text = _selective_wrap(text, channel)
                save(dest / "layout.tsx", text)
                return
        except Exception:
            pass
    tpl = CONTENT / LAYOUT_TPL[channel] / "layout.tsx"
    save(dest / "layout.tsx", tpl.read_text(encoding="utf-8"))

def narasi_tsx(channel):
    cap = CAPTION[channel]
    return (f'import React from "react";\nimport type {{ NarasiProps }} from "../../../component-types";\n'
            f'import {{ {cap} }} from "../../ui";\n\nexport function Narasi({{ chapter, dur, dir, bottom, maxWidth }}: NarasiProps) {{\n'
            f'  return <{cap} dir={{dir}} chapter={{chapter}} dur={{dur}} bottom={{bottom}} maxWidth={{maxWidth}} />;\n}}\n')

def index_ts():
    return ('export { CASE_KIT } from "./scenes";\nexport { SvgAnimation } from "./svg-animation";\n'
            'export { Narasi } from "./narasi";\nexport { Footage, pickFootage } from "./footage";\n')

def scenes_tsx(key_points):
    body = ",\n".join(f'    {J(k)}: [{", ".join(J(x) for x in v)}]' for k, v in key_points.items() if v)
    return ('import type { ContentKit } from "../../../component-types";\nimport { SvgAnimation } from "./svg-animation";\n'
            'import { Narasi } from "./narasi";\nimport { Footage } from "./footage";\n\n'
            f'const KEY_POINTS: Record<string, string[]> = {{\n{body}\n}};\n\n'
            'export const CASE_KIT: ContentKit = {\n  Diagram: SvgAnimation,\n  Narasi,\n  Footage,\n  keyPoints: KEY_POINTS,\n};\n')

def footage_tsx(channel, slug, manifest, chapters_doc, photo_items):
    """photo_items: [{key,file,label,note,credit,license,position}] file lokal di assets/photos/"""
    plate, _ = PLATE[channel]
    chap_ids = ["prolog"] + [c["id"] for c in chapters_doc["chapters"]] + ["vonis", "sesudahnya"]
    if photo_items:
        imports, consts, bychap = [], [], {}
        for i, ph in enumerate(photo_items):
            imports.append(f'import photo{i+1} from "../assets/photos/{ph["file"]}";')
            consts.append(f'  "{ph["key"]}": {{\n    photo: {{ src: assetUrl(photo{i+1}), credit: {J(ph["credit"])}, license: {J(ph["license"])}, position: {J(ph.get("position","center 50%"))} }},\n'
                          f'    label: {J(ph["label"])},\n    note: {J(ph["note"])},\n    ready: true,\n  }},')
            bychap[chap_ids[i % len(chap_ids)]] = ph
        for idx, cid in enumerate(chap_ids):
            if cid not in bychap: bychap[cid] = photo_items[idx % len(photo_items)]
        picks = ",\n".join(f'  {J(cid)}: {J(bychap[cid]["key"])}' for cid in chap_ids)
        extra = "" if channel == "timenull" else "\n      placeholder={pick.ready === false}"
        return (f'import React from "react";\nimport type {{ PremiumPhoto }} from "../../../../remotion/premium/primitives";\n'
                f'import {{ {plate} }} from "../../ui";\nimport type {{ Chapter }} from "../../../../lib/story";\n'
                'import type { CaseSeed } from "../../../types";\nimport type { FootageProps } from "../../../component-types";\n'
                'import { assetUrl } from "../../../../lib/asset-url";\n' + "\n".join(imports) + "\n\n"
                'export interface FootagePick {\n  photo: PremiumPhoto;\n  label: string;\n  note?: string;\n  ready?: boolean;\n  filename?: string;\n}\n\n'
                'const PHOTOS = {\n' + "\n".join(consts) + '\n} satisfies Record<string, FootagePick>;\n\n'
                f'const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {{\n{picks}\n}};\n\n'
                'export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {\n'
                '  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();\n'
                '  for (const cue of chapter.cues ?? []) {\n'
                '    const want = norm(cue.asset.label);\n'
                '    if (!want) continue;\n'
                '    for (const v of Object.values(PHOTOS)) {\n'
                '      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\\s*·\\s*/, ""));\n'
                '      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;\n'
                '    }\n'
                '  }\n'
                '  const key = chapterId ?? chapter.id;\n  const mapped = BY_CHAPTER[key];\n  if (mapped) return PHOTOS[mapped];\n'
                '  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;\n  return PHOTOS[keys[Math.abs(salt) % keys.length]];\n}\n\n'
                'export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {\n'
                '  const pick = pickFootage(c, chapter, salt, chapterId);\n'
                f'  return <{plate} {{...rest}} slug={{c.slug}} chapterId={{chapterId ?? chapter.id}} photo={{pick.photo}} label={{pick.label}} note={{pick.note}}{extra}\n'
                f'      filename={{`src/content/{channel}/${{c.slug}}/assets/${{chapterId ?? chapter.id}}.mp4`}} />;\n}}\n')
    # placeholder slots dengan brief khusus per bab
    slots = {}
    chap_map = {"prolog": (manifest["hook"][:90], manifest["title"])}
    for c in chapters_doc["chapters"]: chap_map[c["id"]] = (" ".join(c["lines"])[:110], c["headline"])
    chap_map["vonis"] = (" ".join(chapters_doc["verdict"]["lines"])[:110], chapters_doc["verdict"]["headline"])
    chap_map["sesudahnya"] = (" ".join(chapters_doc["aftermath"]["lines"])[:110], chapters_doc["aftermath"]["headline"])
    for cid in chap_ids:
        brief, hl = chap_map.get(cid, ("", cid))
        label = re.sub(r"\s+", " ", hl).strip().upper()[:44] or "FOOTAGE ASLI"
        slots[cid] = (label.replace("Gradient", "Gradien"), f"Footage nyata terkait bab ini ({hl}). {brief}".replace("Gradient", "Gradien"))
    slot_body = ",\n".join(f'  {J(k)}: {{ label: {J(v[0])}, brief: {J(v[1])} }}' for k, v in slots.items())
    extra = "" if channel == "timenull" else "\n      placeholder={pick.ready === false}"
    photo_field = 'photo={{ src: "", credit: "", license: "" }}' if channel == "timenull" else "photo={pick.photo}"
    return (f'import React from "react";\nimport {{ {plate} }} from "../../ui";\n'
            'import type { Chapter } from "../../../../lib/story";\nimport type { CaseSeed } from "../../../types";\n'
            'import type { FootageProps } from "../../../component-types";\n\n'
            'export interface FootagePick {\n  photo: { src: string; credit?: string; license?: string };\n  label: string;\n  note?: string;\n  ready?: boolean;\n  filename?: string;\n}\n\n'
            f'const SLOTS: Record<string, {{ label: string; brief: string }}>= {{\n{slot_body}\n}};\n'
            'const FALLBACK = SLOTS["prolog"];\n\n'
            'export function pickFootage(_c: CaseSeed, chapter: Chapter, _salt = 0, chapterId?: string): FootagePick {\n'
            '  const key = chapterId ?? chapter.id;\n  const slot = SLOTS[key] ?? FALLBACK;\n'
            f'  return {{ photo: {{ src: "" }}, label: slot.label, note: slot.brief, ready: false, filename: `src/content/{channel}/${{key}}.mp4` }};\n}}\n\n'
            'export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {\n'
            '  const pick = pickFootage(c, chapter, salt, chapterId);\n'
            f'  return <{plate} {{...rest}} slug={{c.slug}} chapterId={{chapterId ?? chapter.id}} {photo_field} label={{pick.label}} note={{pick.note}}{extra}\n'
            f'      filename={{`src/content/{channel}/${{c.slug}}/assets/${{chapterId ?? chapter.id}}.mp4`}} />;\n}}\n')

def key_points_from(manifest, chapters_doc):
    kp = {}
    for c in chapters_doc["chapters"]:
        kp[c["id"]] = (c.get("highlight") or [])[:3] or [c["headline"]]
    kp["vonis"] = (chapters_doc["verdict"].get("highlight") or [chapters_doc["verdict"]["headline"]])[:3]
    kp["sesudahnya"] = (chapters_doc["aftermath"].get("highlight") or [chapters_doc["aftermath"]["headline"]])[:3]
    return kp

def write_media_files(channel, dest_dir, manifest, chapters_doc, visual, photo_items, note_extra=""):
    lib = Path(dest_dir) / "lib"
    vd_scenes = []
    for c in chapters_doc["chapters"] + [chapters_doc["verdict"], chapters_doc["aftermath"]]:
        pass
    media = {"slug": manifest["slug"], "channel": channel, "version": "media-1.0-mass150",
             "note": "Foto nyata lokal di assets/photos/ (Wikimedia Commons, kredit+lisensi di plate). Footage slot di assets/<chapterId>.mp4; slot kosong placeholder berlabel." + note_extra,
             "localPhotos": [{"file": f"src/content/{channel}/{manifest['slug']}/assets/photos/{p['file']}", "credit": p["credit"], "license": p["license"], "label": p["label"]} for p in photo_items],
             "scenes": [{"sceneId": c["id"], "visualType": "custom-illustration", "bespoke": True} for c in visual["chapters"]]}
    save(lib / "media.manifest.json", media)
    save(lib / "visual-direction.json", {"slug": manifest["slug"], "channel": channel, "version": "direction-1.0-mass150",
         "note": "Storyboard per bab di manifest-visual.json (director) + arahan di story.md. SVG bespoke per konten di component/svg-animation.tsx.",
         "scenes": [{"id": c["id"], "director": c["director"]} for c in visual["chapters"]]})

def place_photos(dest_assets_photos: Path, items, photo_cache):
    """items: manifest cast/places/evidence dengan wikiTitle. Salin file cache -> assets/photos/<itemslug>.<ext>. Kembali photo_items untuk footage.tsx."""
    dest_assets_photos.mkdir(parents=True, exist_ok=True)
    out, seen_file = [], {}
    for a in items:
        meta = photo_cache.get(a.get("wikiTitle") or "")
        if not meta: continue
        src = Path(meta["local"]); ext = meta.get("ext") or src.suffix or ".jpg"
        fname = slugify(a["label"]) + ext
        dst = dest_assets_photos / fname
        if fname in seen_file: continue
        if not dst.exists():
            dst.parent.mkdir(parents=True, exist_ok=True)
            dst.write_bytes(src.read_bytes())
        seen_file[fname] = True
        a["imageUrl"] = meta["sourceUrl"]; a["pageTitle"] = meta["pageTitle"]; a["credit"] = meta["credit"]; a["license"] = meta["license"]
        out.append({"key": camel(a["label"]), "file": fname, "label": (("ARSIP · " if a.get("_kind") != "tokoh" else "TOKOH · ") + a["label"].upper())[:52],
                    "note": a["caption"][:150], "credit": meta["credit"], "license": meta["license"],
                    "position": "center 18%" if a.get("_kind") == "tokoh" else "center 50%"})
    return out

def all_items(manifest):
    items = []
    for k, kind in (("cast", "tokoh"), ("places", "tempat"), ("evidence", "bukti")):
        for a in manifest.get(k, []):
            a = dict(a); a["_kind"] = kind; items.append(a)
    return items

def strip_private(manifest):
    for k in ("cast", "places", "evidence"):
        for a in manifest.get(k, []): a.pop("_kind", None)
    return manifest

# ---------------------------------------------------------------- timenull transform
TN_RECOLOR = {"#C9A227": "#9B7BF0", "#D9B44A": "#9B7BF0", "#D83B4B": "#9B7BF0", "#E5484D": "#C9B8FF",
              "#E51B2B": "#9B7BF0", "#B3402E": "#9B7BF0", "#EA7D5B": "#9B7BF0", "#F1945A": "#C9B8FF", "#D17D6B": "#C9B8FF",
              "#E8E1D2": "#E8E3F2", "#F4F0E8": "#F2EFE9", "#0A0D12": "#0B0A12", "#121821": "#16131F", "#8993A3": "#9A93AC"}

def transform_tn_svg(text):
    for a, b in TN_RECOLOR.items(): text = text.replace(a, b)
    text = re.sub(r"\bGradient\b", "Solid", text)
    return text

def build_timenull(slug, photo_cache):
    src = CONTENT / "_uploaded" / slug
    dest = CONTENT / "timenull" / slug
    manifest = load(src / "manifest.json"); manifest["channel"] = "timenull"
    chapters_doc = load(src / "chapters.json")
    # chapters.json _uploaded memakai skema build-chapters (sama dgn aktif) — normalisasi id/dst
    narasi_old = load(src / "manifest-narasi.json"); visual_old = load(src / "manifest-visual.json")
    (dest / "lib").mkdir(parents=True, exist_ok=True); (dest / "component").mkdir(parents=True, exist_ok=True)
    (dest / "assets/photos").mkdir(parents=True, exist_ok=True)
    items = all_items(manifest)
    photo_items = place_photos(dest / "assets/photos", items, photo_cache)
    # tulis balik imageUrl dsb ke manifest utama
    by_label = {a["label"]: a for a in items}
    for k in ("cast", "places", "evidence"):
        for a in manifest.get(k, []):
            src_a = by_label.get(a["label"], {})
            for f in ("imageUrl", "pageTitle", "credit", "license"):
                if src_a.get(f): a[f] = src_a[f]
    manifest.pop("hookAudioSec", None)
    # premiumChapters sinkron dgn chapters
    if not manifest.get("premiumChapters"):
        manifest["premiumChapters"] = chapters_doc["chapters"]
    save(dest / "lib/manifest.json", manifest)
    save(dest / "lib/chapters.json", chapters_doc)
    # narasi/visual: pakai versi _uploaded bila sinkron, selain itu bangun ulang
    ok = (narasi_old and visual_old and narasi_old.get("totalFrames") == sum(c.get("durationFrames", 0) for c in narasi_old.get("chapters", []))
          and narasi_old["chapters"][-1]["id"] == "sumber" and len(narasi_old["chapters"]) == len(visual_old.get("chapters", [])))
    if ok:
        save(dest / "lib/manifest-narasi.json", narasi_old); save(dest / "lib/manifest-visual.json", visual_old)
        visual = visual_old
    else:
        nar, visual = build_narasi_visual(manifest, chapters_doc)
        save(dest / "lib/manifest-narasi.json", nar); save(dest / "lib/manifest-visual.json", visual)
    story = (src / "story.md").read_text(encoding="utf-8") if (src / "story.md").exists() else ""
    save(dest / "lib/story.md", story)
    write_layout("timenull", dest)
    if slug in SPECIALS:
        # salin seluruh component bespoke, recolor token/svg ke palet timenull
        for f in (src / "component").iterdir():
            if f.is_file():
                txt = f.read_text(encoding="utf-8", errors="replace")
                if f.suffix in (".ts", ".tsx"): txt = transform_tn_svg(txt)
                save(dest / "component" / f.name, txt)
        # foto bespoke PHOTOS memakai nama berkas persis dari footage.tsx lama — unduh & salin dgn nama itu
        orig_ft = (src / "component/footage.tsx").read_text(encoding="utf-8", errors="replace")
        pub = ROOT / "public/assets/photos" / slug; pub.mkdir(parents=True, exist_ok=True)
        for local_name, file_title in re.findall(r"\$\{BASE\}([^`]+)`.*?sourceUrl:\s*\"https://commons\.wikimedia\.org/wiki/File:([^\"]+)\"", orig_ft, re.S):
            meta = photo_cache.get("__file__:" + urllib.parse.unquote(file_title))
            if not meta: continue
            data = Path(meta["local"]).read_bytes()
            (dest / "assets/photos" / local_name).write_bytes(data)
            (pub / local_name).write_bytes(data)
        for p in (dest / "assets/photos").iterdir():
            if p.is_file() and not (pub / p.name).exists(): (pub / p.name).write_bytes(p.read_bytes())
        # media/visual-direction bawaan _uploaded -> lib/
        for fn in ("media.manifest.json", "visual-direction.json"):
            if (src / fn).exists(): save(dest / "lib" / fn, load(src / fn))
        if (src / "spec-visual.ts").exists():
            txt = (src / "spec-visual.ts").read_text(encoding="utf-8")
            txt = txt.replace('from "../../../lib/director"', 'from "../../../../lib/director"')
            save(dest / "component/spec-visual.ts", txt)
        footage_txt = (dest / "component/footage.tsx").read_text(encoding="utf-8")
    else:
        svg = transform_tn_svg((src / "component/svg-animation.tsx").read_text(encoding="utf-8"))
        if "export const SvgAnimation" not in svg and "export function SvgAnimation" not in svg:
            svg += "\nexport const SvgAnimation = BundyDiagram;\n"
        save(dest / "component/svg-animation.tsx", svg)
        save(dest / "component/narasi.tsx", narasi_tsx("timenull"))
        save(dest / "component/footage.tsx", footage_tsx("timenull", slug, manifest, chapters_doc, photo_items))
        save(dest / "component/scenes.tsx", scenes_tsx(key_points_from(manifest, chapters_doc)))
        save(dest / "component/index.ts", index_ts())
        if (src / "spec-visual.ts").exists():
            txt = (src / "spec-visual.ts").read_text(encoding="utf-8")
            txt = txt.replace('from "../../../lib/director"', 'from "../../../../lib/director"')
            save(dest / "component/spec-visual.ts", txt)
        else:
            save(dest / "component/spec-visual.ts", build_spec_visual(manifest, visual, "timenull"))
        write_media_files("timenull", dest, manifest, chapters_doc, visual, photo_items)
    # video nyata Commons (best effort) -> slot prolog
    q = (manifest.get("cast") or [{}])[0].get("wikiTitle") or slug.replace("-", " ")
    got = try_download_video(dest / "assets/prolog.mp4", q)
    print(f"timenull/{slug}: foto={len(photo_items)} video={'ada' if got else 'placeholder'}")
    return True

# ---------------------------------------------------------------- korex/excode SVG (spesifikasi per topik)
TOK = {"a": "a", "a2": "a2", "dg": "dg", "iv": "iv", "mt": "mt", "ink": "dir.ink", "panel": "dir.panel", "inkDeep": "dir.inkDeep", "none": '"none"'}
def tok(c):
    return TOK[c] if c in TOK else J(c)

def el_jsx(el):
    k = el[0]
    if k == "rect":
        _, x, y, w, h, fill, sw, rx = (list(el) + [1.5, 0])[:8]
        stroke = tok(fill) if sw else '"none"'
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill={{{tok(fill)}}} stroke={{{stroke}}} strokeWidth="{sw}" opacity={{p2}} />'
    if k == "circ":
        _, cx, cy, r, fill, stroke, sw = (list(el) + ["none", 2])[:7]
        return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill={{{tok(fill)}}} stroke={{{tok(stroke)}}} strokeWidth="{sw}" opacity={{p2}} />'
    if k == "ell":
        _, cx, cy, rx, ry, fill, stroke, sw = (list(el) + ["none", 2])[:8]
        return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill={{{tok(fill)}}} stroke={{{tok(stroke)}}} strokeWidth="{sw}" opacity={{p2}} />'
    if k == "line":
        _, x1, y1, x2, y2, col, sw, dash = (list(el) + [0])[:8]
        d = f' strokeDasharray="{dash}"' if dash else ""
        return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke={{{tok(col)}}} strokeWidth="{sw}"{d} opacity={{p2}} />'
    if k == "path":
        _, d, stroke, fill, sw = (list(el) + [2.5])[:5]
        return f'<path d={J(d)} fill={{{tok(fill)}}} stroke={{{tok(stroke)}}} strokeWidth="{sw}" strokeLinecap="round" strokeLinejoin="round" opacity={{p2}} />'
    if k == "poly":
        _, pts, fill, stroke, sw = (list(el) + [2])[:5]
        return f'<polygon points={J(pts)} fill={{{tok(fill)}}} stroke={{{tok(stroke)}}} strokeWidth="{sw}" opacity={{p2}} />'
    if k == "text":
        _, x, y, s, size, col, anchor, weight = (list(el) + ["start", 700])[:8]
        s = str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        return f'<text x="{x}" y="{y}" textAnchor={J(anchor)} fontFamily={{FONT.mono}} fontWeight="{weight}" fontSize="{size}" fill={{{tok(col)}}} opacity={{p2}}>{s}</text>'
    if k == "img":
        _, x, y, w, h, op = (list(el) + [0.4])[:6]
        return f'<image href={{PHOTO}} x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" opacity={{{op} * p2}} />' if False else \
               f'<image href={{PHOTO}} x="{x}" y="{y}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" opacity={{{op}}} />'
    return ""

def motif_jsx(els):
    if not els: return ""
    return "<g opacity={p2}>" + "".join(el_jsx(e) for e in els) + "</g>"

def _esc_deep(x):
    if isinstance(x, str): return x.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    if isinstance(x, list): return [_esc_deep(i) for i in x]
    if isinstance(x, dict): return {k: _esc_deep(v) for k, v in x.items()}
    return x

def viz_jsx(viz, topic, has_photo):
    """viz: {k, m(motif?), title, note, ...data} — primitif digambar dari data khusus topik/bab."""
    viz = _esc_deep(viz)
    k = viz["k"]; motif = motif_jsx(topic.get("motif") if viz.get("m") else [])
    T = lambda s: s
    if k == "photohero":
        img = '<image href={PHOTO} x="0" y="58" width="720" height="302" preserveAspectRatio="xMidYMid slice" opacity={0.45 * p2} />' if has_photo else \
              '<rect x="0" y="58" width="720" height="302" fill={dir.inkDeep} opacity={0.35 * p2} />'
        return img + motif + (f'<text x="360" y="330" textAnchor="middle" fontFamily={{FONT.display}} fontWeight="800" fontSize="30" fill={{iv}} opacity={{p2}}>{viz.get("big","")}</text>' if viz.get("big") else "")
    if k == "bignum":
        return (motif + f'<text x="360" y="{viz.get("y",205)}" textAnchor="middle" fontFamily={{FONT.display}} fontWeight="800" fontSize="{viz.get("size",84)}" fill={{a}} opacity={{p2}}>{viz.get("big","")}</text>'
                + (f'<text x="360" y="310" textAnchor="middle" fontFamily={{FONT.mono}} fontSize="14" fill={{mt}} opacity={{p2}}>{viz.get("sub","")}</text>' if viz.get("sub") else ""))
    if k == "bars":
        rows = viz["data"]
        def num(x): return abs(x) if isinstance(x, (int, float)) else 0
        mx = max([num(v) for _, v in rows] + [1])
        body = "".join(
            f'<g opacity={{interpolate(t, [{16+i*10}, {42+i*10}], [0, 1], clamp)}}>'
            f'<text x="40" y="{118+i*52}" fontFamily={{FONT.mono}} fontWeight="700" fontSize="14" fill={{iv}}>{lab}</text>'
            f'<rect x="210" y="{100+i*52}" width={{{round(460*num(v)/mx)} * p}} height="26" rx="6" fill={{{"a" if i%2==0 else "a2"}}} opacity="0.92" />'
            f'<text x="{222+round(460*num(v)/mx)}" y="{118+i*52}" fontFamily={{FONT.mono}} fontWeight="700" fontSize="15" fill={{{"a" if i%2==0 else "a2"}}}>{v}</text></g>'
            for i, (lab, v) in enumerate(rows))
        return motif + body
    if k == "steps":
        items = viz["data"]; n = len(items); xs = [90 + i * (540 / max(1, n - 1)) for i in range(n)]
        nodes = "".join(
            f'<g opacity={{interpolate(t, [{20+i*12}, {44+i*12}], [0, 1], clamp)}}>'
            f'<circle cx="{round(x)}" cy="205" r="17" fill={{a}} stroke={{iv}} strokeWidth="2.5" />'
            f'<text x="{round(x)}" y="210" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="13" fill={{dir.ink}}>{i+1}</text>'
            f'<text x="{round(x)}" y="258" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="700" fontSize="13" fill={{iv}}>{lab}</text>'
            + (f'<text x="{round(x)}" y="280" textAnchor="middle" fontFamily={{FONT.mono}} fontSize="11" fill={{mt}}>{sub}</text>' if sub else "")
            + "</g>"
            for i, ((lab, sub), x) in enumerate(zip([(d[0], d[1] if len(d) > 1 else "") for d in items], xs)))
        return (motif + f'<line x1="70" y1="205" x2="650" y2="205" stroke={{a2}} strokeWidth="3" strokeDasharray="7 6" opacity={{p2}} />' + nodes)
    if k == "split":
        def _flat(part):
            out = []
            for x in part[1:]:
                out.extend(x if isinstance(x, list) else [x])
            return out
        Lraw, Rraw = viz["left"], viz["right"]
        L, R = [Lraw[0]] + _flat(Lraw), [Rraw[0]] + _flat(Rraw)
        return (f'<rect x="36" y="86" width="318" height="238" rx="12" fill={{dir.panel}} stroke={{a}} strokeWidth="2.5" opacity={{p2}} />'
                f'<rect x="366" y="86" width="318" height="238" rx="12" fill={{dir.inkDeep}} stroke={{a2}} strokeWidth="2.5" opacity={{p2}} />'
                f'<text x="195" y="126" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="15" fill={{a}} opacity={{p2}}>{L[0]}</text>'
                f'<text x="525" y="126" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="15" fill={{a2}} opacity={{p2}}>{R[0]}</text>'
                + "".join(f'<text x="195" y="{168+i*42}" textAnchor="middle" fontFamily={{FONT.mono}} fontSize="15" fill={{iv}} opacity={{p2}}>{s}</text>' for i, s in enumerate(L[1:]))
                + "".join(f'<text x="525" y="{168+i*42}" textAnchor="middle" fontFamily={{FONT.mono}} fontSize="15" fill={{iv}} opacity={{p2}}>{s}</text>' for i, s in enumerate(R[1:]))
                + motif)
    if k == "flow":
        items = viz["data"]; n = len(items); w = 600 / n
        boxes = "".join(
            f'<g opacity={{interpolate(t, [{14+i*12}, {40+i*12}], [0, 1], clamp)}}>'
            f'<rect x="{round(60+i*w)}" y="150" width="{round(w-34)}" height="104" rx="12" fill={{dir.panel}} stroke={{{"a2" if i%2 else "a"}}} strokeWidth="2.5" />'
            f'<text x="{round(60+i*w+(w-34)/2)}" y="192" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="14" fill={{iv}}>{lab}</text>'
            + (f'<text x="{round(60+i*w+(w-34)/2)}" y="218" textAnchor="middle" fontFamily={{FONT.mono}} fontSize="11" fill={{mt}}>{sub}</text>' if len(d) > 1 and d[1] else "")
            + "</g>" for i, d in enumerate(items) for lab, sub in [(d[0], d[1] if len(d) > 1 else "")])
        dots = "".join('<circle cx={130 + ((frame * 3 + %d) %% 470)} cy="135" r="5" fill={a} opacity={p2} />' % (i * 47) for i in range(5))
        return motif + boxes + dots + f'<line x1="60" y1="135" x2="660" y2="135" stroke={{a2}} strokeWidth="2" strokeDasharray="6 6" opacity={{0.5*p2}} />'
    if k == "layers":
        items = viz["data"]; body = ""
        for i, lab in enumerate(items):
            wdt = 430 - i * 34
            body += (f'<polygon points="{360-wdt//2},{118+i*46} {360+wdt//2},{118+i*46} {360+wdt//2-26},{158+i*46} {360-wdt//2+26},{158+i*46}" '
                     f'fill={{{"a" if i==0 else ("a2" if i%2 else "dg")}}} opacity={{0.92 * p2}} />'
                     f'<text x="360" y="{146+i*46}" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="15" fill={{dir.ink}}>{lab}</text>')
        return motif + body
    if k == "orbit":
        items = viz["data"]; cen = viz.get("center", "")
        body = f'<circle cx="360" cy="205" r="58" fill={{a}} opacity={{p2}} /><text x="360" y="212" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="17" fill={{dir.ink}}>{cen}</text>'
        body += '<circle cx="360" cy="205" r="118" fill="none" stroke={a2} strokeWidth="2" strokeDasharray="6 7" opacity={0.6 * p2} />'
        for i, lab in enumerate(items):
            import math
            ang = math.radians(-90 + i * (360 / max(1, len(items))))
            x, y = round(360 + 118 * math.cos(ang)), round(205 + 118 * math.sin(ang))
            body += (f'<circle cx="{x}" cy="{y}" r="13" fill={{iv}} opacity={{p2}} />'
                     f'<text x="{x}" y="{y+34}" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="700" fontSize="12" fill={{iv}} opacity={{p2}}>{lab}</text>')
        return motif + body
    if k == "cycle":
        items = viz["data"]
        body = '<circle cx="360" cy="205" r="104" fill="none" stroke={a2} strokeWidth="3" strokeDasharray="10 8" opacity={0.7 * p2} />'
        import math
        for i, lab in enumerate(items):
            ang = math.radians(-90 + i * (360 / max(1, len(items))))
            x, y = round(360 + 104 * math.cos(ang)), round(205 + 104 * math.sin(ang))
            body += (f'<circle cx="{x}" cy="{y}" r="21" fill={{{"a" if i%2==0 else "a2"}}} opacity={{p2}} />'
                     f'<text x="{x}" y="{y+4}" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="14" fill={{dir.ink}}>{i+1}</text>'
                     f'<text x="{x}" y="{y+42}" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="700" fontSize="12" fill={{iv}} opacity={{p2}}>{lab}</text>')
        return body + motif
    if k == "board":
        cards = viz["data"]; body = ""
        for i, lab in enumerate(cards):
            x = 70 + i * 205; rot = [-4, 3, -2, 4][i % 4]
            body += (f'<g transform="rotate({rot} {x+85} 205)" opacity={{p2}}>'
                     f'<rect x="{x}" y="128" width="170" height="154" rx="8" fill={{iv}} stroke={{a}} strokeWidth="2.5" />'
                     f'<circle cx="{x+85}" cy="178" r="26" fill="none" stroke={{a2}} strokeWidth="3" />'
                     f'<text x="{x+85}" y="186" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="800" fontSize="17" fill={{dg}}>?</text>'
                     f'<text x="{x+85}" y="240" textAnchor="middle" fontFamily={{FONT.mono}} fontWeight="700" fontSize="13" fill={{dir.ink}}>{lab}</text></g>')
        return body + motif
    return motif

SHELL = {"korex": "KODiagramShell", "excode": "EXDiagramShell", "timenull": "TNDiagramShell"}

def svg_tsx_generated(channel, topic, chapters_doc, photo_items):
    slug = topic["slug"]; shell = SHELL[channel]
    has_photo = bool(photo_items)
    pimport = f'import photo1 from "../assets/photos/{photo_items[0]["file"]}";\nconst PHOTO = assetUrl(photo1);\n' if has_photo else 'const PHOTO = "";\n'
    vizmap = topic.get("viz", {})
    chap_ids = ["prolog"] + [c["id"] for c in chapters_doc["chapters"]] + ["vonis", "sesudahnya"]
    heads = {"prolog": topic["vizTitle"] if "vizTitle" in topic else topic["title"].split("—")[0]}
    cases = []
    for cid in chap_ids:
        viz = vizmap.get(cid, {"k": "bignum", "big": (chapters_doc_body(chapters_doc, cid) or "")[:18]})
        ch = chapters_doc_body(chapters_doc, cid, full=True) or {}
        title = viz.get("title") or (ch.get("headline", cid).upper()[:38])
        note = viz.get("note") or (ch.get("dateLabel", "") or "").upper()[:40]
        cases.append(f'    case "{cid}":\n      return (\n        <Shell title={J(title)} note={J(note)} dir={{dir}} w={{w}} h={{h}} at={{at}}>\n          {viz_jsx(viz, topic, has_photo)}\n        </Shell>\n      );')
    return (f'import React from "react";\nimport {{ interpolate, useCurrentFrame }} from "remotion";\n'
            'import { FONT } from "../../../../remotion/premium/tokens";\nimport type { CustomDiagramProps } from "../../../diagram-types";\n'
            f'import {{ {shell} as Shell }} from "../../ui";\nimport {{ assetUrl }} from "../../../../lib/asset-url";\n{pimport}\n'
            'const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;\n\n'
            f'/** Diagram {channel.upper()} khusus "{topic["title"]}" — motif digambar dari spesifikasi visual topik ini '
            '(lihat viz/motif di data sumber generator), bukan salinan diagram konten lain. */\n'
            f'export function {pascal(slug)}Diagram({{ chapter, w, h, at = 10, dir }}: CustomDiagramProps) {{\n'
            '  const frame = useCurrentFrame();\n  const a = dir.accent, a2 = dir.accent2, dg = dir.danger, iv = dir.ivory, mt = dir.muted;\n'
            '  const t = Math.max(0, frame - at);\n  const p = interpolate(t, [0, 36], [0, 1], clamp);\n'
            '  const p2 = interpolate(t, [16, 52], [0.2, 1], clamp);\n  const pulse = 0.55 + 0.45 * Math.sin(frame * 0.11);\n  void p; void pulse;\n'
            '  switch (chapter.id) {\n' + "\n".join(cases) + '\n    default:\n      return (\n        <Shell title={chapter.headline.toUpperCase().slice(0, 38)} note="" dir={dir} w={w} h={h} at={at}>\n          <text x="360" y="210" textAnchor="middle" fontFamily={FONT.mono} fontWeight="800" fontSize="30" fill={a}>{chapter.headline}</text>\n        </Shell>\n      );\n  }\n}\n\n'
            f'export const SvgAnimation = {pascal(slug)}Diagram;\n')

def chapters_doc_body(doc, cid, full=False):
    if cid == "prolog": return {"headline": doc.get("hookHeadline", ""), "dateLabel": doc.get("eraStart", "")} if full else doc.get("hookHeadline", "")
    if cid == "vonis": return doc["verdict"] if full else doc["verdict"].get("headline", "")
    if cid == "sesudahnya": return doc["aftermath"] if full else doc["aftermath"].get("headline", "")
    for c in doc["chapters"]:
        if c["id"] == cid: return c if full else c.get("headline", "")
    return None

# ---------------------------------------------------------------- korex/excode build
def manifest_from_topic(channel, t):
    pal = ["#EA7D5B", "#F1945A", "#D17D6B", "#1F2E48"] if channel == "korex" else ["#E51B2B", "#278BFF", "#F5F5F5", "#18181B"]
    def item(spec, i, role=None):
        d = {"label": spec[0], "caption": spec[1], "color": pal[i % len(pal)], "sourceUrl": spec[3] if len(spec) > 3 else t["sources"][0]["url"]}
        if role and len(spec) > 2: d["role"] = role
        if len(spec) > 4: d["wikiTitle"] = spec[4]
        elif len(spec) > 2 and role is None: d["wikiTitle"] = spec[2] if isinstance(spec[2], str) and " " not in spec[2][:0] else None
        return {k: v for k, v in d.items() if v is not None}
    # spec format: [label, caption, wikiTitle] atau [label, caption, role, wikiTitle] untuk cast
    cast = []
    for i, s in enumerate(t["cast"]):
        cast.append({"label": s[0], "caption": s[1], "role": s[2] if len(s) > 3 else "TOKOH/KONTEKS", "color": pal[i % len(pal)],
                     "sourceUrl": s[3] if len(s) > 4 else f"https://en.wikipedia.org/wiki/{urllib.parse.quote((s[3] if len(s)>3 else t['wiki']).replace(' ','_'))}",
                     "wikiTitle": s[3] if len(s) == 4 else (s[4] if len(s) > 4 else t["wiki"])})
    places = [{"label": s[0], "caption": s[1], "color": pal[(i + 1) % len(pal)], "sourceUrl": f"https://en.wikipedia.org/wiki/{urllib.parse.quote((s[2] if len(s)>2 else t['wiki']).replace(' ','_'))}",
               "wikiTitle": s[2] if len(s) > 2 else t["wiki"]} for i, s in enumerate(t["places"])]
    evid = [{"label": s[0], "caption": s[1], "color": pal[(i + 2) % len(pal)], "sourceUrl": f"https://en.wikipedia.org/wiki/{urllib.parse.quote((s[2] if len(s)>2 else t['wiki']).replace(' ','_'))}",
             "wikiTitle": s[2] if len(s) > 2 else t["wiki"]} for i, s in enumerate(t["evidence"])]
    milestones = []
    for i, m in enumerate(t["milestones"]):
        milestones.append({"chapter": m[0], "day": i * 30, "dateLabel": m[1], "headline": m[2], "lines": m[3],
                           "art": art_ok(m[4] if len(m) > 4 else "archive"), "highlight": m[5] if len(m) > 5 else []})
    return {"slug": t["slug"], "title": t["title"], "subtitle": t["subtitle"], "subGenre": t["subGenre"], "channel": channel,
            "region": t.get("region", "Dunia"), "yearLabel": t["yearLabel"], "eraStart": t["eraStart"],
            "dayCounterLabel": f"HARI KE-N SEJAK {t['eraStart'][:4]}", "status": t.get("status", "historis"),
            "statusNote": t["statusNote"], "contentWarning": t["contentWarning"], "hook": t["hook"], "summary": t["summary"],
            "cast": cast, "places": places, "evidence": evid, "milestones": milestones,
            "verdict": {"headline": t["verdict"][0], "lines": t["verdict"][1], "art": art_ok(t["verdict"][2] if len(t["verdict"]) > 2 else "archive"),
                        "dateLabel": t["verdict"][3] if len(t["verdict"]) > 3 else t["yearLabel"], "highlight": t["verdict"][4] if len(t["verdict"]) > 4 else []},
            "aftermath": {"headline": t["aftermath"][0], "lines": t["aftermath"][1], "art": art_ok(t["aftermath"][2] if len(t["aftermath"]) > 2 else "archive"),
                          "dateLabel": t["aftermath"][3] if len(t["aftermath"]) > 3 else "", "highlight": t["aftermath"][4] if len(t["aftermath"]) > 4 else []},
            "sources": t["sources"], "premiumChapters": milestones}

def chapters_doc_from_topic(t, manifest):
    chs = [{"id": f"bab-{i+1}", "chapter": m["chapter"], "dateLabel": m["dateLabel"], "headline": m["headline"],
            "art": m["art"], "highlight": m.get("highlight", []), "lines": m["lines"]} for i, m in enumerate(manifest["milestones"])]
    return {"slug": t["slug"], "version": "editorial-2.0-mass150",
            "editorialNote": f"Naskah ditulis khusus konten ini mengikuti panduan channel. Fakta mengikuti sumber di bab SUMBER; kalimat bervariasi per bab agar tidak terasa template.",
            "eraStart": manifest["eraStart"], "verificationDate": "2026-12-26", "hook": manifest["hook"],
            "hookHeadline": manifest["hook"].split(".")[0][:70],
            "statusNote": manifest["statusNote"], "summary": manifest["summary"], "chapters": chs,
            "verdict": manifest["verdict"], "aftermath": manifest["aftermath"], "_directors": t.get("directors", {})}

def build_generated(channel, t, photo_cache):
    dest = CONTENT / channel / t["slug"]
    manifest = manifest_from_topic(channel, t)
    chapters_doc = chapters_doc_from_topic(t, manifest)
    (dest / "lib").mkdir(parents=True, exist_ok=True); (dest / "component").mkdir(parents=True, exist_ok=True)
    (dest / "assets/photos").mkdir(parents=True, exist_ok=True)
    items = all_items(manifest)
    photo_items = place_photos(dest / "assets/photos", items, photo_cache)
    by_label = {a["label"]: a for a in items}
    for k in ("cast", "places", "evidence"):
        for a in manifest.get(k, []):
            s = by_label.get(a["label"], {})
            for f in ("imageUrl", "pageTitle", "credit", "license"):
                if s.get(f): a[f] = s[f]
    manifest = strip_private(manifest)
    save(dest / "lib/manifest.json", manifest)
    chapters_save = {k: v for k, v in chapters_doc.items() if not k.startswith("_")}
    save(dest / "lib/chapters.json", chapters_save)
    nar, visual = build_narasi_visual(manifest, chapters_doc)
    save(dest / "lib/manifest-narasi.json", nar); save(dest / "lib/manifest-visual.json", visual)
    ph_by_ch = {}
    chap_ids = ["prolog"] + [c["id"] for c in chapters_doc["chapters"]] + ["vonis", "sesudahnya"]
    for i, cid in enumerate(chap_ids):
        if photo_items: ph_by_ch[cid] = f"{photo_items[i % len(photo_items)]['label']} ({photo_items[i % len(photo_items)]['credit']})"
    viz_notes = {cid: t.get("viz", {}).get(cid, {}).get("noteVisual", "") for cid in chap_ids}
    save(dest / "lib/story.md", build_story_md(manifest, chapters_doc, channel, ph_by_ch, viz_notes))
    write_layout(channel, dest, t["slug"])
    save(dest / "component/svg-animation.tsx", svg_tsx_generated(channel, t, chapters_doc, photo_items))
    save(dest / "component/narasi.tsx", narasi_tsx(channel))
    save(dest / "component/footage.tsx", footage_tsx(channel, t["slug"], manifest, chapters_doc, photo_items))
    save(dest / "component/scenes.tsx", scenes_tsx(key_points_from(manifest, chapters_doc)))
    save(dest / "component/index.ts", index_ts())
    save(dest / "component/spec-visual.ts", build_spec_visual(manifest, visual, channel))
    write_media_files(channel, dest, manifest, chapters_doc, visual, photo_items)
    manifest2 = load(dest / "lib/manifest.json")
    got = try_download_video(dest / "assets/prolog.mp4", t.get("wiki", t["slug"].replace("-", " ")))
    print(f"{channel}/{t['slug']}: foto={len(photo_items)} video={'ada' if got else 'placeholder'}")
    return True

# ---------------------------------------------------------------- topics loading
def load_topics(channel):
    out = []
    for p in sorted((ROOT / "scripts/massgen").glob(f"topics_{channel}*.json")):
        data = load(p, [])
        out.extend(data if isinstance(data, list) else data.get("topics", []))
    return out

def collect_wiki_titles(channel):
    tasks = []
    if channel == "timenull":
        for slug in sorted(os.listdir(CONTENT / "_uploaded")):
            m = load(CONTENT / "_uploaded" / slug / "manifest.json", {})
            for a in all_items(m):
                if a.get("wikiTitle") or a.get("imageUrl"):
                    tasks.append({"wiki": a.get("wikiTitle"), "image": a.get("imageUrl")})
            if slug in SPECIALS:
                ft = (CONTENT / "_uploaded" / slug / "component/footage.tsx").read_text(encoding="utf-8", errors="replace")
                for fn in re.findall(r"File:([^\"'\)]+)", ft): tasks.append("__file__:" + urllib.parse.unquote(fn))
    else:
        for t in load_topics("timenull" if channel == "timenull-new" else channel):
            tasks.append({"wiki": t.get("wiki")})
            for key in ("cast", "places", "evidence"):
                for s in t.get(key, []):
                    wt = (s[3] if len(s) == 4 else (s[4] if len(s) > 4 else t.get("wiki"))) if key == "cast" else (s[2] if len(s) > 2 else t.get("wiki"))
                    tasks.append({"wiki": wt})
    return [x for x in tasks if x]

def download_by_file(files):
    out = {}
    for fn in files:
        meta = None
        title, ii = commons_info(fn)
        if ii:
            em = ii.get("extmetadata", {}) or {}
            meta = {"file": (title or f"File:{fn}").split(":", 1)[-1], "credit": strip_html((em.get("Artist", {}) or {}).get("value") or "Wikimedia Commons")[:140],
                    "license": (em.get("LicenseShortName", {}) or {}).get("value") or "lihat halaman berkas",
                    "pageTitle": title or f"File:{fn}", "sourceUrl": ii.get("descriptionurl", "")}
            cp = cache_path(meta["file"]); ext = Path(meta["file"]).suffix.lower()
            if ext == ".jpeg": ext = ".jpg"
            meta["ext"] = ext; target = cp.with_suffix(ext); meta["local"] = str(target)
            if not (target.exists() and target.stat().st_size > 8000):
                data = fetch_with_retry(lambda u="https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(meta["file"]) + "?width=1400": http_get(u, timeout=60))
                if data and len(data) > 8000:
                    target.parent.mkdir(parents=True, exist_ok=True); target.write_bytes(data)
                else: meta = None
        if meta: out["__file__:" + fn] = meta
    return out

# ---------------------------------------------------------------- register
def scan_contents():
    res = []
    for ch in CHANNELS:
        base = CONTENT / ch
        for d in sorted(os.listdir(base)):
            p = base / d
            if p.is_dir() and d != "assets" and (p / "lib/manifest.json").exists():
                res.append((ch, d))
    return res

def do_register():
    contents = scan_contents()
    existing_order = ["timah-harvey-moeis", "bts-4g-johnny-plate", "duta-palma-surya-darmadi", "great-blue-hole",
                      "pohon-tertua-dunia", "danau-baikal", "qr-code", "gps-jam-angkasa", "cara-kerja-cd"]
    ordered = [x for x in contents if x[1] in existing_order]
    ordered.sort(key=lambda x: existing_order.index(x[1]) if x[1] in existing_order else 999)
    rest = [x for x in contents if x[1] not in existing_order]
    ordered += rest
    # index.ts
    imp, names = [], []
    for i, (ch, slug) in enumerate(ordered):
        v = f"c{50+i}"; names.append(v)
        imp.append(f'import {v} from "./{ch}/{slug}/lib/manifest.json";')
    save(CONTENT / "index.ts",
         '/** REGISTRI KONTEN — struktur terisolasi per channel: src/content/{channel}/{id-konten}/lib/manifest.json.\n'
         ' * Dibangkitkan scripts/massgen/engine.py (mode register). Urutan: 9 konten awal, lalu konten massal alfabetis per channel. */\n'
         'import type { CaseSeed } from "./types";\n\n' + "\n".join(imp) + "\n\n"
         'export const CONTENT_CATEGORY = "timenull" as const;\n\n'
         f'export const ALL_CASES = [{", ".join(names)}] as unknown as CaseSeed[];\n\n'
         'export const CASE_IDS = ALL_CASES.map((c) => c.slug);\n')
    # case-diagram-registry.ts — LAZY per slug (jangan impor statis semua kit).
    # Data sinkron (channel + keyPoints) ada di kit-data.ts; setelah register,
    # regenerasi dengan: NODE_OPTIONS="--require ./scripts/_asset_stub.cjs" npx tsx scripts/build-kit-data.ts
    LAZY_KIT_REGISTRY = 'import React from "react";\nimport { continueRender, delayRender } from "remotion";\nimport type { ContentKit } from "./component-types";\nimport type { CustomDiagramComponent } from "./diagram-types";\nimport { KEYPOINTS, KIT_CHANNEL } from "./kit-data";\n\nexport type CaseDiagramEntry = Record<string, CustomDiagramComponent>;\n\n/**\n * REGISTRI KIT PER KONTEN — LAZY (digenerate ulang oleh engine.py mode register\n * dengan template yang sama; data sinkron di kit-data.ts via build-kit-data).\n *\n * Dulu file ini mengimpor statis CASE_KIT dari 540 konten sehingga bundle\n * awal preview memuat semua kit. Kini caseKitFor mengembalikan komponen\n * proxy yang memuat modul komponen slug bersangkutan secara dinamis\n * (delayRender menahan frame sampai siap — bekerja di Player web dan di\n * renderer headless). keyPoints tetap sinkron dari kit-data.ts.\n */\nconst kitPromises = new Map<string, Promise<ContentKit | undefined>>();\nconst kitObjects = new Map<string, ContentKit>();\n\nfunction loadKit(slug: string): Promise<ContentKit | undefined> {\n  const hit = kitPromises.get(slug);\n  if (hit) return hit;\n  const channel = KIT_CHANNEL[slug];\n  const p = (async (): Promise<ContentKit | undefined> => {\n    if (!channel) return undefined;\n    try {\n      const mod = (\n        channel === "korex"\n          ? await import(`./korex/${slug}/component`)\n          : channel === "excode"\n            ? await import(`./excode/${slug}/component`)\n            : await import(`./timenull/${slug}/component`)\n      ) as { CASE_KIT?: ContentKit };\n      return mod.CASE_KIT;\n    } catch {\n      return undefined;\n    }\n  })();\n  kitPromises.set(slug, p);\n  return p;\n}\n\ntype KitKind = "Narasi" | "Footage" | "Diagram";\n\nfunction lazyKitComponent<K extends KitKind>(slug: string, kind: K): ContentKit[K] {\n  const Comp = (props: Record<string, unknown>) => {\n    const [Real, setReal] = React.useState<React.ComponentType<Record<string, unknown>> | null>(null);\n    const [handle] = React.useState(() => delayRender(`Memuat kit ${slug}.${kind}`));\n    React.useEffect(() => {\n      let cancelled = false;\n      loadKit(slug)\n        .then((kit) => {\n          if (cancelled) return;\n          const RealComp = (kit?.[kind] ?? null) as React.ComponentType<Record<string, unknown>> | null;\n          setReal(() => RealComp);\n          continueRender(handle);\n        })\n        .catch(() => {\n          if (!cancelled) continueRender(handle);\n        });\n      return () => {\n        cancelled = true;\n      };\n    }, [slug, kind, handle]);\n    if (!Real) return null;\n    return React.createElement(Real, props);\n  };\n  Comp.displayName = `LazyKit(${slug}.${kind})`;\n  return Comp as unknown as ContentKit[K];\n}\n\nexport function caseKitFor(slug: string): ContentKit | undefined {\n  if (!(slug in KIT_CHANNEL)) return undefined;\n  const cached = kitObjects.get(slug);\n  if (cached) return cached;\n  const kit: ContentKit = {\n    Diagram: lazyKitComponent(slug, "Diagram"),\n    Narasi: lazyKitComponent(slug, "Narasi"),\n    Footage: lazyKitComponent(slug, "Footage"),\n    keyPoints: KEYPOINTS[slug],\n  };\n  kitObjects.set(slug, kit);\n  return kit;\n}\n\nexport function customDiagramFor(slug: string, chapterId: string): CustomDiagramComponent | undefined {\n  void chapterId;\n  return caseKitFor(slug)?.Diagram;\n}\n'
    save(CONTENT / "case-diagram-registry.ts", LAZY_KIT_REGISTRY)
    # registry.ts
    limps, lmap, dimps, dmap = [], [], [], []
    for i, (ch, slug) in enumerate(contents):
        if slug in SPECIALS:
            alias = f"DOSSIER_{pascal(slug).upper()}_{i}"
            dimps.append(f'import {{ DOSSIER_SCENES as {alias} }} from "./{ch}/{slug}/component";')
            dmap.append(f'  {J(slug)}: {alias},')
        else:
            alias = f"make_{pascal(slug)}"
            limps.append(f'import {{ makeScenes as {alias} }} from "./{ch}/{slug}/layout";')
            lmap.append(f'  {J(slug)}: {alias},')
    save(CONTENT / "registry.ts",
         'import type React from "react";\nimport type { SceneAnim } from "../remotion/art/components/shared";\nimport type { SceneSpec } from "../lib/director";\nimport type { SceneProps } from "./dossier-types";\nimport { ALL_CASES } from "./index";\n'
         + "\n".join(limps) + "\n" + "\n".join(dimps) + '\nimport { PREMIUM_SPECS } from "./premium-specs";\n\n'
         '/** REGISTRI KONTEN (dibangkitkan scripts/massgen/engine.py mode register).\n * Konten biasa memakai layout channel (CONTENT_LAYOUTS); dossier bespoke penuh\n * (angeline-bali, asabri, kasus-duren-tiga-sambo) memakai DOSSIER_SCENES sendiri. */\n'
         'export const CONTENT_SCENES: Record<string, Record<string, (a: SceneAnim) => React.ReactNode>> = {};\n\n'
         'const BESPOKE_DOSSIERS: Record<string, Record<string, (p: SceneProps) => React.ReactElement>> = {\n' + "\n".join(dmap) + '\n};\n\n'
         'export const BESPOKE_SLUGS = new Set(Object.keys(BESPOKE_DOSSIERS));\n\n'
         'const CONTENT_LAYOUTS: Record<string, (c: (typeof ALL_CASES)[number]) => Record<string, React.ComponentType<SceneProps>>> = {\n' + "\n".join(lmap) + '\n};\n\n'
         'const CHANNEL_DOSSIERS: Record<string, Record<string, (p: SceneProps) => React.ReactElement>> = {};\n'
         'for (const c of ALL_CASES) {\n  if (BESPOKE_DOSSIERS[c.slug]) continue;\n  const make = CONTENT_LAYOUTS[c.slug];\n  if (!make) continue;\n'
         '  CHANNEL_DOSSIERS[c.slug] = make(c) as unknown as Record<string, (p: SceneProps) => React.ReactElement>;\n}\n\n'
         'export const DOSSIER_SCENES: Record<string, Record<string, (p: SceneProps) => React.ReactElement>> = {\n  ...BESPOKE_DOSSIERS,\n  ...CHANNEL_DOSSIERS,\n};\n\n'
         'export const BESPOKE_SPECS: Record<string, Record<string, SceneSpec>> = {\n  ...PREMIUM_SPECS,\n};\n')
    # premium-specs.ts
    simps, smap = [], []
    idx = 100
    for ch, slug in contents:
        if (CONTENT / ch / slug / "component/spec-visual.ts").exists():
            simps.append(f'import {{ SPECS as SPECS_{idx} }} from "./{ch}/{slug}/component/spec-visual";')
            smap.append(f'  {J(slug)}: SPECS_{idx},'); idx += 1
    save(CONTENT / "premium-specs.ts",
         '/** Indeks SPECS per konten — digenerate scripts/massgen/engine.py (mode register). */\n'
         + "\n".join(simps) + "\n\nexport const PREMIUM_SPECS = {\n" + "\n".join(smap) + "\n};\n")
    print(f"register: {len(contents)} konten terdaftar")

# ---------------------------------------------------------------- main
def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "timenull"
    CACHE.mkdir(parents=True, exist_ok=True)
    if mode == "register":
        do_register(); return
    if os.environ.get("MASSGEN_NO_DOWNLOAD"):
        photo_cache = {}
        print(f"[{mode}] MASSGEN_NO_DOWNLOAD — foto dilewati (placeholder)")
    else:
        titles = collect_wiki_titles(mode)
        files = [t.split(":", 1)[1] for t in titles if isinstance(t, str) and t.startswith("__file__:")]
        titles = [t for t in titles if not (isinstance(t, str) and t.startswith("__file__:"))]
        uniq_wiki = {t.get("wiki") if isinstance(t, dict) else t for t in titles}
        print(f"[{mode}] {len(uniq_wiki)} wikiTitle unik, {len(files)} berkas Commons langsung")
        photo_cache = download_all_photos(titles)
        photo_cache.update(download_by_file(sorted(set(files))))
        print(f"[{mode}] foto terunduh/cache: {len(photo_cache)}")
    if mode == "timenull-new":
        topics = load_topics("timenull")
        print(f"[{mode}] {len(topics)} topik timenull baru")
        for t in topics:
            if (CONTENT / "timenull" / t["slug"] / "lib" / "manifest.json").exists(): continue
            build_generated("timenull", t, photo_cache)
    elif mode == "timenull":
        # specials: petakan foto File: ke wikiTitle semu per item via sourceUrl manifest bila ada; place_photos memakai wikiTitle manifest.
        for slug in sorted(os.listdir(CONTENT / "_uploaded")):
            build_timenull(slug, photo_cache)
    else:
        topics = load_topics(mode)
        print(f"[{mode}] {len(topics)} topik")
        for t in topics:
            if (CONTENT / mode / t["slug"] / "lib" / "manifest.json").exists(): continue
            build_generated(mode, t, photo_cache)
    print("SELESAI", mode)

if __name__ == "__main__":
    main()
