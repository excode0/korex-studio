# Pencari + pengunduh footage otomatis (ext-tools).
#
# Alur per konten (semua progres tercetak live di terminal):
#   1. Baca daftar title dari ext-tools/list-konten-<channel>.md
#      (fallback: manifest.json semua konten channel tersebut).
#   2. Cari footage SUMBER ASLI di banyak sumber sekaligus:
#        - inventaris lokal assets/footage-list.json (link foto/video yang sudah terpetakan)
#        - Wikimedia Commons API (video + gambar subjek)
#        - Archive.org advancedsearch (film/video domain publik & CC)
#        - NASA Images API (subjek sains/antariksa)
#        - Library of Congress API (arsip sejarah)
#        - Bing Web Search (hasil web umum; redirect di-unwrap, difilter relevansi)
#      Hasil difilter token subjek + domain terlarang (sosial/porn/spam); hanya
#      URL media langsung yang diunduh, halaman biasa dicatat sebagai kandidat tautan.
#   3. Unduh dengan progress bar terminal (persen + MB, retry 429).
#   4. Video: cari segmen objeknya via deteksi scene ffmpeg + skor gerak antar-frame
#      (Pillow), lalu potong menjadi klip <= --clip-seconds detik di slotnya:
#        slot video -> assets/videos/<chapterId>.mp4
#        foto       -> assets/photos/<nama-berkas>
#      Bila tidak ada video yang layak, foto asli subjek tetap terpasang di photos/.
#   5. Ringkasan akhir + laporan JSON di ext-tools/auto-footage-report.json.
#
# CONTOH
#   python ext-tools/auto-footage.py timenull --dry-run --limit 3
#   python ext-tools/auto-footage.py korex --slug platipus-deteksi-listrik
#   python ext-tools/auto-footage.py excode --clip-seconds 20 --max-videos 2
#
# Resumable: berkas tujuan yang sudah ada dilewati (kecuali --force) dan hasil
# pencarian di-cache di ext-tools/.auto-footage-cache.json, jadi run yang
# terputus dapat dilanjutkan tanpa mengulang pencarian yang sama.

import argparse
import base64
import html as html_mod
import json
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src" / "content"
EXT = Path(__file__).resolve().parent
CACHE_PATH = EXT / ".auto-footage-cache.json"
REPORT_PATH = EXT / "auto-footage-report.json"
USED_URLS_PATH = EXT / ".auto-footage-used-urls.json"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"}
STOP = {"dan", "yang", "di", "ke", "dari", "the", "of", "a", "an", "untuk", "video", "footage", "fakta", "menarik"}
EXCLUDE_DOMAINS = ("bokep", "xnxx", "xhamster", "porn", "facebook.com", "instagram.com", "tiktok.com",
                   "twitter.com", "x.com", "pinterest.", "reddit.com", "quora.com", "shutterstock",
                   "dreamstime", "alamy", "gettyimages", "istockphoto")
IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
VID_EXTS = {".mp4", ".webm", ".mov"}
SLOT_ORDER = ["prolog", "bab-1", "bab-2", "vonis", "sesudahnya", "bab-3", "bab-4"]
CHANNELS = ["timenull", "korex", "excode"]


def log(msg):
    print(msg, flush=True)


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", str(s).lower()).strip("-")[:60] or "foto"


def key_tokens(q):
    return [t for t in re.sub(r"[^a-zA-Z0-9 ]", " ", str(q).lower()).split() if len(t) > 2 and t not in STOP]


def load_json(path, fb=None):
    try:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    except Exception:
        return fb


