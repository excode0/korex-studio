#!/usr/bin/env python3
"""Panen foto SUBJEK sesuai narasi (pengganti panen pageimage lama).

Masalah lama:
 1. Unduhan hanya memakai lead image artikel Wikipedia per wikiTitle —
    dua item dengan wikiTitle sama menerima foto identik (salah label).
 2. BY_CHAPTER di footage.tsx dipasang round-robin, bukan mengikuti
    penyebutan subjek di narasi bab.

Harvester ini, per item manifest (cast/places/evidence):
 - mempertahankan foto yang sudah unik & terpasang;
 - untuk item tanpa foto / berkas duplikat-hash / berkas hilang: mencari
   kandidat Commons via API search, diskor relevansi token terhadap
   subjek (wikiTitle + label), ditolak bila di bawah ambang — gambar
   yang salah dilarang, placeholder lebih baik daripada foto keliru;
 - mengunduh lewat cache engine (download_photo_for), anti-duplikat
   hash & judul berkas dalam satu konten;
 - menulis balik manifest (imageUrl/pageTitle/credit/license);
 - me-regenerate footage.tsx (bentuk template engine yang sama) dengan
   BY_CHAPTER berbasis penyebutan subjek di teks narasi tiap bab.

Resumable: item yang sudah berfoto unik dilewati. Konten berlabel
handcrafted (slug ada di src/content/_uploaded, footage.tsx custom)
tidak di-regenerate — hanya dipanen berkasnya.

Pakai:
  python scripts/massgen/harvest_subjects.py [channel|slug ...] [--remap-only]
"""
import hashlib
import json
import os
import re
import sys
import threading
import urllib.parse
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import engine  # noqa: E402

# Jeda retry bawaan engine (20-120 dtk saat 429) mendominasi waktu korpus;
# di harvester ini cukup satu percobaan — retry ditangani lapisan pemanggil.
def _fast_retry(fn, tries=3):
    try:
        return fn()
    except Exception:
        return None


engine.fetch_with_retry = _fast_retry

ROOT = HERE.parent.parent
CONTENT = ROOT / "src/content"
STOP = {
    "yang", "dan", "di", "ke", "dari", "untuk", "dengan", "pada", "adalah", "ini", "itu",
    "atau", "oleh", "sebagai", "dalam", "saat", "juga", "tidak", "ada", "akan", "telah",
    "the", "and", "of", "in", "on", "at", "to", "a", "an", "for", "by", "with", "as", "is",
    # kata generik yang memicu false-positive lintas subjek
    "architecture", "family", "theory", "history", "list", "american", "national",
    "museum", "design", "code", "system", "art", "general", "photo", "image", "file",
}
REJECT_SUBSTR = ("logo", "coat_of_arms", "coatofarms", "seal", "flag", "locator", "diagram",
                 "map-", "-map", "_map", "screenshot", "montage", "poster", "signature")

# Cache disk lintas-run: lead-sha, person-article, sha berkas, hasil search —
# panggilan API adalah bottleneck korpus; run ulang harus murah.
_CACHE_PATH = HERE / ".subject-cache.json"
_CACHE_LOCK = threading.Lock()
_disk_cache = {}
if _CACHE_PATH.exists():
    try:
        _disk_cache = json.loads(_CACHE_PATH.read_text(encoding="utf-8"))
    except Exception:
        _disk_cache = {}


def _cache_get(bucket, key):
    with _CACHE_LOCK:
        return (_disk_cache.get(bucket) or {}).get(key, None)


def _cache_set(bucket, key, value):
    with _CACHE_LOCK:
        _disk_cache.setdefault(bucket, {})[key] = value


def _cache_save():
    with _CACHE_LOCK:
        try:
            _CACHE_PATH.write_text(json.dumps(_disk_cache, ensure_ascii=False), encoding="utf-8")
        except Exception:
            pass
# Pilihan bab kurasi manual yang mengalahkan skor narasi otomatis.
MANUAL_PICKS = {
    "artemis-ii-keliling-bulan": {"bab-1": "peluncuranSlsArtemisIi", "bab-4": "kruArtemisIi"},
}
# Judul berkas yang terbukti salah subjek meski token cocok (kurasi manual).
BLOCKLIST_TITLES = {
    "File:Denso Dave from the Denso Wave Corporation.jpg",  # potret orang bernama Dave, bukan Denso Wave
    "File:Lincoln Electric Square Wave 205 Sonoma 2026.jpg",  # mesin las Lincoln, bukan Denso Wave
}


