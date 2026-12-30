#!/usr/bin/env python3
"""
Unduh foto nyata untuk aset manifest yang belum punya imageUrl, dari lead image
artikel Wikipedia (en/id) yang berkasnya di Wikimedia Commons (bukan non-free en-wiki),
dengan lisensi terverifikasi via Commons imageinfo.

- Menolak: svg/logo/peta/coat-of-arms/sign (bukan foto), berkas non-Commons, mime non-image.
- Menyimpan salinan lokal ke public/assets/photos/<slug>/ dan mengisi
  imageUrl/pageTitle/credit/license di manifest.json (URL https Commons asli).
- Resumable: aset yang sudah punya imageUrl dilewati.
Pakai: python scripts/download-wiki-photos.py [slug ...]
"""
import json, os, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

UA = {"User-Agent": "Mozilla/5.0 (compatible; KOREX-Studio/0.1) Python-urllib"}
ROOT = Path(__file__).resolve().parent.parent
BASE = ROOT / "src/content/kriminal"
REJECT_WORDS = ("logo", "map", "coat_of_arms", "coatofarms", "sign.", "seal", "flag", "line_locator", "locator", "diagram")

def get_json(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)

def api(base_url, params, retries=3):
    url = base_url + "?" + urllib.parse.urlencode(params)
    for attempt in range(retries + 1):
        try:
            return get_json(url)
        except Exception as e:
            if attempt == retries: raise
            # Wikimedia 429 (rate limit IP bersama): backoff lebih panjang
            wait = 60 * (attempt + 1) if "429" in str(e) else 4 * (attempt + 1)
            print(f"  retry tunggu {wait}s ({e})")
            time.sleep(wait)

def lead_image_rest(title, lang):
    """REST summary: originalimage dalam 1 panggilan (bucket rate-limit terpisah dari action API)."""
    try:
        d = get_json(f"https://{lang}.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(title))
        return (d.get("originalimage") or {}).get("source")
    except Exception:
        return None

def lead_image(title):
    for lang in ("en", "id"):
        u = lead_image_rest(title, lang)
        if u: return u.split("?")[0]
        time.sleep(3.0)
    for lang in ("en", "id"):
        try:
            d = api(f"https://{lang}.wikipedia.org/w/api.php", {
                "action": "query", "format": "json", "titles": title,
                "prop": "pageimages", "piprop": "original",
            })
            pages = d.get("query", {}).get("pages", {})
            for p in pages.values():
                orig = (p.get("original") or {}).get("source")
                if orig: return orig
        except Exception as e:
            print(f"  warn lead {title} ({lang}): {e}")
        time.sleep(3.0)
    return None

def commons_info(filename):
    d = api("https://commons.wikimedia.org/w/api.php", {
        "action": "query", "format": "json", "titles": f"File:{filename}",
        "prop": "imageinfo", "iiprop": "url|mime|size|extmetadata",
    })
    pages = d.get("query", {}).get("pages", {})
    for p in pages.values():
        ii = (p.get("imageinfo") or [None])[0]
        if ii: return p.get("title"), ii
    return None, None

def strip_html(s):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s or "")).strip()[:120]

def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60] or "foto"

def main():
    wanted = sys.argv[1:]
    slugs = wanted or sorted(d for d in os.listdir(BASE) if (BASE / d).is_dir())
    ok = skip = fail = 0
    for slug in slugs:
        man_path = BASE / slug / "manifest.json"
        if not man_path.exists(): continue
        m = json.loads(man_path.read_text(encoding="utf-8"))
        changed = False
        # Prinsip editorial dossier: tanpa foto korban/terdakwa untuk 3 konten bespoke.
        keys = ("places", "evidence") if slug in ("kasus-duren-tiga-sambo", "angeline-bali", "asabri") else ("cast", "places", "evidence")
        for key in keys:
            for a in m.get(key, []):
                if a.get("imageUrl"): continue
                wiki = a.get("wikiTitle")
                if not wiki: continue
                # Guard anti salah-depict: lead image hanya dipercaya bila artikelnya memang
                # tentang subjek label ini (atau aset tempat). Pelajaran sesi 22 Des 2026:
                # 13 unduhan lead-image ternyata menggambarkan orang/peristiwa lain.
                if key != "places":
                    norm = lambda s: re.sub(r"[^a-z0-9 ]", "", s.lower()).strip()
                    if not (norm(a["label"]) == norm(wiki) or norm(a["label"]) in norm(wiki) or norm(wiki) in norm(a["label"])):
                        skip += 1; continue
                url = lead_image(wiki)
                time.sleep(3.0)
                if not url or "/wikipedia/commons/" not in url:
                    skip += 1; continue
                fname = urllib.parse.unquote(url.rsplit("/", 1)[-1])
                low = fname.lower()
                if not (low.endswith((".jpg", ".jpeg", ".png", ".webp"))) or any(w in low for w in REJECT_WORDS):
                    skip += 1; continue
                try:
                    title, ii = commons_info(fname)
                except Exception as e:
                    print(f"  warn commons {fname}: {e}"); fail += 1; continue
                time.sleep(3.0)
                if not ii or not (ii.get("mime") or "").startswith("image/"):
                    skip += 1; continue
                em = ii.get("extmetadata") or {}
                lic = (em.get("LicenseShortName") or {}).get("value") or "lihat halaman berkas"
                artist = strip_html((em.get("Artist") or {}).get("value")) or "Wikimedia Commons"
                ext = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp"}.get(ii.get("mime"), "jpg")
                out_dir = ROOT / "public/assets/photos" / slug
                out_dir.mkdir(parents=True, exist_ok=True)
                out = out_dir / f"{slugify(a['label'])}.{ext}"
                try:
                    req = urllib.request.Request(ii["url"], headers=UA)
                    data = urllib.request.urlopen(req, timeout=60).read()
                except Exception as e:
                    print(f"  warn download {fname}: {e}"); fail += 1; continue
                magic_ok = data[:3] == b"\xff\xd8\xff" or data[:8] == b"\x89PNG\r\n\x1a\n" or data[:4] == b"RIFF"
                if len(data) < 8000 or not magic_ok:
                    fail += 1; continue
                out.write_bytes(data)
                a["imageUrl"] = ii["url"]
                a["pageTitle"] = title
                a["credit"] = artist
                a["license"] = lic
                changed = True; ok += 1
                print(f"OK {slug}/{a['label'][:40]} -> {lic} ({len(data)//1024}KB)")
        if changed:
            man_path.write_text(json.dumps(m, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"SELESAI ok={ok} skip={skip} fail={fail}")

if __name__ == "__main__":
    main()
