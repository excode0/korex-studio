#!/usr/bin/env python3
"""Panen footage autentik per konten dari Wikimedia Commons.

Target per konten (sesuai brief pemilik proyek):
  minimum 5 footage di slot prolog, bab-1, bab-2, vonis, sesudahnya
  - 3 slot pertama: hasil pencarian SPESIFIK subjek (judul topik / tokoh / tempat dari manifest)
  - 2 slot berikutnya: hasil pencarian TEMATIK terkait (tempat/genre topik)
Format: Commons dominan webm; Remotion/Chromium terbukti memutar webm yang disimpan
sebagai <slot>.mp4 (diuji still komodo-kadal-teryeksa). File application/ogg (theora)
DILEWATI karena tidak didukung Chromium. Batas ukuran 45 MB, pilih yang terkecil cocok.

Resumable: slot yang sudah ada >100KB dilewati. Laporan per konten ditulis ke
assets/footage-harvest.json (query, tier, judul berkas Commons, URL asal, ukuran).
Pakai: python scripts/massgen/harvest_footage.py [channel|slug ...]
"""
import json, re, sys, os, time, urllib.parse, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

ROOT = Path(__file__).resolve().parent.parent.parent
CONTENT = ROOT / "src/content"
UA = {"User-Agent": "Mozilla/5.0 (compatible; KOREX-Studio-footage/1.0; archival research)"}
SLOTS = ["prolog", "bab-1", "bab-2", "vonis", "sesudahnya"]
MAX_MB = 30
SEARCH_CACHE = {}

def load(p, fb=None):
    try: return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception: return fb

def http_json(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", "replace"))

def http_bytes(url, timeout=90):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()

def http_bytes_retry(url, timeout=120, tries=3):
    for i in range(tries):
        try: return http_bytes(url, timeout)
        except urllib.error.HTTPError as e:
            if e.code == 429 and i < tries - 1:
                time.sleep(15 * (i + 1)); continue
            raise
        except Exception:
            if i < tries - 1: time.sleep(4 * (i + 1)); continue
            raise

def search_videos(query, limit=8):
    if query in SEARCH_CACHE: return SEARCH_CACHE[query]
    r = _search_videos(query, limit)
    SEARCH_CACHE[query] = r
    return r

def _search_videos(query, limit=8):
    try:
        d = http_json("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
            "action": "query", "format": "json", "generator": "search",
            "gsrsearch": f"{query} filetype:video", "gsrnamespace": 6, "gsrlimit": limit,
            "prop": "imageinfo", "iiprop": "url|size|mime"}))
    except Exception:
        return []
    out = []
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [None])[0]
        if not ii: continue
        mime = ii.get("mime", "")
        if mime not in ("video/webm", "video/mp4"): continue
        size = ii.get("size") or 0
        if not (200_000 < size < MAX_MB * 1_000_000): continue
        out.append({"title": p.get("title", ""), "mime": mime, "size": size, "url": (ii.get("url") or "").split("?")[0]})
    # kecil dulu (unduhan cepat), judul cocok query diutamakan halus via urutan hasil search
    out.sort(key=lambda r: (r["size"] < 2_000_000, r["size"]))
    return out

def archive_videos(query, limit=4):
    """Cari video di archive.org (utamakan domain publik/CC), kembalikan kandidat mp4."""
    out = []
    try:
        q = urllib.parse.quote(f'title:({query}) AND mediatype:(movies)')
        d = http_json(f"https://archive.org/advancedsearch.php?q={q}&fl[]=identifier,title,licenseurl&rows={limit}&output=json", timeout=40)
    except Exception:
        return out
    for doc in (d.get("response", {}).get("docs", []) or []):
        ident = doc.get("identifier")
        lic = (doc.get("licenseurl") or "").lower()
        if ident is None: continue
        if lic and not any(k in lic for k in ("publicdomain", "creativecommons.org/licenses/by", "creativecommons.org/publicdomain")):
            continue
        try:
            meta = http_json(f"https://archive.org/metadata/{urllib.parse.quote(ident)}", timeout=40)
        except Exception:
            continue
        files = []
        for f in meta.get("files", []) or []:
            name = f.get("name", "")
            if name.lower().endswith(".mp4"):
                size = int(f.get("size") or 0)
                if 200_000 < size < MAX_MB * 1_000_000: files.append((size, name))
        if not files: continue
        files.sort()
        size, name = files[0]
        out.append({"title": f"archive.org:{ident} — {doc.get('title','')}", "mime": "video/mp4", "size": size,
                    "url": f"https://archive.org/download/{urllib.parse.quote(ident)}/{urllib.parse.quote(name)}"})
    out.sort(key=lambda r: r["size"])
    return out