# Terjemahan token umum ID->EN: label/caption Indonesia vs nama berkas Commons
# yang berbahasa Inggris (bulan->moon, ponsel->smartphone, dst).
TRANS = {
    "bulan": {"moon"}, "matahari": {"sun"}, "bumi": {"earth"}, "jepang": {"japan"},
    "ponsel": {"phone", "smartphone"}, "komputer": {"computer"}, "sungai": {"river"},
    "danau": {"lake"}, "gunung": {"mountain"}, "laut": {"sea", "ocean"}, "hutan": {"forest"},
    "pantai": {"beach"}, "kota": {"city"}, "gedung": {"building"}, "sekolah": {"school"},
    "rumah": {"house"}, "jalan": {"road", "street"}, "jembatan": {"bridge"}, "kapal": {"ship"},
    "pesawat": {"plane", "aircraft"}, "kereta": {"train"}, "mobil": {"car"},
    "penjara": {"prison"}, "pengadilan": {"court"}, "polisi": {"police"},
    "tentara": {"army", "soldier"}, "perang": {"war"}, "senjata": {"weapon"},
    "uang": {"money"}, "emas": {"gold"}, "berlian": {"diamond"}, "minyak": {"oil"},
    "tambang": {"mine", "mining"}, "sawah": {"rice", "paddy", "field"}, "ladang": {"field", "farm"},
    "kuda": {"horse"}, "anjing": {"dog"}, "kucing": {"cat"}, "burung": {"bird"},
    "ikan": {"fish"}, "ular": {"snake"}, "harimau": {"tiger"}, "gajah": {"elephant"},
    "monyet": {"monkey"}, "beruang": {"bear"}, "serigala": {"wolf"}, "rusa": {"deer"},
    "babi": {"pig"}, "sapi": {"cow", "cattle"}, "kambing": {"goat"}, "ayam": {"chicken"},
    "bebek": {"duck"}, "katak": {"frog"}, "lebah": {"bee"}, "semut": {"ant"},
    "pohon": {"tree"}, "bunga": {"flower"}, "daun": {"leaf"}, "air": {"water"},
    "api": {"fire"}, "tanah": {"soil", "land"}, "batu": {"stone", "rock"}, "pasir": {"sand"},
    "salju": {"snow"}, "hujan": {"rain"}, "badai": {"storm"}, "angin": {"wind"},
    "langit": {"sky"}, "bintang": {"star"}, "antariksa": {"space"}, "roket": {"rocket"},
    "satelit": {"satellite"}, "astronot": {"astronaut"}, "pasar": {"market"},
    "pelabuhan": {"port", "harbor"}, "bandara": {"airport"}, "stasiun": {"station"},
    "perpustakaan": {"library"}, "universitas": {"university"},
    "paruh": {"bill", "beak"}, "kapsul": {"capsule"}, "ekor": {"tail"}, "tanduk": {"horn"}, "sayap": {"wing"},
    "sirip": {"fin"}, "cakar": {"claw"}, "mata": {"eye"}, "kepala": {"head"},
    "gigi": {"teeth", "tooth"}, "lidah": {"tongue"}, "kulit": {"skin"}, "bulu": {"fur", "feathers"},
    "rahang": {"jaw"}, "otak": {"brain"}, "jantung": {"heart"}, "darah": {"blood"},
    "tulang": {"bone"}, "otot": {"muscle"}, "indra": {"sense", "senses"}, "listrik": {"electric"},
    "penciptaan": {"creation", "invention"}, "penemu": {"inventor"}, "ilmuwan": {"scientist"},
    "luncur": {"launch", "peluncuran"}, "peluncuran": {"launch", "luncur"},
}


def toks(text):
    # pisahkan camelCase (FullMoon2010 -> full moon 2010) sebelum lower
    text = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", text or "")
    text = re.sub(r"(?<=[A-Z])(?=[A-Z][a-z])", " ", text)
    text = re.sub(r"(?<=[A-Za-z])(?=[0-9])|(?<=[0-9])(?=[A-Za-z])", " ", text)
    words = re.findall(r"[a-z0-9]+", text.lower())
    out = {w for w in words if len(w) >= 3 and w not in STOP}
    for w in list(out):
        out |= TRANS.get(w, set())
    return out


def subject_tokens(item):
    wiki = (item.get("wikiTitle") or "").replace("_", " ")
    return toks(wiki) | toks(item.get("label") or "")


def safe_download(task):
    # Engine asli menjalankan unduhan paralel (ThreadPool) ke cache yang sama
    # tanpa kunci selama produksi korpus — ikuti pola yang sama.
    return engine.download_photo_for(task)


def file_hash(p):
    return hashlib.md5(Path(p).read_bytes()).hexdigest()


def existing_file(photos_dir, label):
    base = engine.slugify(label)
    if not photos_dir.exists():
        return None
    for p in sorted(photos_dir.iterdir()):
        if p.is_file() and p.stem == base and p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
            return p
    return None


_last_search_at = [0.0]


def commons_search(query, limit=12):
    import time as _t
    def _once(q):
        # Commons Search men-throttle burst (hasil kosong sesaat): pacu >=1.2 dtk
        with _CACHE_LOCK:
            wait = 1.2 - (_t.time() - _last_search_at[0])
            _last_search_at[0] = _t.time()
        if wait > 0:
            _t.sleep(wait)
        return engine.fetch_with_retry(lambda: engine.http_json(
            "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
                "action": "query", "format": "json", "generator": "search",
                "gsrsearch": q, "gsrnamespace": 6, "gsrlimit": limit,
                "prop": "imageinfo", "iiprop": "url|size|mime",
            })), tries=2)
    cache_key = f"{query}|{limit}"
    cached = _cache_get("search", cache_key)
    if cached is not None:
        return cached
    d = _once(f"{query} filetype:bitmap")
    if not d:
        _t.sleep(8)  # kosong bisa throttle sesaat — coba sekali lagi perlahan
        d = _once(f"{query} filetype:bitmap")
    if not d:
        d = _once(query)
    if not d:
        return []
    out = []
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        url = ii.get("url") or ""
        mime = ii.get("mime") or ""
        if mime not in ("image/jpeg", "image/png", "image/webp"):
            continue
        if (ii.get("width") or 0) < 500 or (ii.get("height") or 0) < 400:
            continue
        title = p.get("title") or ""
        low = title.lower()
        if any(w in low for w in REJECT_SUBSTR):
            continue
        out.append({"title": title, "url": url, "w": ii.get("width") or 0, "h": ii.get("height") or 0})
    _cache_set("search", cache_key, out)
    return out


