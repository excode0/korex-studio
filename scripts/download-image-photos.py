#!/usr/bin/env python3
"""
Unduh foto asli dari pencarian gambar (mode gambar) untuk konten yang
folder assets/photos/ nya kosong, memakai daftar foto di
assets/footage-list.json (label + wikiTitle Inggris + targetPath).

Catatan sumber: halaman Google Images tidak bisa diambil tanpa browser
(hanya shell JS, 0 hasil ter-parse dalam pengujian; Brave 429, DuckDuckGo
SSL putus) dan Bing Images dari IP Indonesia sering mengembalikan spam
SEO untuk query Inggris. Karena itu urutan engine gambarnya:
Yandex Images (paling akurat, termasuk istilah langka) -> Bing Images ->
Wikimedia Commons (API resmi, cadangan). URL sumber asli, judul halaman,
dan engine dicatat per foto. Perilaku Bing untuk istilah umum tetap dipakai
bila Yandex tidak memberi hasil relevan.

Anti-duplikasi:
  - SHA256 global: tidak ada hash yang sama dengan foto existing mana pun
    di 3 channel, maupun dengan foto yang baru diunduh dalam run ini.
  - aHash perseptual 8x8: kandidat ditolak bila jarak Hamming <= 6 dari
    foto existing / yang baru (menangkap crop/resize gambar yang sama).

Relevansi:
  - Query per item: wikiTitle, lalu label, lalu judul utama konten.
  - Judul hasil (t) + purl wajib mengandung token query yang cukup.
  - Bukan logo/vektor/clipart/ilustrasi; ukuran >= 18KB dan >= 400px sisi panjang.

Resumable: berkas yang sudah ada di photos/ dilewati; status dicatat ke
footage-list.json (imageUrl=murl, pageTitle, credit=domain, license)
dan lib/media.manifest.json (localPhotos).

Pakai:
  python scripts/download-image-photos.py                 # semua konten kosong
  python scripts/download-image-photos.py korex:slug ...  # konten tertentu
  python scripts/download-image-photos.py --limit 3        # tes 3 konten pertama
"""
import hashlib, html as htmlmod, io, json, os, random, re, sys, time
import urllib.parse, urllib.request, urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src/content"
CHANNELS = ["korex", "excode", "timenull"]
IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")
HEADERS = {"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"}
STOP = set("""the a an of dan yang di ke dari untuk dengan adalah ini itu pada oleh
dalam sebagai tidak akan telah juga para para-""".split())
REJECT_TITLE = ("logo", "vector", "clipart", "cartoon", "illustration",
                "drawing", "template", "icon ", "silhouette", "coloring",
                "watermark")
# domain/agen foto stok ber-watermark pada preview gratisan
REJECT_DOMAIN = ("dreamstime", "shutterstock", "gettyimages", "istockphoto",
                 "alamy.com", "123rf.com", "depositphotos", "vecteezy",
                 "pngtree", "colourbox", "stock.adobe")

_report_path = ROOT / "data" / "photo-download-empty207.json"


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:70] or "foto"


def tokens(s):
    out = []
    for w in re.findall(r"[a-z0-9]+", (s or "").lower()):
        if len(w) >= 3 and w not in STOP and w not in out:
            out.append(w)
    return out


def fetch(url, timeout=25, tries=3):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read(), r.headers.get_content_type() or ""
        except Exception as e:
            last = e
            time.sleep(2 * (i + 1) + random.random())
    raise last


def bing_search(query, count=35):
    url = "https://www.bing.com/images/search?" + urllib.parse.urlencode(
        {"q": query, "count": count, "first": 1})
    raw, _ = fetch(url)
    page = raw.decode("utf-8", "ignore")
    out = []
    for m in re.findall(r'class="iusc"[^>]*\sm="([^"]+)"', page):
        try:
            d = json.loads(htmlmod.unescape(m))
        except Exception:
            continue
        if d.get("murl"):
            d["_engine"] = "bing-images"
            out.append(d)
    return out


def yandex_search(query):
    """Yandex Images: akurat juga untuk istilah langka. Halaman memuat JSON
    ter-escape dengan snippet{title,domain,url} lalu viewerData.img_href."""
    url = "https://yandex.com/images/search?" + urllib.parse.urlencode({"text": query})
    raw, _ = fetch(url)
    page = htmlmod.unescape(raw.decode("utf-8", "ignore"))
    if "img_href" not in page:
        return []
    out = []
    for m in re.finditer(
            r'"snippet":\{"title":"(?P<title>(?:[^"\\]|\\.)*)","domain":"[^"]*","url":"(?P<url>[^"]*)"'
            r'.*?"img_href":"(?P<img>[^"]*)"', page, re.S):
        title = m.group("title").encode().decode("unicode_escape", "ignore")
        img = m.group("img").replace("\\/", "/")
        if img.lower().split("?")[0].endswith((".jpg", ".jpeg", ".png", ".webp")):
            out.append({"murl": img, "purl": m.group("url"), "t": title,
                        "_engine": "yandex-images"})
    return out