def http_get(url, timeout=60, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            last = e
            if e.code == 429 and i < tries - 1:
                time.sleep(15 * (i + 1)); continue
            raise
        except Exception as e:
            last = e
            if i < tries - 1:
                time.sleep(3 * (i + 1)); continue
            raise
    raise last


def http_json(url, timeout=12, tries=1):
    return json.loads(http_get(url, timeout=timeout, tries=tries).decode("utf-8", "replace"))


def download_with_progress(url, dest: Path, label: str):
    dest.parent.mkdir(parents=True, exist_ok=True)
    part = dest.with_suffix(dest.suffix + ".part")
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=180) as r:
        total = r.headers.get("Content-Length")
        total = int(total) if total and str(total).isdigit() else 0
        got = 0
        with open(part, "wb") as f:
            while True:
                chunk = r.read(262144)
                if not chunk:
                    break
                f.write(chunk); got += len(chunk)
                if total:
                    pct = got * 100 // total
                    print(f"\r    {label}: {pct}% ({got/1048576:.1f}/{total/1048576:.1f} MB)", end="", flush=True)
                elif got % (4 * 262144) < 262144:
                    print(f"\r    {label}: {got/1048576:.1f} MB...", end="", flush=True)
    print("", flush=True)
    if part.stat().st_size < 512:
        part.unlink(missing_ok=True)
        raise ValueError("unduhan terlalu kecil")
    part.replace(dest)
    return dest.stat().st_size