def score_candidate(cand_title, subj, key_token):
    ct = toks(cand_title.replace("File:", " "))
    if not subj:
        return 0.0
    inter = ct & subj
    recall = len(inter) / max(1, len(subj))
    score = recall
    if key_token and key_token in ct:
        score += 0.15
    return score


_lead_sha_cache = {}


def lead_sha(wiki_title):
    """SHA-1 lead image artikel Wikipedia (en lalu id); None bila tak ada artikel/lead.
    Dipakai sebagai penjaga identitas orang: foto tokoh hanya diterima bila
    hash berkas kandidat sama dengan lead image artikel subjeknya."""
    if not wiki_title:
        return None
    if wiki_title in _lead_sha_cache:
        return _lead_sha_cache[wiki_title]
    cached = _cache_get("lead_sha", wiki_title)
    if cached is not None:
        sha = cached or None
        _lead_sha_cache[wiki_title] = sha
        return sha
    sha = None
    fname = None
    for lang in ("en", "id"):
        try:
            d = engine.http_json(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(wiki_title))
            src = ((d.get("originalimage") or {}).get("source") or "").split("?")[0]
            fname = engine.extract_filename(src) if src else None
        except Exception:
            fname = None
        if fname:
            try:
                d = engine.http_json(f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode({
                    "action": "query", "format": "json", "titles": f"File:{fname}",
                    "prop": "imageinfo", "iiprop": "sha1",
                }))
                for pg in (d.get("query", {}).get("pages", {}) or {}).values():
                    ii = (pg.get("imageinfo") or [{}])[0]
                    if ii.get("sha1"):
                        sha = ii["sha1"]
            except Exception:
                pass
            if sha:
                break
    _lead_sha_cache[wiki_title] = sha
    _cache_set("lead_sha", wiki_title, sha or "")
    return sha


def commons_sha1(title):
    cached = _cache_get("sha1", title)
    if cached is not None:
        return cached or None
    sha = None
    try:
        d = engine.http_json("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
            "action": "query", "format": "json", "titles": title,
            "prop": "imageinfo", "iiprop": "sha1",
        }))
        for pg in (d.get("query", {}).get("pages", {}) or {}).values():
            ii = (pg.get("imageinfo") or [{}])[0]
            sha = ii.get("sha1")
            break
    except Exception:
        sha = None
    _cache_set("sha1", title, sha or "")
    return sha


_person_article_cache = {}


def person_article(wiki_title):
    """True bila artikel wikiTitle adalah tentang orang (deteksi deskripsi
    ringkasan Wikipedia) — dipakai untuk menolak potret orang yang salah
    konteks pada item evidence."""
    if not wiki_title:
        return False
    if wiki_title in _person_article_cache:
        return _person_article_cache[wiki_title]
    cached_pa = _cache_get("person", wiki_title)
    if cached_pa is not None:
        _person_article_cache[wiki_title] = bool(cached_pa)
        return bool(cached_pa)
    result = False
    for lang in ("en", "id"):
        try:
            d = engine.http_json(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(wiki_title))
            text = ((d.get("description") or "") + " " + (d.get("extract") or "")[:300]).lower()
            if re.search(r"\b(born|killer|murderer|criminal|actor|actress|politician|congress|senator|president|artist|painter|writer|poet|musician|singer|athlete|footballer|serial)\b", text):
                result = True
            break
        except Exception:
            continue
    _person_article_cache[wiki_title] = result
    _cache_set("person", wiki_title, result)
    return result


def wiki_toks_end(wiki):
    words = [w for w in re.findall(r"[a-z0-9]+", (wiki or "").replace("_", " ").lower()) if len(w) >= 3 and w not in STOP]
    return words[-1] if words else ""


ROLE_FIRST = {"kru", "tim", "team", "korban", "tersangka", "pelaku", "penemu", "ilmuwan",
              "astronot", "astronaut", "awak", "kapten", "captain", "subjek", "subject"}


def first_token_of(item):
    words = [w for w in re.findall(r"[a-z0-9]+", (item.get("label") or "").lower()) if len(w) >= 3 and w not in STOP]
    return words[0] if words else ""


def surname_of(item):
    words = [w for w in re.findall(r"[a-z0-9]+", (item.get("label") or "").lower()) if len(w) >= 3 and w not in STOP]
    return words[-1] if words else ""