def commons_search(query, limit=10):
    """Cadangan terakhir: pencarian berkas Wikimedia Commons (istilah eksak),
    dengan UA bot sopan sesuai robot policy Wikimedia. Kredit+lisensi asli."""
    params = {"action": "query", "format": "json", "generator": "search",
              "gsrsearch": query + " filetype:bitmap", "gsrnamespace": 6,
              "gsrlimit": limit, "prop": "imageinfo",
              "iiprop": "url|size|mime|extmetadata", "iiurlwidth": 1280}
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(
        url, headers={"User-Agent": "KorexStudioPhotoHarvest/0.1 (local; python-urllib)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        d = json.load(r)
    pages = d.get("query", {}).get("pages", {})
    out = []
    for p in sorted(pages.values(), key=lambda x: x.get("index", 99)):
        ii = (p.get("imageinfo") or [None])[0]
        if not ii or not (ii.get("mime") or "").startswith("image/"):
            continue
        if ii.get("mime") == "image/svg+xml":
            continue
        em = ii.get("extmetadata") or {}
        lic = (em.get("LicenseShortName") or {}).get("value") or "Commons, lihat halaman berkas"
        artist = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", (em.get("Artist") or {}).get("value") or "")).strip()
        out.append({"murl": ii.get("thumburl") or ii.get("url"), "purl": ii.get("descriptionurl"),
                    "t": re.sub(r"^File:", "", p.get("title") or ""),
                    "_engine": "wikimedia-commons", "_credit": artist or "Wikimedia Commons",
                    "_license": lic})
    return out


def image_kind(data):
    if data[:3] == b"\xff\xd8\xff":
        return "jpg"
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    return None


def ahash(data):
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(data)).convert("L").resize((8, 8))
        px = list(im.get_flattened_data()) if hasattr(im, "get_flattened_data") else list(im.getdata())
        avg = sum(px) / len(px)
        bits = 0
        for p in px:
            bits = (bits << 1) | (1 if p > avg else 0)
        return bits
    except Exception:
        return None


def hamming(a, b):
    return bin(a ^ b).count("1")


class Dedup:
    def __init__(self):
        self.sha = set()
        self.ah = []  # list[int]
        n = 0
        for ch in CHANNELS:
            base = CONTENT / ch
            if not base.exists():
                continue
            for p in base.rglob("photos/*"):
                if p.is_file() and p.suffix.lower() in IMG_EXTS:
                    try:
                        data = p.read_bytes()
                    except Exception:
                        continue
                    self.sha.add(hashlib.sha256(data).hexdigest())
                    h = ahash(data)
                    if h is not None:
                        self.ah.append(h)
                    n += 1
        print(f"dedup pool: {n} foto existing, {len(self.sha)} hash unik")
        self.existing_ah = len(self.ah)

    def is_dup(self, data, h):
        if hashlib.sha256(data).hexdigest() in self.sha:
            return "sha256"
        if h is not None:
            for x in self.ah:
                if hamming(x, h) <= 6:
                    return "phash"
        return None

    def register(self, data, h):
        self.sha.add(hashlib.sha256(data).hexdigest())
        if h is not None:
            self.ah.append(h)


def relevance_ok(query, cand):
    qt = tokens(query)
    if not qt:
        return False
    text = " ".join(tokens((cand.get("t") or "") + " " + (cand.get("purl") or "")))
    textset = set(text.split())
    hit = [t for t in qt if t in textset]
    if not hit:
        return False
    # minimal separuh token query (dan separuh token khas) harus muncul di
    # judul/URL halaman sumber; mencegah "flowering" generik lolos sebagai
    # foto bambu berbunga, dsb.
    if len(hit) / len(qt) < 0.5:
        return False
    distinctive = [t for t in qt if len(t) >= 5]
    if distinctive and sum(1 for t in distinctive if t in textset) / len(distinctive) < 0.5:
        return False
    return True


def try_download(query, dedup, attempts=10):
    """Urutan engine: Yandex Images -> Bing Images -> Wikimedia Commons.
    Kembalikan (data, ext, cand, ahash) dari kandidat pertama yang lolos."""
    cands = []
    for engine in (yandex_search, bing_search, commons_search):
        time.sleep(0.7 + random.random() * 0.8)
        try:
            got = engine(query)
        except Exception as e:
            print(f"    {engine.__name__} gagal ({query!r}): {e}")
            got = []
        if got:
            cands = got
            break
    if not cands:
        return None
    tried = 0
    for cand in cands:
        if tried >= attempts:
            break
        t = (cand.get("t") or "").lower()
        if any(w in t for w in REJECT_TITLE):
            continue
        dom = ((cand.get("purl") or "") + " " + (cand.get("murl") or "")).lower()
        if any(w in dom for w in REJECT_DOMAIN):
            continue
        murl = cand.get("murl") or ""
        if not murl.lower().split("?")[0].endswith((".jpg", ".jpeg", ".png", ".webp")):
            continue
        if not relevance_ok(query, cand):
            continue
        tried += 1
        try:
            data, _ = fetch(murl, timeout=30, tries=2)
        except Exception:
            continue
        ext = image_kind(data)
        if not ext or len(data) < 18000:
            continue
        try:
            from PIL import Image
            im = Image.open(io.BytesIO(data))
            w, h = im.size
            if max(w, h) < 400:
                continue
        except Exception:
            continue
        ah = ahash(data)
        dup = dedup.is_dup(data, ah)
        if dup:
            continue
        return data, ext, cand, ah
    return None


def empty_contents():
    out = []
    for ch in CHANNELS:
        base = CONTENT / ch
        for slug in sorted(os.listdir(base)):
            cdir = base / slug
            if slug == "assets" or not cdir.is_dir():
                continue
            pdir = cdir / "assets" / "photos"
            n = 0
            if pdir.exists():
                n = sum(1 for f in pdir.iterdir()
                        if f.is_file() and f.suffix.lower() in IMG_EXTS)
            if n == 0:
                out.append((ch, slug))
    return out


def load_json(p, default=None):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def process_one(ch, slug, dedup, report):
    cdir = CONTENT / ch / slug
    fl_path = cdir / "assets" / "footage-list.json"
    fl = load_json(fl_path, {})
    photos = fl.get("photos") or []
    manifest = load_json(cdir / "lib" / "manifest.json", {}) or {}
    main_title = re.split(r"[—–-]", manifest.get("title") or fl.get("title") or slug)[0].strip()
    # token subjek Inggris yang paling sering muncul di wikiTitle semua item
    # (mis. "bamboo", "mantis", "thiovulum") untuk query gabungan per item.
    from collections import Counter
    _cnt = Counter()
    for it in photos:
        for tok in set(tokens(it.get("wikiTitle") or "")):
            if len(tok) >= 4:
                _cnt[tok] += 1
    main_en = _cnt.most_common(1)[0][0] if _cnt else ""
    pdir = cdir / "assets" / "photos"
    pdir.mkdir(parents=True, exist_ok=True)
    got = fail = 0
    for item in photos:
        label = item.get("label") or "foto"
        target = item.get("targetPath") or f"photos/{slugify(label)}"
        base_name = Path(target.split("photos/")[-1]).stem if "photos/" in target else slugify(label)
        # sudah ada berkas dengan stem ini?
        existing = [p for p in pdir.iterdir()
                    if p.is_file() and p.stem == base_name and p.suffix.lower() in IMG_EXTS]
        if existing:
            continue
        wiki = (item.get("wikiTitle") or "").strip()
        queries = []
        combo = f"{wiki} {main_en}".strip()
        for q in (combo if wiki and main_en and wiki.lower() != main_en.lower() else "",
                  wiki, label, main_title):
            q = re.sub(r"\s+", " ", q or "").strip()
            if q and q.lower() not in [x.lower() for x in queries]:
                queries.append(q)
        result = None
        used_q = None
        for q in queries:
            time.sleep(0.6 + random.random() * 0.8)
            result = try_download(q, dedup)
            if result:
                used_q = q
                break
        if not result:
            fail += 1
            report["failures"].append(
                {"content": f"{ch}/{slug}", "label": label, "queries": queries})
            print(f"  GAGAL {label[:50]}")
            continue
        data, ext, cand, ah = result
        dedup.register(data, ah)
        out = pdir / f"{base_name}.{ext}"
        out.write_bytes(data)
        item["imageUrl"] = cand.get("murl")
        item["sourceUrl"] = cand.get("purl") or item.get("sourceUrl")
        item["pageTitle"] = cand.get("t")
        item["engine"] = cand.get("_engine")
        if cand.get("_engine") == "wikimedia-commons":
            item["credit"] = cand.get("_credit") or "Wikimedia Commons"
            item["license"] = cand.get("_license") or "Commons"
        else:
            item["credit"] = urllib.parse.urlparse(cand.get("purl") or "").netloc or "image-search"
            item["license"] = "web-image; verifikasi lisensi sebelum publikasi"
        item["status"] = "downloaded-image-search"
        item["localFile"] = f"assets/photos/{out.name}"
        item["searchQuery"] = used_q
        got += 1
        report["downloaded"].append({
            "content": f"{ch}/{slug}", "label": label, "file": str(out.relative_to(ROOT)),
            "bytes": len(data), "query": used_q, "title": cand.get("t"),
            "imageUrl": cand.get("murl"), "pageUrl": cand.get("purl"),
            "sha256": hashlib.sha256(data).hexdigest(),
        })
        print(f"  OK {out.name} ({len(data)//1024}KB) <- {used_q[:45]}")
    if got:
        fl_path.write_text(json.dumps(fl, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        # media.manifest localPhotos
        mm_path = cdir / "lib" / "media.manifest.json"
        mm = load_json(mm_path, {}) or {}
        local = mm.get("localPhotos") or []
        have = {x.get("file") for x in local}
        for item in photos:
            if item.get("localFile") and item["status"] == "downloaded-image-search":
                f = f"src/content/{ch}/{slug}/{item['localFile']}"
                if f not in have:
                    local.append({"file": f, "credit": item.get("credit") or "",
                                  "license": item.get("license") or "",
                                  "label": (item.get("label") or "").upper()})
        mm["localPhotos"] = local
        mm_path.write_text(json.dumps(mm, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return got, fail


def main():
    args = sys.argv[1:]
    limit = None
    wanted = []
    i = 0
    while i < len(args):
        if args[i] == "--limit":
            limit = int(args[i + 1]); i += 2
        else:
            wanted.append(args[i]); i += 1
    # resume: konten tranche ini yang sudah terisi sebagian (ada item
    # downloaded-image-search tapi masih ada item tanpa berkas lokal)
    # harus tetap masuk antrean sebelum konten kosong berikutnya.
    incomplete = []
    for ch in CHANNELS:
        base = CONTENT / ch
        for slug in sorted(os.listdir(base)):
            cdir = base / slug
            if slug == "assets" or not cdir.is_dir():
                continue
            fl = load_json(cdir / "assets" / "footage-list.json", {}) or {}
            items = fl.get("photos") or []
            if not any(i.get("status") == "downloaded-image-search" for i in items):
                continue
            def _done(i):
                if i.get("localFile") and (cdir / i["localFile"]).exists():
                    return True
                tgt = i.get("targetPath") or ""
                stem = Path(tgt.split("photos/")[-1]).stem if "photos/" in tgt else slugify(i.get("label") or "")
                pdir = cdir / "assets" / "photos"
                return pdir.exists() and any(p.is_file() and p.stem == stem for p in pdir.iterdir())
            if any(not _done(i) for i in items):
                incomplete.append((ch, slug))
    targets = incomplete + [t for t in empty_contents() if t not in incomplete]
    if wanted:
        # mode eksplisit per slug: kerjakan apa adanya (item yang berkasnya
        # sudah ada dilewati di process_one), tidak harus masih kosong.
        w = set()
        for a in wanted:
            if ":" in a:
                w.add(tuple(a.split(":", 1)))
            else:
                w.add((None, a))
        allc = []
        for ch in CHANNELS:
            base = CONTENT / ch
            for slug in sorted(os.listdir(base)):
                if (base / slug).is_dir() and slug != "assets":
                    allc.append((ch, slug))
        targets = [(c, s) for c, s in allc if (c, s) in w or (None, s) in w]
    if limit:
        targets = targets[:limit]
    print(f"target: {len(targets)} konten (termasuk resume sebagian)")
    report = {"downloaded": [], "failures": []}
    if _report_path.exists():
        prev = load_json(_report_path, {})
        if prev and isinstance(prev.get("downloaded"), list):
            report = prev
            report.setdefault("failures", [])
            # pool dedup saat resume tetap harus memuat yang sudah terunduh:
            # mereka sudah ada di disk sehingga masuk pool Dedup() otomatis.
            print("resume: melanjutkan laporan sebelumnya")
    dedup = Dedup()
    tot_g = tot_f = 0
    for n, (ch, slug) in enumerate(targets, 1):
        print(f"[{n}/{len(targets)}] {ch}/{slug}")
        try:
            g, f = process_one(ch, slug, dedup, report)
        except Exception as e:
            print(f"  ERROR {e}")
            g, f = 0, 1
            report["failures"].append({"content": f"{ch}/{slug}", "error": str(e)})
        tot_g += g; tot_f += f
        _report_path.parent.mkdir(parents=True, exist_ok=True)
        _report_path.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"SELESAI terunduh={tot_g} gagal={tot_f} laporan={_report_path}")


if __name__ == "__main__":
    main()