def key_tokens(q):
    stop = {"dan", "yang", "di", "ke", "dari", "the", "of", "a", "an", "dan", "untuk"}
    return [t for t in re.sub(r"[^a-zA-Z0-9 ]", " ", q.lower()).split() if len(t) > 2 and t not in stop]

def queries_for(manifest):
    title_main = manifest["title"].split("—")[0].split("–")[0].strip()
    cast = [c["label"] for c in manifest.get("cast", [])]
    places = [p["label"] for p in manifest.get("places", [])]
    evid = [e["label"] for e in manifest.get("evidence", [])]
    wikis = []
    for group in (manifest.get("cast", []), manifest.get("places", [])):
        for it in group:
            if it.get("wikiTitle"): wikis.append(it["wikiTitle"])
    authentic, seen = [], set()
    for q in wikis[:3] + [title_main, cast[0] if cast else "", places[0] if places else ""]:
        if q and q not in seen:
            seen.add(q); authentic.append(q)
    thematic, seen2 = [], set()
    genre_map = {"korupsi": "courtroom trial", "pembunuhan": "police station", "pembunuhan-berantai": "courtroom",
                 "terorisme": "city skyline", "penipuan": "computer fraud", "kejahatan-siber": "computer security",
                 "misteri-belum-terpecahkan": "old building", "penyelundupan": "harbor port", "fakta-menarik": "nature landscape",
                 "teknologi": "computer technology"}
    evid_wiki = (manifest.get("evidence", [{}])[0].get("wikiTitle") if manifest.get("evidence") else "") or ""
    for q in [evid_wiki, places[0].split(",")[0] if places else "", evid[0] if evid else ""]:
        if q and q not in seen and q not in seen2:
            seen2.add(q); thematic.append(q)
    # potong query panjang: ambil inti sebelum koma untuk label tempat panjang
    authentic = [re.sub(r"\s+", " ", q.split(",")[0]).strip()[:60] for q in authentic]
    thematic = [re.sub(r"\s+", " ", q.split(",")[0]).strip()[:60] for q in thematic]
    return authentic, thematic