def find_photo(item, used_titles, used_hashes):
    subj = subject_tokens(item)
    if not subj:
        return None
    is_person = item.get("_kind") == "tokoh"
    wiki = (item.get("wikiTitle") or "").strip()
    label = (item.get("label") or "").strip()
    wiki_toks = toks(wiki.replace("_", " "))
    name_toks = toks(label)
    # Penjaga identitas ketat hanya bila item persis subjek artikelnya
    # (label == judul artikel, mis. tokoh bernama sama dengan artikelnya).
    exact_subject = bool(name_toks) and name_toks == wiki_toks
    # SHA guard hanya untuk artikel ORANG (identitas); hewan/benda cukup
    # relevansi token — foto platipus lain tetap sah.
    want_sha = lead_sha(wiki) if (is_person and exact_subject and person_article(wiki)) else None
    queries = []
    if wiki:
        queries.append(f'intitle:"{wiki}"')
        queries.append(wiki)
    if label:
        # Query Inggris dari label Indonesia didahulukan (ponsel -> smartphone,
        # jepang -> japan): kandidat berbahasa Inggris jauh lebih relevan.
        tw = []
        for w in re.findall(r"[a-z0-9]+", label.lower()):
            if len(w) >= 3 and w not in STOP:
                tw.extend(sorted(TRANS.get(w, {w})))
        tq = " ".join(tw)
        if tq and tq.lower() != label.lower():
            queries.append(tq)
    if label and label.lower() != wiki.lower():
        queries.append(label)
    # Upaya pertama untuk non-tokoh &amp; tokoh-persis-subjek: lead image artikel
    # (endpoint yang tahan skala); search dipakai bila lead gagal/disaring.
    lead_first = (not is_person) or exact_subject
    if lead_first:
        # Coba judul artikel asli, lalu judul Inggris hasil terjemahan label
        # (id.wiki "Jepang" -> en "Japan") — lead image artikel negara jauh
        # lebih tepat daripada hasil pencarian kata per kata.
        tw = []
        for w in re.findall(r"[a-z0-9]+", label.lower()):
            if len(w) >= 3 and w not in STOP:
                tw.extend(sorted(TRANS.get(w, {w})))
        lead_titles = [wiki or label]
        tq = " ".join(tw)
        if tq and tq.lower() != (wiki or label).lower():
            lead_titles.append(tq.title())
        meta = None
        for lt in lead_titles:
            meta = safe_download({"wiki": lt})
            if meta and meta.get("local"):
                break
        if meta and meta.get("local"):
            try:
                h = file_hash(meta["local"])
            except Exception:
                h = None
            pt_toks = toks((meta.get("pageTitle") or "").replace("File:", " "))
            if h and h not in used_hashes and meta.get("pageTitle") not in used_titles:
                if exact_subject and is_person and want_sha:
                    if commons_sha1(meta["pageTitle"]) == want_sha:
                        meta["_hash"] = h
                        return meta
                elif not is_person:
                    if (pt_toks & name_toks) or len(pt_toks & subj) / max(1, len(subj)) >= 0.34:
                        meta["_hash"] = h
                        return meta
                elif is_person and (not want_sha or commons_sha1(meta["pageTitle"]) == want_sha):
                    meta["_hash"] = h
                    return meta
    seen_titles = set()
    for q in queries:
        cands = commons_search(q)
        scored = []
        for c in cands:
            if c["title"] in seen_titles or c["title"] in used_titles or c["title"] in BLOCKLIST_TITLES:
                continue
            seen_titles.add(c["title"])
            ct = toks(c["title"].replace("File:", " "))
            recall_wiki = len(ct & wiki_toks) / max(1, len(wiki_toks)) if wiki_toks else 0.0
            recall = len(ct & subj) / max(1, len(subj))
            if is_person:
                if exact_subject:
                    # Subjek persis artikel: semua token nama wajib di judul,
                    # dan bila artikel punya lead image, hash harus sama persis.
                    if name_toks and not name_toks <= ct:
                        continue
                    if want_sha and commons_sha1(c["title"]) != want_sha:
                        continue
                else:
                    # Tokoh lain: nama keluarga di judul + (token pertama label
                    # atau token artikel wiki ikut muncul) — menolak mesin las
                    # "Square Wave" untuk Denso Wave (hanya "wave" yg cocok).
                    sur = surname_of(item)
                    if sur and sur not in ct:
                        continue
                    if first_token_of(item) not in ROLE_FIRST and first_token_of(item) not in ct and not (wiki_toks & ct):
                        continue
                    if not (name_toks & ct) and recall_wiki < 0.5:
                        continue
                scored.append((round(recall, 3), c["w"] * c["h"], c))
            else:
                # Non-tokoh: wajib menyebut label item, atau token caption-nya,
                # atau recall wiki nyaris penuh — menolak foto generik yang
                # hanya kebetulan berbagi kata umum (mis. "architecture").
                label_hit = bool(name_toks & ct)
                caption_hit = bool(toks(item.get("caption") or "") & ct)
                if item.get("_kind") == "bukti" and name_toks and not label_hit:
                    # Evidence atas artikel orang: potret subjek artikel
                    # (judul memuat nama artikel) bukan bukti peristiwa.
                    wiki_phrase = wiki.replace("_", " ").lower()
                    title_low = c["title"].replace("File:", "").replace("_", " ").lower()
                    wiki_last = wiki_toks_end(wiki)
                    if person_article(wiki) and (wiki_phrase in title_low or (wiki_last and wiki_last in ct)):
                        continue
                    if recall_wiki < 0.99:
                        continue
                if not (label_hit or caption_hit or (recall_wiki >= 0.99 and len(wiki_toks) >= 2)):
                    continue
                strong = bool(ct & wiki_toks) if wiki_toks else label_hit
                if recall_wiki >= 0.5 or strong:
                    scored.append((round(recall, 3), c["w"] * c["h"], c))
        # Urutkan: skor, lalu judul lebih fokus (token lebih sedikit), lalu piksel.
        scored.sort(key=lambda x: (x[0], -len(toks(x[2]["title"].replace("File:", " "))), x[1]), reverse=True)
        for _, _, cand in scored:
            meta = safe_download({"wiki": wiki or label, "image": cand["url"]})
            if not meta or not meta.get("local"):
                continue
            try:
                h = file_hash(meta["local"])
            except Exception:
                continue
            if h in used_hashes:
                continue
            meta["_hash"] = h
            return meta
    # Upaya terakhir (non-tokoh): lead image artikel subjek, dengan penjaga token
    # agar foto generik artikel (mis. Earthset untuk item kru) tertolak.
    if not is_person:
        meta = safe_download({"wiki": wiki or label})
        if meta and meta.get("local"):
            try:
                h = file_hash(meta["local"])
            except Exception:
                h = None
            pt = toks((meta.get("pageTitle") or "").replace("File:", ""))
            recall = len(pt & subj) / max(1, len(subj))
            if h and h not in used_hashes and meta.get("pageTitle") not in used_titles and recall >= 0.34:
                meta["_hash"] = h
                return meta
    return None