def load_used_urls():
    try:
        data = json.loads(USED_URLS_PATH.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_used_urls(used):
    try:
        USED_URLS_PATH.write_text(json.dumps(used, ensure_ascii=False, indent=1), encoding="utf-8")
    except Exception:
        pass


def find_ffmpeg():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    for cand in sorted((ROOT / "node_modules").glob("@remotion/compositor-*/ffmpeg.exe")):
        return str(cand)
    return None


def probe_duration(ffmpeg, path: Path):
    try:
        r = subprocess.run([ffmpeg, "-i", str(path)], capture_output=True, text=True, timeout=60)
        m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", r.stderr or "")
        if m:
            return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    except Exception:
        pass
    return None


def scene_times(ffmpeg, path: Path):
    try:
        r = subprocess.run([ffmpeg, "-i", str(path), "-vf", "select='gt(scene,0.35)',showinfo",
                            "-f", "null", "-"], capture_output=True, text=True, timeout=600)
        times = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", r.stderr or "")]
        return sorted(set(times))
    except Exception:
        return []


def best_clip_start(ffmpeg, src: Path, duration: float, clip_len: float):
    """Pilih awal klip: batas scene terdekat + skor gerak antar-frame (Pillow bila ada)."""
    candidates = {0.0}
    for t in scene_times(ffmpeg, src):
        if 0 <= t <= max(0.0, duration - 1):
            candidates.add(round(t, 2))
    try:
        from PIL import Image, ImageChops, ImageStat
        import tempfile
        with tempfile.TemporaryDirectory() as td:
            # Ekstraksi per detik via seek (fps filter tidak andal di build ffmpeg bawaan Remotion).
            step = 1.0
            if duration > 240:
                step = float((int(duration) // 240) + 1)
            t = 0.0; idx = 0
            while t < duration and idx < 300:
                out = Path(td) / f"t{idx:04d}.jpg"
                subprocess.run([ffmpeg, "-y", "-v", "error", "-ss", str(t), "-i", str(src),
                                "-frames:v", "1", "-vf", "scale=160:-2", "-qscale:v", "6", str(out)],
                               capture_output=True, timeout=60)
                if out.exists():
                    idx += 1
                t += step
            thumbs = sorted(Path(td).glob("t*.jpg"))
            if len(thumbs) < 2:
                return 0.0, "tanpa-thumb"
            diffs = []
            prev = Image.open(thumbs[0]).convert("L")
            for p in thumbs[1:]:
                cur = Image.open(p).convert("L")
                if cur.size != prev.size:
                    cur = cur.resize(prev.size)
                diffs.append(ImageStat.Stat(ImageChops.difference(prev, cur)).mean[0])
                prev = cur
            # diffs[k] = gerak antara detik k dan k+1
            best_start, best_score = 0.0, -1.0
            span = max(1, int(clip_len))
            for s in list(candidates) + [float(x) for x in range(0, max(1, int(duration)))]:
                lo = int(s); hi = min(len(diffs), lo + span)
                score = sum(diffs[lo:hi])
                if score > best_score:
                    best_score, best_start = score, float(lo)
            return best_start, f"motion-score={best_score:.1f}"
    except Exception as e:
        return 0.0, f"motion-gagal({e})"


def clip_video(ffmpeg, src: Path, dst: Path, start: float, duration: float):
    tmp = dst.with_suffix(".clip.mp4")
    args = [ffmpeg, "-y", "-ss", str(start), "-t", str(duration), "-i", str(src),
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "23",
            "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(tmp)]
    r = subprocess.run(args, capture_output=True, text=True, timeout=900)
    if r.returncode == 0 and tmp.exists() and tmp.stat().st_size > 0:
        tmp.replace(dst)
        return True
    if tmp.exists():
        tmp.unlink(missing_ok=True)
    return False


# ---------------- sumber pencarian ----------------

def commons_videos(query, limit=6):
    try:
        d = http_json("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
            "action": "query", "format": "json", "generator": "search",
            "gsrsearch": f"{query} filetype:video", "gsrnamespace": 6, "gsrlimit": 10,
            "prop": "imageinfo", "iiprop": "url|size|mime"}), timeout=12, tries=1)
    except Exception:
        return []
    out = []
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [None])[0]
        if not ii: continue
        if ii.get("mime") not in ("video/webm", "video/mp4"): continue
        size = ii.get("size") or 0
        if not (200_000 < size < 30_000_000): continue
        out.append({"title": p.get("title", ""), "url": (ii.get("url") or "").split("?")[0],
                    "kind": "video", "source": "commons", "size": size})
    out.sort(key=lambda r: (r["size"] < 2_000_000, r["size"]))
    return out[:limit]


def archive_videos(query, limit=4):
    out = []
    try:
        q = urllib.parse.quote(f'title:({query}) AND mediatype:(movies)')
        d = http_json(f"https://archive.org/advancedsearch.php?q={q}&fl[]=identifier,title,licenseurl&rows={limit}&output=json", timeout=20, tries=1)
    except Exception:
        return out
    for doc in (d.get("response", {}).get("docs", []) or []):
        ident = doc.get("identifier")
        lic = (doc.get("licenseurl") or "").lower()
        if ident is None: continue
        if lic and not any(k in lic for k in ("publicdomain", "creativecommons.org/licenses/by", "creativecommons.org/publicdomain")):
            continue
        try:
            meta = http_json(f"https://archive.org/metadata/{urllib.parse.quote(ident)}", timeout=15, tries=1)
        except Exception:
            continue
        files = []
        for f in meta.get("files", []) or []:
            name = f.get("name", "")
            if name.lower().endswith(".mp4"):
                size = int(f.get("size") or 0)
                if 200_000 < size < 30_000_000:
                    files.append((size, name))
        if not files: continue
        files.sort()
        size, name = files[0]
        out.append({"title": f"archive.org: {doc.get('title','')}", "kind": "video", "source": "archive",
                    "url": f"https://archive.org/download/{urllib.parse.quote(ident)}/{urllib.parse.quote(name)}", "size": size})
    return out


def nasa_media(query, limit=4):
    out = []
    for media_type in ("image", "video"):
        try:
            d = http_json("https://images.nasa.gov/api/search?" + urllib.parse.urlencode(
                {"q": query, "media_type": media_type, "page_size": 5}), timeout=12, tries=1)
        except Exception:
            continue
        for item in (d.get("collection", {}).get("items", []) or [])[:5]:
            data = (item.get("data") or [{}])[0]
            title = data.get("title") or ""
            links = item.get("links") or []
            href = (links[0].get("href") if links else None)
            page = item.get("href")
            if href and media_type == "image":
                out.append({"title": title, "url": href, "kind": "photo", "source": "nasa"})
            elif page:
                out.append({"title": title, "url": page, "kind": "video" if media_type == "video" else "photo",
                            "source": "nasa-page"})
            if len(out) >= limit:
                break
    return out[:limit]


def loc_media(query, limit=4):
    out = []
    try:
        d = http_json("https://www.loc.gov/search/?" + urllib.parse.urlencode(
            {"q": query, "fo": "json", "c": 20}), timeout=12, tries=1)
    except Exception:
        return out
    for it in (d.get("results") or [])[:10]:
        title = it.get("title") or ""
        img = None
        imgs = it.get("image_url") or it.get("image") or []
        if isinstance(imgs, list) and imgs:
            img = imgs[0]
        elif isinstance(imgs, str):
            img = imgs
        if img:
            out.append({"title": title, "url": img, "kind": "photo", "source": "loc"})
        elif it.get("url"):
            out.append({"title": title, "url": it["url"], "kind": "photo", "source": "loc-page"})
        if len(out) >= limit:
            break
    return out


def _bing_unwrap(u):
    u = html_mod.unescape(u)
    if "/ck/a" in u:
        qs = urllib.parse.parse_qs(urllib.parse.urlparse(u).query)
        raw = (qs.get("u") or [None])[0]
        if raw and raw.startswith("a1"):
            token = raw[2:]; token += "=" * (-len(token) % 4)
            try:
                return base64.urlsafe_b64decode(token).decode("utf-8", "replace")
            except Exception:
                return u
    return u


def bing_search(query, limit=6):
    try:
        page = http_get("https://www.bing.com/search?" + urllib.parse.urlencode(
            {"q": query, "count": 25, "mkt": "en-US", "setlang": "en-US", "cc": "US"}), timeout=15, tries=1).decode("utf-8", "replace")
    except Exception:
        return []
    out = []
    for m in re.finditer(r"<h2[^>]*><a[^>]+href=\"([^\"]+)\"[^>]*>(.*?)</a>", page, re.S):
        u = _bing_unwrap(m.group(1))
        title = re.sub(r"<[^>]+>", "", m.group(2))
        title = html_mod.unescape(title).strip()
        if u.startswith("http") and u not in [x["url"] for x in out]:
            kind = "video" if Path(u.split("?")[0]).suffix.lower() in VID_EXTS else "photo"
            out.append({"title": title, "url": u, "kind": kind, "source": "bing"})
        if len(out) >= limit:
            break
    return out


def is_excluded(url):
    u = str(url).lower()
    return any(x in u for x in EXCLUDE_DOMAINS)


def relevance_ok(query, cand):
    toks = key_tokens(query)
    if not toks:
        return True
    text = (str(cand.get("title") or "") + " " + str(cand.get("url") or "")).lower()
    return any(t in text for t in toks[:4])


def is_direct_media(url, kind):
    s = str(url or "").split("?")[0]
    if kind == "video":
        return (Path(s).suffix.lower() in VID_EXTS or "archive.org/download" in s
                or "upload.wikimedia.org" in s or "images-assets.nasa.gov" in s)
    return (Path(s).suffix.lower() in IMG_EXTS or "upload.wikimedia.org" in s
            or "images-assets.nasa.gov" in s or "Special:FilePath" in s)


# ---------------- muat title konten ----------------

def load_title_map(channel):
    """title -> (slug, manifest, footage-list doc). Sumber title: manifest.json per folder."""
    base = CONTENT / channel
    out = {}
    if not base.exists():
        return out
    for d in sorted(p for p in base.iterdir() if p.is_dir() and p.name != "assets"):
        man = load_json(d / "lib/manifest.json")
        if man and man.get("title"):
            fl = load_json(d / "assets/footage-list.json") or {}
            out[man["title"]] = (d.name, man, fl, d)
    return out


def read_titles(channel):
    p = EXT / f"list-konten-{channel}.md"
    titles = []
    if p.exists():
        titles = [l.strip() for l in p.read_text(encoding="utf-8").splitlines() if l.strip()]
    return titles


def main():
    ap = argparse.ArgumentParser(description="Cari + unduh footage otomatis per konten (progress terminal).")
    ap.add_argument("targets", nargs="*", help="channel (timenull|korex|excode) dan/atau slug")
    ap.add_argument("--slug", default=None, help="hanya slug ini")
    ap.add_argument("--limit", type=int, default=0, help="batasi jumlah konten (0=semua)")
    ap.add_argument("--dry-run", action="store_true", help="cari + rencana saja, tanpa unduh")
    ap.add_argument("--clip-seconds", type=float, default=30, help="panjang maks klip video (detik)")
    ap.add_argument("--no-clip", action="store_true")
    ap.add_argument("--max-videos", type=int, default=5)
    ap.add_argument("--max-photos", type=int, default=6)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    chans = [t for t in args.targets if t in CHANNELS] or CHANNELS
    slug_filter = args.slug or next((t for t in args.targets if t not in CHANNELS), None)
    ffmpeg = find_ffmpeg()
    used_urls = load_used_urls()
    cache = load_json(CACHE_PATH, {"queries": {}}) or {"queries": {}}
    qcache = cache.setdefault("queries", {})

    def cached_search(key, fn):
        if key in qcache:
            return qcache[key]
        try:
            res = fn()
        except Exception as e:
            print(f"    (pencarian gagal {key}: {e})", flush=True)
            res = []
        qcache[key] = res
        CACHE_PATH.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
        return res

    grand = {"contents": 0, "videos": 0, "photos": 0, "clipped": 0, "skipped": 0, "failed": 0}
    report = []

    for channel in chans:
        tmap = load_title_map(channel)
        titles = read_titles(channel)
        if not titles:
            titles = sorted(tmap.keys())
        work = []
        for t in titles:
            if t in tmap:
                work.append((t, tmap[t]))
            else:
                print(f"  lewati (title tak ada di manifest): {t}", flush=True)
        if slug_filter:
            work = [(t, v) for t, v in work if v[0] == slug_filter]
        if args.limit:
            work = work[:args.limit]
        print(f"\n=== {channel}: {len(work)} konten akan diproses ===", flush=True)

        for idx, (title, (slug, man, flist, cdir)) in enumerate(work, 1):
            assets = cdir / "assets"
            videos_dir = assets / "videos"; photos_dir = assets / "photos"
            videos_dir.mkdir(parents=True, exist_ok=True)
            photos_dir.mkdir(parents=True, exist_ok=True)
            grand["contents"] += 1
            print(f"\n[{channel} {idx}/{len(work)}] {slug} — {title}", flush=True)

            # query subjek: wikiTitle cast pertama, lalu judul konten
            subjects = []
            for grp in ("cast", "places", "evidence"):
                for it in man.get(grp, []) or []:
                    if it.get("wikiTitle") and it["wikiTitle"] not in subjects:
                        subjects.append(it["wikiTitle"])
            main_q = subjects[0] if subjects else title.split("—")[0].strip()
            print(f"  [1/4] mencari footage untuk: {main_q}", flush=True)
            cand = []
            search_sources = [
                ("commons", f"commons-vid:{main_q}", lambda: commons_videos(main_q)),
                ("archive", f"archive-vid:{main_q}", lambda: archive_videos(main_q)),
                ("nasa", f"nasa:{main_q}", lambda: nasa_media(main_q)),
                ("loc", f"loc:{main_q}", lambda: loc_media(main_q)),
                ("bing", f"bing:{main_q} footage", lambda: bing_search(main_q + " footage")),
            ]
            search_t0 = time.time()
            for src_name, cache_key, fn in search_sources:
                if time.time() - search_t0 > 45 and cache_key not in qcache:
                    print(f"    [search] {src_name} dilewati (budget 45dtk/konten)", flush=True)
                    continue
                t_src = time.time()
                got = cached_search(cache_key, fn)
                cand += got
                print(f"    [search] {src_name}: {len(got)} kandidat ({time.time()-t_src:.1f}d)", flush=True)
            # saring domain terlarang + relevansi token subjek
            cand = [c for c in cand if not is_excluded(c.get("url")) and relevance_ok(main_q, c) and c.get("url")]
            # dedupe url
            seen = set(); uniq = []
            for c in cand:
                if c["url"] in seen: continue
                seen.add(c["url"]); uniq.append(c)
            cand = uniq
            print(f"  [1/4] kandidat relevan: {len(cand)} "
                  f"(video langsung: {sum(1 for c in cand if c['kind']=='video' and is_direct_media(c['url'],'video'))}, "
                  f"foto langsung: {sum(1 for c in cand if c['kind']=='photo' and is_direct_media(c['url'],'photo'))})", flush=True)
            for c in cand[:6]:
                print(f"      - [{c.get('source')}/{c.get('kind')}] {str(c.get('title'))[:70]} -> {str(c.get('url'))[:120]}", flush=True)

            # inventaris lokal: foto dari footage-list (hint/direct) diprioritaskan sebagai kandidat foto
            local_photos = []
            for p in (flist.get("photos") or []):
                u = p.get("downloadUrlHint")
                if not u and p.get("imageUrl") and is_direct_media(p.get("imageUrl"), "photo"):
                    u = p["imageUrl"]
                if u:
                    local_photos.append({"title": p.get("label"), "url": u, "kind": "photo", "source": "footage-list",
                                         "targetName": Path(p.get("targetPath") or "").name or None})
            local_videos = []
            for s in (flist.get("slots") or []):
                prev = s.get("previousSource") or {}
                if prev.get("sourceUrl"):
                    local_videos.append({"title": prev.get("title"), "url": prev["sourceUrl"], "kind": "video", "source": "previous-harvest"})

            used_slots = []
            made = {"videos": 0, "photos": 0, "clipped": 0}

            if args.dry_run:
                print("  [dry-run] pencarian selesai; tidak ada unduhan.", flush=True)
                report.append({"channel": channel, "slug": slug, "title": title, "dryRun": True,
                               "candidates": len(cand), "localPhotos": len(local_photos), "localVideos": len(local_videos)})
                continue

            # ---- video: unduh kandidat langsung, klip pada segmen objek, posisikan per slot ----
            video_cands = local_videos + [c for c in cand if c.get("kind") == "video" and is_direct_media(c.get("url"), "video")]
            slot_order = SLOT_ORDER
            vi = 0
            for cand_v in video_cands:
                if made["videos"] >= args.max_videos or vi >= len(slot_order):
                    break
                slot = slot_order[vi]
                dest = videos_dir / f"{slot}.mp4"
                if dest.exists() and dest.stat().st_size > 0 and not args.force:
                    print(f"  [video] {slot}: sudah ada ({dest.stat().st_size//1024} KB), lewati", flush=True)
                    vi += 1; used_slots.append(slot); continue
                if cand_v.get("url") in used_urls and used_urls[cand_v["url"]] != f"{channel}/{slug}":
                    print(f"  [video] lewati duplikat global {slot}: sudah dipakai {used_urls[cand_v['url']]}", flush=True)
                    continue
                print(f"  [2/4] unduh video {slot} <- {cand_v.get('source')}: {str(cand_v.get('url'))[:110]}", flush=True)
                tmp_dest = videos_dir / f".tmp-{slot}.src"
                try:
                    download_with_progress(cand_v["url"], tmp_dest, f"{slug}/{slot}")
                except Exception as e:
                    print(f"  [video] GAGAL unduh {slot}: {e}", flush=True)
                    grand["failed"] += 1
                    try: tmp_dest.unlink(missing_ok=True)
                    except Exception: pass
                    continue
                if (not args.no_clip) and ffmpeg:
                    dur = probe_duration(ffmpeg, tmp_dest)
                    want = float(args.clip_seconds) if args.clip_seconds else 0
                    if dur and want and dur > want:
                        print(f"  [3/4] video {dur:.1f}s — mencari segmen objek (scene+motion)...", flush=True)
                        start, note = best_clip_start(ffmpeg, tmp_dest, dur, want)
                        print(f"  [3/4] klip mulai {start:.1f}s ({note}) durasi {want:.0f}s", flush=True)
                        if clip_video(ffmpeg, tmp_dest, dest, start, want):
                            made["clipped"] += 1; grand["clipped"] += 1
                            print(f"  [3/4] klip tersimpan: videos/{slot}.mp4", flush=True)
                        else:
                            tmp_dest.replace(dest)
                            print(f"  [3/4] klip gagal ffmpeg — berkas utuh disimpan sebagai videos/{slot}.mp4", flush=True)
                        try:
                            if tmp_dest.exists() and dest.exists():
                                tmp_dest.unlink()
                        except Exception:
                            pass
                    else:
                        tmp_dest.replace(dest)
                        print(f"  [3/4] video <= {want:.0f}s, disimpan utuh: videos/{slot}.mp4", flush=True)
                else:
                    tmp_dest.replace(dest)
                    print(f"  [3/4] disimpan utuh: videos/{slot}.mp4", flush=True)
                made["videos"] += 1; grand["videos"] += 1; vi += 1; used_slots.append(slot)
                if cand_v.get("url"):
                    used_urls[cand_v["url"]] = f"{channel}/{slug}"; save_used_urls(used_urls)

            # ---- foto: unduh kandidat langsung ke photos/ ----
            photo_cands = local_photos + [c for c in cand if c.get("kind") == "photo" and is_direct_media(c.get("url"), "photo")]
            pi = 0
            for cand_p in photo_cands:
                if made["photos"] >= args.max_photos:
                    break
                name = cand_p.get("targetName") or entry_name_for(cand_p, pi)
                dest = photos_dir / name
                if dest.exists() and dest.stat().st_size > 0 and not args.force:
                    continue
                if cand_p.get("url") in used_urls and used_urls[cand_p["url"]] != f"{channel}/{slug}":
                    print(f"  [foto] lewati duplikat global {name}: sudah dipakai {used_urls[cand_p['url']]}", flush=True)
                    continue
                print(f"  [2/4] unduh foto <- {cand_p.get('source')}: {str(cand_p.get('url'))[:110]}", flush=True)
                try:
                    download_with_progress(cand_p["url"], dest, f"{slug}/{name}")
                    made["photos"] += 1; grand["photos"] += 1; pi += 1
                    if cand_p.get("url"):
                        used_urls[cand_p["url"]] = f"{channel}/{slug}"; save_used_urls(used_urls)
                    print(f"  [done] photos/{name}", flush=True)
                except Exception as e:
                    print(f"  [foto] GAGAL {name}: {e}", flush=True)
                    grand["failed"] += 1
            print(f"  [4/4] selesai {slug}: video={made['videos']} (klip={made['clipped']}) foto={made['photos']} slot={used_slots}", flush=True)
            report.append({"channel": channel, "slug": slug, "title": title, "candidates": len(cand),
                           "videos": made["videos"], "clipped": made["clipped"], "photos": made["photos"], "slots": used_slots})

    print("\n=== RINGKASAN ===")
    print(f"konten diproses: {grand['contents']} | video terpasang: {grand['videos']} (klip: {grand['clipped']}) | foto terpasang: {grand['photos']} | gagal: {grand['failed']}")
    if not args.dry_run:
        REPORT_PATH.write_text(json.dumps({"summary": grand, "results": report}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"laporan: {REPORT_PATH}")


def entry_name_for(cand, idx):
    u = str(cand.get("url") or "").split("?")[0]
    ext = Path(u).suffix.lower()
    if ext == ".jpeg":
        ext = ".jpg"
    if ext not in IMG_EXTS:
        ext = ".jpg"
    base = slugify(cand.get("title") or f"auto-{idx+1}")
    return f"auto-{idx+1}-{base}{ext}"


if __name__ == "__main__":
    main()