def harvest_one(channel, slug):
    base = CONTENT / channel / slug
    manifest = load(base / "lib/manifest.json")
    if not manifest: return (channel, slug, {})
    dest_dir = base / "assets"
    report_path = dest_dir / "footage-harvest.json"
    report = load(report_path, {"slug": slug, "channel": channel, "slots": {}})
    have = {s: (dest_dir / f"{s}.mp4") for s in SLOTS}
    existing = {s: p for s, p in have.items() if p.exists() and p.stat().st_size > 100_000}
    need_slots = [s for s in SLOTS if s not in existing]
    if not need_slots:
        print(f"{channel}/{slug}: 5/5 sudah ada")
        return (channel, slug, report.get("slots", {}))
    auth_q_all, them_q_all = queries_for(manifest)
    auth_q, them_q = auth_q_all[:4], them_q_all[:2]
    used_urls = {v.get("sourceUrl") for v in report.get("slots", {}).values() if v.get("sourceUrl")}
    if slug == "komodo-kadal-terbesar":
        used_urls.add("https://upload.wikimedia.org/wikipedia/commons/2/20/Komodo_Dragon.webm")
    found = {}
    tier_of = {}
    def collect(queries, tier, want):
        got = []
        for q in queries:
            if len(got) >= want: break
            res = search_videos(q)
            time.sleep(0.3)
            for r in res:
                if r["url"] in found or r["url"] in used_urls: continue
                toks = key_tokens(q)
                if toks:
                    ttl = r["title"].lower()
                    if not any(t in ttl for t in toks[:3]): continue
                found[r["url"]] = r; tier_of[r["url"]] = tier; r["query"] = q
                got.append(r)
                if len(got) >= want: break
        return got
    auth = collect(auth_q, "authentic", 4)
    if len(auth) < 2 and not os.environ.get("HARVEST_NO_ARCHIVE"):
        extra = []
        for q in auth_q_all[:2]:
            for r in archive_videos(q):
                if r["url"] not in found:
                    toks = key_tokens(q)
                    if toks and not any(t in r["title"].lower() for t in toks[:3]): continue
                    found[r["url"]] = r; tier_of[r["url"]] = "authentic"; r["query"] = q
                    extra.append(r)
            if len(auth) + len(extra) >= 3: break
        auth = auth + extra
    them = collect(them_q, "thematic", 3)
    for slot in list(existing):
        if slot not in report.get("slots", {}):
            report["slots"][slot] = {"tier": "authentic (pre-existing)", "commonsTitle": "Komodo_Dragon.webm (uji manual)" if slug == "komodo-kadal-terbesar" and slot == "prolog" else "unknown", "size": existing[slot].stat().st_size}
    # tugaskan slot kosong berurutan: kandidat autentik mengisi slot awal, tematik mengisi sisanya;
    # unduhan paralel 3, kegagalan diulang sekuensial dengan kandidat berikutnya.
    auth_pool = list(auth); them_pool = list(them)
    filled_auth = sum(1 for v in report.get("slots", {}).values() if str(v.get("tier", "")).startswith("authentic"))
    def take_candidate():
        nonlocal filled_auth
        if filled_auth < 3 and auth_pool: return auth_pool.pop(0)
        if them_pool: return them_pool.pop(0)
        if auth_pool: return auth_pool.pop(0)
        return None
    def dl(slot, r):
        try:
            data = http_bytes_retry(r["url"], timeout=120)
            if len(data) < 100_000: return (slot, r, False)
            (dest_dir / f"{slot}.mp4").write_bytes(data)
            return (slot, r, True)
        except Exception:
            return (slot, r, False)
    tasks = []
    for slot in need_slots:
        r = take_candidate()
        if r: tasks.append((slot, r))
    if tasks:
        with ThreadPoolExecutor(max_workers=3) as ex:
            futs = [ex.submit(dl, s, r) for s, r in tasks]
            for f in as_completed(futs):
                try:
                    slot, r, ok = f.result()
                except Exception:
                    continue
                if ok:
                    tier = tier_of[r["url"]]
                    report["slots"][slot] = {"tier": tier, "query": r["query"], "commonsTitle": r["title"], "mime": r["mime"], "size": (dest_dir / f"{slot}.mp4").stat().st_size, "sourceUrl": r["url"]}
                    if tier == "authentic": filled_auth += 1
                else:
                    # fallthrough sekuensial untuk slot gagal ini
                    while True:
                        r2 = take_candidate()
                        if not r2: break
                        _, _, ok2 = dl(slot, r2)
                        if ok2:
                            tier = tier_of[r2["url"]]
                            report["slots"][slot] = {"tier": tier, "query": r2["query"], "commonsTitle": r2["title"], "mime": r2["mime"], "size": (dest_dir / f"{slot}.mp4").stat().st_size, "sourceUrl": r2["url"]}
                            if tier == "authentic": filled_auth += 1
                            break
    report["channel"] = channel; report["slug"] = slug
    report["counts"] = {"authentic": 3 if len(auth) >= 3 else len(auth), "thematic": 2 if len(them) >= 2 else len(them),
                        "filled": sum(1 for s in SLOTS if (dest_dir / f"{s}.mp4").exists())}
    dest_dir.mkdir(parents=True, exist_ok=True)
    Path(report_path).write_text(json.dumps(report, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    filled = sum(1 for s in SLOTS if (dest_dir / f"{s}.mp4").exists() and (dest_dir / f"{s}.mp4").stat().st_size > 100_000)
    print(f"{channel}/{slug}: {filled}/5 (authentic-candidates={len(auth)}, thematic-candidates={len(them)})")
    return (channel, slug, report["slots"])

def main():
    wanted = sys.argv[1:]
    channels_wanted = [w for w in wanted if w in ("timenull", "korex", "excode")]
    slugs_wanted = [w for w in wanted if w not in ("timenull", "korex", "excode")]
    contents = []
    for ch in ["timenull", "korex", "excode"]:
        if channels_wanted and ch not in channels_wanted: continue
        base = CONTENT / ch
        for d in sorted(os.listdir(base)):
            if d == "assets" or not (base / d).is_dir(): continue
            if slugs_wanted and d not in slugs_wanted: continue
            contents.append((ch, d))
    print(f"panen {len(contents)} konten")
    total_filled = 0
    for ch, slug in contents:
        _, _, slots = harvest_one(ch, slug)
        total_filled += sum(1 for s in SLOTS if (CONTENT / ch / slug / "assets" / f"{s}.mp4").exists())
    print(f"SELESAI panen — slot terisi: {total_filled}/{len(contents)*5}")

if __name__ == "__main__":
    main()