def place(item, meta, photos_dir):
    src = Path(meta["local"])
    ext = meta.get("ext") or src.suffix.lower().replace(".jpeg", ".jpg") or ".jpg"
    fname = engine.slugify(item["label"]) + ext
    dst = photos_dir / fname
    photos_dir.mkdir(parents=True, exist_ok=True)
    # buang varian ekstensi lama dengan stem sama agar tidak ada berkas basi
    for p in photos_dir.iterdir():
        if p.is_file() and p.stem == engine.slugify(item["label"]) and p != dst:
            p.unlink()
    if not dst.exists():
        dst.write_bytes(src.read_bytes())
    item["imageUrl"] = meta["sourceUrl"]
    item["pageTitle"] = meta["pageTitle"]
    item["credit"] = meta["credit"]
    item["license"] = meta["license"]
    return fname


def chapter_texts(doc):
    out = {"prolog": doc.get("hook") or ""}
    for c in doc.get("chapters", []):
        out[c["id"]] = " ".join(c.get("lines", [])) + " " + (c.get("headline") or "")
    out["vonis"] = " ".join((doc.get("verdict") or {}).get("lines", [])) + " " + ((doc.get("verdict") or {}).get("headline") or "")
    out["sesudahnya"] = " ".join((doc.get("aftermath") or {}).get("lines", [])) + " " + ((doc.get("aftermath") or {}).get("headline") or "")
    return out


def narration_mapping(photo_items, items_by_key, doc):
    texts = chapter_texts(doc)
    order = ["prolog"] + [c["id"] for c in doc.get("chapters", [])] + ["vonis", "sesudahnya"]
    item_toks = {}
    for pi in photo_items:
        it = items_by_key[pi["key"]]
        item_toks[pi["key"]] = toks(f"{it.get('label','')} {it.get('caption','')} {it.get('wikiTitle','')}") | toks(it.get("label", "").replace("_", " "))
    used = {}
    result = {}
    first_cast_key = next((pi["key"] for pi in photo_items if items_by_key[pi["key"]].get("_kind") == "tokoh"), None)
    for cid in order:
        text = texts.get(cid, "")
        ctoks = toks(text)
        low = text.lower()
        best_key, best_adj, best_raw = None, -1.0, -1
        for pi in photo_items:
            k = pi["key"]
            raw = len(item_toks[k] & ctoks)
            label = (items_by_key[k].get("label") or "").lower()
            if label and label in low:
                raw += 3
            adj = raw / (1 + 0.7 * used.get(k, 0))
            if adj > best_adj or (adj == best_adj and raw > best_raw):
                best_key, best_adj, best_raw = k, adj, raw
        if cid == "prolog" and first_cast_key:
            best_key = first_cast_key
        if best_key is None:
            best_key = photo_items[0]["key"]
        result[cid] = best_key
        used[best_key] = used.get(best_key, 0) + 1
    return result


def footage_tsx_narration(channel, slug, photo_items, mapping, chap_ids):
    plate = engine.PLATE[channel][0]
    imports, consts = [], []
    for i, ph in enumerate(photo_items):
        imports.append(f'import photo{i+1} from "../assets/photos/{ph["file"]}";')
        consts.append(
            f'  "{ph["key"]}": {{\n'
            f'    photo: {{ src: assetUrl(photo{i+1}), credit: {json.dumps(ph["credit"], ensure_ascii=False)}, license: {json.dumps(ph["license"], ensure_ascii=False)}, position: {json.dumps(ph.get("position", "center 50%"), ensure_ascii=False)} }},\n'
            f'    label: {json.dumps(ph["label"], ensure_ascii=False)},\n'
            f'    note: {json.dumps(ph["note"], ensure_ascii=False)},\n'
            f'    ready: true,\n  }},'
        )
    picks = ",\n".join(f'  {json.dumps(cid)}: {json.dumps(mapping[cid])}' for cid in chap_ids)
    extra = "" if channel == "timenull" else "\n      placeholder={pick.ready === false}"
    return (
        f'import React from "react";\n'
        f'import type {{ PremiumPhoto }} from "../../../../remotion/premium/primitives";\n'
        f'import {{ {plate} }} from "../../ui";\n'
        f'import type {{ Chapter }} from "../../../../lib/story";\n'
        f'import type {{ CaseSeed }} from "../../../types";\n'
        f'import type {{ FootageProps }} from "../../../component-types";\n'
        f'import {{ assetUrl }} from "../../../../lib/asset-url";\n'
        + "\n".join(imports) + "\n\n"
        'export interface FootagePick {\n  photo: PremiumPhoto;\n  label: string;\n  note?: string;\n  ready?: boolean;\n  filename?: string;\n}\n\n'
        'const PHOTOS = {\n' + "\n".join(consts) + '\n} satisfies Record<string, FootagePick>;\n\n'
        f'const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {{\n{picks}\n}};\n\n'
        'export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {\n'
        '  const key = chapterId ?? chapter.id;\n'
        '  const mapped = BY_CHAPTER[key];\n'
        '  if (mapped) return PHOTOS[mapped];\n'
        '  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;\n'
        '  return PHOTOS[keys[Math.abs(salt) % keys.length]];\n}\n\n'
        'export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {\n'
        '  const pick = pickFootage(c, chapter, salt, chapterId);\n'
        f'  return <{plate} {{...rest}} slug={{c.slug}} chapterId={{chapterId ?? chapter.id}} photo={{pick.photo}} label={{pick.label}} note={{pick.note}}{extra}\n'
        f'      filename={{`src/content/{channel}/${{c.slug}}/assets/${{chapterId ?? chapter.id}}.mp4`}} />;\n}}\n'
    )


def content_fingerprint(base, photos_dir):
    h = hashlib.sha256()
    mp = base / "lib" / "manifest.json"
    if mp.exists():
        h.update(mp.read_bytes())
    if photos_dir.exists():
        for p in sorted(photos_dir.iterdir()):
            if p.is_file():
                h.update(p.name.encode())
                h.update(hashlib.md5(p.read_bytes()).digest())
    return h.hexdigest()


def process_content(channel, slug, remap_only):
    base = CONTENT / channel / slug
    manifest = engine.load(base / "lib" / "manifest.json")
    if not manifest:
        return (0, 0, False)
    photos_dir = base / "assets" / "photos"
    photos_dir.mkdir(parents=True, exist_ok=True)
    items = engine.all_items(manifest)
    # Jalur cepat: konten tak berubah sejak verifikasi penuh terakhir —
    # lewati semua panggilan API (verifikasi + pencarian), cukup remap lokal.
    already_done = _cache_get("content_done", f"{channel}/{slug}") == content_fingerprint(base, photos_dir)

    # status awal per item: berkas + hash
    status = []
    for it in items:
        f = existing_file(photos_dir, it.get("label", ""))
        h = file_hash(f) if f else None
        status.append({"item": it, "file": f, "hash": h})
    # keeper untuk grup hash duplikat: item dengan overlap label/pageTitle terbaik
    by_hash = {}
    for s in status:
        if s["hash"]:
            by_hash.setdefault(s["hash"], []).append(s)
    keepers = set()
    for h, group in by_hash.items():
        if len(group) == 1:
            keepers.add(id(group[0]["item"]))
        else:
            def rank(s):
                it = s["item"]
                subj = subject_tokens(it)
                title_toks = toks((it.get("pageTitle") or "").replace("File:", ""))
                return (len(subj & title_toks), -group.index(s))
            keepers.add(id(max(group, key=rank)["item"]))

    used_hashes = {s["hash"] for s in status if s["hash"] and id(s["item"]) in keepers}
    used_titles = {s["item"].get("pageTitle") for s in status if id(s["item"]) in keepers and s["item"].get("pageTitle")}

    # Verifikasi identitas tokoh: foto orang hanya sah bila hash berkasnya
    # sama dengan lead image artikel subjek (menolak orang lain bernama sama).
    # Hanya untuk item yang persis subjek artikelnya (label == judul artikel).
    for s in (status if not already_done else []):
        it = s["item"]
        if id(it) in keepers and it.get("pageTitle") in BLOCKLIST_TITLES:
            s["rejected"] = True
            keepers.discard(id(it))
            if s["hash"]:
                used_hashes.discard(s["hash"])
            used_titles.discard(it.get("pageTitle"))
            continue
        if id(it) not in keepers or not it.get("pageTitle"):
            continue
        wiki_toks_v = toks((it.get("wikiTitle") or "").replace("_", " "))
        exact_v = bool(wiki_toks_v) and toks(it.get("label") or "") == wiki_toks_v
        reject = False
        if it.get("_kind") == "tokoh" and exact_v and person_article(it.get("wikiTitle") or ""):
            want = lead_sha(it["wikiTitle"])
            reject = bool(want) and commons_sha1(it["pageTitle"]) != want
        elif it.get("_kind") == "tokoh":
            # Tokoh bukan subjek persis artikel: nama keluarga wajib ada di
            # judul berkas (label Indonesia seperti "Kapsul Orion" tetap sah
            # lewat token "Orion" yang sama di judul Inggris).
            sur = surname_of(it)
            title_toks_v = toks((it.get("pageTitle") or "").replace("File:", "").replace("_", " "))
            reject = bool(sur) and sur not in title_toks_v
        elif it.get("_kind") == "tempat":
            # Tempat: judul berkas harus menyebut label/caption item, atau
            # persis subjek artikel wiki-nya (menolak lukisan/peta generik).
            title_toks_v = toks((it.get("pageTitle") or "").replace("File:", "").replace("_", " "))
            label_hit_v = bool(toks(it.get("label") or "") & title_toks_v)
            caption_hit_v = bool(toks(it.get("caption") or "") & title_toks_v)
            recall_v = len(title_toks_v & wiki_toks_v) / max(1, len(wiki_toks_v)) if wiki_toks_v else 0.0
            reject = not label_hit_v and not caption_hit_v and not (recall_v >= 0.99 and len(wiki_toks_v) >= 2)
        elif it.get("_kind") == "bukti":
            # Evidence yang fotonya justru potret subjek artikel orang
            # (label tak disebut di judul berkas) — cabut, cari ulang.
            label_toks_v = toks(it.get("label") or "")
            title_toks_v = toks((it.get("pageTitle") or "").replace("File:", "").replace("_", " "))
            wiki_phrase = (it.get("wikiTitle") or "").replace("_", " ").lower()
            title_low = (it.get("pageTitle") or "").replace("File:", "").replace("_", " ").lower()
            wiki_last = wiki_toks_end(it.get("wikiTitle") or "")
            reject = bool(
                label_toks_v
                and not (label_toks_v & title_toks_v)
                and (wiki_phrase in title_low or (wiki_last and wiki_last in title_toks_v))
                and person_article(it.get("wikiTitle") or "")
            )
        if not reject:
            continue
        s["rejected"] = True
        keepers.discard(id(it))
        if s["hash"]:
            used_hashes.discard(s["hash"])
        used_titles.discard(it.get("pageTitle"))
    new_count = 0

    if not remap_only and not already_done:
        for s in status:
            it = s["item"]
            if id(it) in keepers and s["file"] and it.get("imageUrl"):
                continue
            meta = None
            # 1) coba pulihkan dari imageUrl/pageTitle yang sudah tercatat
            if it.get("imageUrl") and not s.get("rejected"):
                cand = safe_download({"wiki": it.get("wikiTitle") or "", "image": it["imageUrl"]})
                if cand and cand.get("local"):
                    try:
                        h = file_hash(cand["local"])
                    except Exception:
                        h = None
                    if h and h not in used_hashes:
                        meta = cand
                        meta["_hash"] = h
            # 2) pencarian subjek (hasil negatif di-cache agar run ulang murah)
            if meta is None:
                neg_key = f"{channel}/{slug}/{it.get('label')}|{it.get('wikiTitle')}|{it.get('_kind')}"
                if not _cache_get("negfind", neg_key):
                    meta = find_photo(it, used_titles, used_hashes)
                    if meta is None:
                        _cache_set("negfind", neg_key, 1)
            if meta is None:
                continue
            fname = place(it, meta, photos_dir)
            s["file"] = photos_dir / fname
            s["hash"] = meta.get("_hash") or file_hash(s["file"])
            used_hashes.add(s["hash"])
            if it.get("pageTitle"):
                used_titles.add(it["pageTitle"])
            keepers.add(id(it))
            new_count += 1

    # Tokoh yang ditolak identitasnya dan tak tergantikan: cabut berkas+field
    # (placeholder lebih baik daripada foto orang yang salah). Konten custom
    # (_uploaded) TIDAK dicabut berkasnya karena footage.tsx-nya tidak boleh
    # di-regenerate — berkas hilang = impor rusak.
    rejected_idx = set()
    is_uploaded = (CONTENT / "_uploaded" / slug).exists()

    def _referenced_elsewhere(fname):
        comp = base / "component"
        if not comp.exists():
            return False
        for cf in comp.glob("*.tsx"):
            if cf.name == "footage.tsx":
                continue
            if f"assets/photos/{fname}" in cf.read_text(encoding="utf-8", errors="replace"):
                return True
        return False

    for idx, s in enumerate(status):
        it = s["item"]
        if s.get("rejected") and id(it) not in keepers and not is_uploaded:
            rejected_idx.add(idx)
            # Jangan hapus berkas yang masih dirujuk komponen lain (diagram
            # svg-animation dsb.) — impor rusak lebih buruk daripada foto lama.
            if s["file"] and Path(s["file"]).exists() and not _referenced_elsewhere(Path(s["file"]).name):
                Path(s["file"]).unlink()
            s["file"] = None
            for fk in ("imageUrl", "pageTitle", "credit", "license"):
                it.pop(fk, None)

    # bangun photo_items dari item berfoto unik — dedupe per HASH isi berkas
    # (bukan nama): berkas identik dengan nama berbeda adalah foto yang sama.
    photo_items = []
    seen_files = set()
    seen_hashes = set()
    items_by_key = {}
    for s in status:
        it = s["item"]
        if not s["file"] or not it.get("imageUrl"):
            continue
        fname = s["file"].name
        if fname in seen_files or (s.get("hash") and s["hash"] in seen_hashes):
            continue
        seen_files.add(fname)
        if s.get("hash"):
            seen_hashes.add(s["hash"])
        key = engine.camel(it["label"])
        items_by_key[key] = it
        photo_items.append({
            "key": key, "file": fname,
            "label": (("ARSIP · " if it.get("_kind") != "tokoh" else "TOKOH · ") + it["label"].upper())[:52],
            "note": (it.get("caption") or "")[:150],
            "credit": it.get("credit") or "Wikimedia Commons",
            "license": it.get("license") or "lihat halaman berkas",
            "position": "center 18%" if it.get("_kind") == "tokoh" else "center 50%",
        })

    remapped = False
    doc = engine.load(base / "lib" / "chapters.json")
    foot_path = base / "component" / "footage.tsx"
    uploaded = (CONTENT / "_uploaded" / slug).exists()
    if photo_items:
        if doc and foot_path.exists() and not uploaded:
            cur = foot_path.read_text(encoding="utf-8", errors="replace")
            if "File:" not in cur and ("satisfies Record<string, FootagePick>" in cur or "const SLOTS" in cur):
                chap_ids = ["prolog"] + [c["id"] for c in doc.get("chapters", [])] + ["vonis", "sesudahnya"]
                mapping = narration_mapping(photo_items, items_by_key, doc)
                for cid, key in MANUAL_PICKS.get(slug, {}).items():
                    if key in items_by_key and cid in mapping:
                        mapping[cid] = key
                new_text = footage_tsx_narration(channel, slug, photo_items, mapping, chap_ids)
                if new_text != cur:
                    foot_path.write_text(new_text, encoding="utf-8")
                    remapped = True
    elif (new_count or rejected_idx) and doc and foot_path.exists() and not uploaded:
        # Semua foto dicabut: footage.tsx placeholder agar tidak mengimpor berkas hilang.
        cur = foot_path.read_text(encoding="utf-8", errors="replace")
        if "File:" not in cur:
            new_text = engine.footage_tsx(channel, slug, manifest, doc, [])
            if new_text != cur:
                foot_path.write_text(new_text, encoding="utf-8")
                remapped = True

    # tulis balik manifest + media.manifest (hanya bila ada perubahan foto)
    if new_count or rejected_idx:
        idx = 0
        for kind in ("cast", "places", "evidence"):
            for orig in manifest.get(kind, []):
                copy_item = items[idx]
                if idx in rejected_idx and not copy_item.get("imageUrl"):
                    for fk in ("imageUrl", "pageTitle", "credit", "license"):
                        orig.pop(fk, None)
                else:
                    for fk in ("imageUrl", "pageTitle", "credit", "license"):
                        if copy_item.get(fk):
                            orig[fk] = copy_item[fk]
                idx += 1
        engine.save(base / "lib" / "manifest.json", engine.strip_private(manifest))
        media_path = base / "lib" / "media.manifest.json"
        media = engine.load(media_path)
        if media is not None:
            media["localPhotos"] = [{"file": f"src/content/{channel}/{slug}/assets/photos/{p['file']}",
                                     "credit": p["credit"], "license": p["license"], "label": p["label"]} for p in photo_items]
            engine.save(media_path, media)
    return (new_count, len(photo_items), remapped)


def main():
    args = sys.argv[1:]
    remap_only = "--remap-only" in args
    wanted = [a for a in args if a != "--remap-only"]
    chans = [w for w in wanted if w in ("timenull", "korex", "excode")]
    slugs = [w for w in wanted if w not in ("timenull", "korex", "excode")]
    contents = []
    for ch in ["timenull", "korex", "excode"]:
        if chans and ch not in chans:
            continue
        base_dir = CONTENT / ch
        for d in sorted(os.listdir(base_dir)):
            if d in ("assets", "README.md") or not (base_dir / d).is_dir():
                continue
            if slugs and d not in slugs:
                continue
            contents.append((ch, d))
    print(f"panen subjek {len(contents)} konten (remap_only={remap_only})", flush=True)
    from concurrent.futures import ThreadPoolExecutor, as_completed

    def run_one(ch, slug):
        result = process_content(ch, slug, remap_only)
        base = CONTENT / ch / slug
        _cache_set("content_done", f"{ch}/{slug}", content_fingerprint(base, base / "assets" / "photos"))
        return result

    tot_new = tot_foto = tot_remap = done_n = 0
    try:
        with ThreadPoolExecutor(max_workers=5) as ex:
            futs = {ex.submit(run_one, ch, slug): (ch, slug) for ch, slug in contents}
            for fut in as_completed(futs):
                ch, slug = futs[fut]
                try:
                    new, nfoto, remapped = fut.result()
                except Exception as e:
                    print(f"GAGAL {ch}/{slug}: {e}", flush=True)
                    continue
                tot_new += new
                tot_foto += nfoto
                tot_remap += 1 if remapped else 0
                done_n += 1
                print(f"{ch}/{slug}: baru={new} foto={nfoto}{' remap' if remapped else ''} ({done_n}/{len(contents)})", flush=True)
                if done_n % 10 == 0:
                    _cache_save()
    finally:
        _cache_save()
    print(f"SELESAI panen subjek — baru: {tot_new}, total item berfoto(dijumlah): {tot_foto}, footage di-remap: {tot_remap}", flush=True)


if __name__ == "__main__":
    main()
