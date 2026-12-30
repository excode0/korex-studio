# Download footage dari list-footage.json ke folder assets masing-masing konten.
#
# CARA KERJA
#   1. Baca daftar dari ext-tools/list-footage.json (file yang diisi pemilik proyek)
#      dan/atau assets/footage-list.json per konten
#      (dibuat scripts/massgen/make_footage_lists.py).
#   2. Untuk tiap entri bergambar/video yang punya URL sumber, unduh berkasnya lalu
#      posisikan langsung ke:
#        gambar -> src/content/<channel>/<slug>/assets/photos/<nama-berkas>
#        video  -> src/content/<channel>/<slug>/assets/videos/<chapterId>.mp4
#      (video boleh dipotong/diklip per slot, lihat --clip-seconds di bawah).
#   3. Entri tanpa URL (hanya judul/slot kosong) dilewati dan dilaporkan sebagai
#      no-source — tidak ditebak, tidak diunduh generik.
#
# FORMAT list-footage.json (fleksibel; beberapa bentuk umum diterima):
#   A) Array entri langsung:
#      [ {"channel":"korex","slug":"platipus-deteksi-listrik","media":"photo",
#         "url":"https://commons.wikimedia.org/wiki/Special:FilePath/Platypus.jpg?width=1400",
#         "targetPath":"photos/platipus.jpg","credit":"...","license":"CC BY-SA 4.0"},
#        {"channel":"timenull","slug":"ahmad-suradji-dukun","chapterId":"prolog","media":"video",
#         "url":"https://commons.wikimedia.org/wiki/Special:FilePath/Example.webm",
#         "targetPath":"videos/prolog.mp4","clip":{"start":5,"duration":20}} ]
#   B) Objek per konten (kunci = slug):
#      { "platipus-deteksi-listrik": { "channel":"korex",
#          "slots":[{"chapterId":"prolog","url":"...","targetPath":"videos/prolog.mp4"}],
#          "photos":[{"label":"Platipus","url":"...","targetPath":"photos/platipus.jpg"}] } }
#   C) { "items": [ ...entri seperti A... ] }
#   Field yang diterima (alias): slug/contentSlug/id, channel, media/type/kind
#   (video|photo|image), url/downloadUrl/sourceUrl/src, targetPath/path/file/filename,
#   clip{start/startSec/offset, duration/durationSec/length, end/endSec} atau
#   clipStart/clipDuration, credit, license, pageTitle.
#   Bila targetPath kosong: video -> videos/<chapterId>.mp4, foto -> photos/<slugify-label>.jpg
#   (atau nama berkas dari URL sumber bila ada).
#
# KLIP VIDEO
#   --clip-seconds N (default 30): video yang lebih panjang dari N detik dipotong
#   menjadi klip <=N detik (mulai dari clip.start, default 0) memakai ffmpeg
#   (dicari dari PATH, lalu node_modules/@remotion/compositor-*/ffmpeg.exe).
#   Bila ffmpeg tidak ditemukan, berkas utuh tetap diposisikan dan dicatat di laporan.
#   --no-clip: jangan potong sama sekali.
#
# CONTOH
#   python ext-tools/download-footage.py --dry-run korex platipus-deteksi-listrik
#   python ext-tools/download-footage.py timenull
#   python ext-tools/download-footage.py --channel excode --clip-seconds 20
#   python ext-tools/download-footage.py --source global
#   python ext-tools/download-footage.py --force --workers 4
#
# Catatan: skrip ini sengaja TIDAK dijalankan otomatis. Tahap download dimulai
# hanya bila pemilik proyek memanggilnya setelah list-footage.json terisi.

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src" / "content"
CHANNELS = ["timenull", "korex", "excode"]
GLOBAL_LIST = Path(__file__).resolve().parent / "list-footage.json"
UA = {"User-Agent": "Mozilla/5.0 (compatible; KOREX-Studio-footage/1.0; archival research)"}
IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
VID_EXTS = {".mp4", ".webm", ".mov"}


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", str(s).lower()).strip("-")[:60] or "foto"


def load_json(path):
    try:
        text = Path(path).read_text(encoding="utf-8")
    except Exception:
        return None
    if not text.strip():
        return None  # file kosong yang disiapkan pemilik = belum ada entri
    try:
        return json.loads(text)
    except Exception as e:
        print(f"PERINGATAN: {path} bukan JSON valid ({e}); diabaikan.")
        return None


def find_channel(slug):
    for ch in CHANNELS:
        if (CONTENT / ch / slug).is_dir():
            return ch
    return None


def first(*vals):
    for v in vals:
        if v is not None and str(v).strip() != "":
            return v
    return None


def _looks_like_direct_media(u):
    s = str(u or "").split("?")[0]
    if "upload.wikimedia.org" in s or "Special:FilePath" in s:
        return True
    return Path(s).suffix.lower() in IMG_EXTS | VID_EXTS


def entry_url(e):
    """URL media yang benar-benar dapat diunduh, atau None.
    sourceUrl artikel Wikipedia (mis. en.wikipedia.org/wiki/Platypus) BUKAN media —
    itu halaman artikel, bukan berkas; entri semacam itu dilaporkan no-source-url
    (resolusi gambar utamanya adalah tugas harvest_photos, bukan downloader ini)."""
    image_url = e.get("imageUrl")
    page_title = e.get("pageTitle")
    explicit = first(e.get("downloadUrl"), e.get("url"), e.get("src"))
    # URL halaman berkas Commons (wiki/File:...) -> Special:FilePath agar langsung terunduh
    for cand in (explicit, image_url, e.get("sourceUrl")):
        if cand and "commons.wikimedia.org/wiki/File:" in str(cand):
            title = page_title or urllib.parse.unquote(str(cand).split("/File:")[-1]).split("?")[0]
            fname = str(title)[5:] if str(title).startswith("File:") else str(title)
            return "https://commons.wikimedia.org/wiki/Special:FilePath/" + fname.replace(" ", "_") + "?width=1400"
    if explicit and _looks_like_direct_media(explicit):
        return explicit
    hint = e.get("downloadUrlHint")
    if hint:
        return hint
    if image_url and _looks_like_direct_media(image_url):
        return image_url
    source_url = e.get("sourceUrl")
    if source_url and _looks_like_direct_media(source_url):
        return source_url
    if explicit and str(explicit).startswith(("http://", "https://")):
        return explicit
    return None


def entry_media(e, default=None):
    raw = str(first(e.get("media"), e.get("type"), e.get("kind")) or "").lower()
    if raw in ("video", "vid"):
        return "video"
    if raw in ("photo", "image", "img", "gambar"):
        return "photo"
    target = str(first(e.get("targetPath"), e.get("path"), e.get("file"), e.get("filename")) or "")
    ext = Path(target.split("?")[0]).suffix.lower()
    if ext in VID_EXTS:
        return "video"
    if ext in IMG_EXTS:
        return "photo"
    url = str(entry_url(e) or "").split("?")[0]
    ext = Path(url).suffix.lower() if url else ""
    if ext in VID_EXTS:
        return "video"
    if ext in IMG_EXTS:
        return "photo"
    if e.get("chapterId") or e.get("slot") or e.get("slotId"):
        return "video"
    return default


def entry_target_name(e, media, url):
    raw = str(first(e.get("targetPath"), e.get("path"), e.get("file"), e.get("filename")) or "")
    name = Path(raw.split("?")[0]).name if raw else ""
    if name:
        return name
    chapter_id = first(e.get("chapterId"), e.get("slot"), e.get("slotId"))
    if media == "video" and chapter_id:
        return f"{chapter_id}.mp4"
    if url:
        base = Path(urllib.parse.unquote(url).split("?")[0].replace("\\", "/")).name
        if base:
            return base
    label = first(e.get("label"), e.get("title"), e.get("credit"), "foto")
    return slugify(label) + (".mp4" if media == "video" else ".jpg")


def clip_spec(e):
    clip = e.get("clip") if isinstance(e.get("clip"), dict) else {}
    start = clip.get("start", clip.get("startSec", clip.get("offset", e.get("clipStart", e.get("startSec", 0))))) or 0
    duration = clip.get("duration", clip.get("durationSec", clip.get("length", e.get("clipDuration", e.get("durationSec")))))
    end = clip.get("end", clip.get("endSec", e.get("clipEnd")))
    try:
        start = float(start)
    except Exception:
        start = 0.0
    dur = None
    try:
        if duration is not None:
            dur = float(duration)
        elif end is not None:
            dur = float(end) - start
    except Exception:
        dur = None
    return start, dur


def safe_target(asset_root: Path, media: str, filename: str) -> Path:
    subdir = asset_root / ("videos" if media == "video" else "photos")
    name = Path(str(filename)).name
    if not name:
        raise ValueError("nama berkas tujuan kosong")
    target = (subdir / name).resolve()
    base = subdir.resolve()
    if target.parent != base:
        raise ValueError(f"target di luar folder assets yang diizinkan: {target}")
    return target


def normalize_entry(raw, default_channel=None, default_slug=None):
    if not isinstance(raw, dict):
        return None
    slug = str(first(raw.get("slug"), raw.get("contentSlug"), raw.get("contentId"), raw.get("id"), default_slug) or "")
    channel = str(first(raw.get("channel"), default_channel) or "")
    if not channel and slug:
        channel = find_channel(slug) or ""
    url = entry_url(raw)
    media = entry_media(raw, default="photo" if raw.get("label") and not raw.get("chapterId") else None)
    # entri slot dari footage-list.json: chapterId menentukan video
    if not media and (raw.get("chapterId") or raw.get("slot") or raw.get("expectedFile")):
        media = "video"
    if not media:
        media = "photo"
    return {
        "channel": channel or None,
        "slug": slug or None,
        "media": media,
        "url": url,
        "targetName": entry_target_name(raw, media, url),
        "clip": clip_spec(raw),
        "credit": raw.get("credit"),
        "license": raw.get("license"),
        "title": raw.get("commonsTitle") or raw.get("title") or raw.get("label"),
        "raw": raw,
    }


def expand_content_obj(obj: dict, channel=None, slug=None):
    """Kembangkan satu objek konten {slots:[], photos:[]} menjadi entri datar."""
    out = []
    base_channel = channel or obj.get("channel")
    base_slug = slug or obj.get("slug") or obj.get("contentSlug")
    for s in obj.get("slots") or []:
        if isinstance(s, dict):
            e = dict(s)
            e.setdefault("channel", base_channel)
            e.setdefault("slug", base_slug)
            if not e.get("chapterId") and not e.get("slot"):
                continue
            e.setdefault("media", "video")
            if not e.get("targetPath") and e.get("chapterId"):
                e["targetPath"] = f"videos/{e['chapterId']}.mp4"
            prev = e.get("previousSource") if isinstance(e.get("previousSource"), dict) else {}
            if not entry_url(e) and prev.get("sourceUrl"):
                e["url"] = prev["sourceUrl"]
            norm = normalize_entry(e, base_channel, base_slug)
            if norm:
                out.append(norm)
    for key in ("photos", "images", "gambar"):
        for ph in obj.get(key) or []:
            if isinstance(ph, dict):
                e = dict(ph)
                e.setdefault("channel", base_channel)
                e.setdefault("slug", base_slug)
                e.setdefault("media", "photo")
                norm = normalize_entry(e, base_channel, base_slug)
                if norm:
                    out.append(norm)
    for key in ("files", "downloads", "assets", "entries"):
        for it in obj.get(key) or []:
            if isinstance(it, dict):
                e = dict(it)
                e.setdefault("channel", base_channel)
                e.setdefault("slug", base_slug)
                norm = normalize_entry(e, base_channel, base_slug)
                if norm:
                    out.append(norm)
    return out


def iter_global(data):
    entries = []
    if isinstance(data, list):
        for item in data:
            if isinstance(item, dict) and (item.get("slots") or item.get("photos") or item.get("images")):
                entries.extend(expand_content_obj(item))
            elif isinstance(item, dict):
                n = normalize_entry(item)
                if n:
                    entries.append(n)
    elif isinstance(data, dict):
        for key in ("items", "contents", "entries", "data", "footage"):
            if isinstance(data.get(key), list):
                return iter_global(data[key])
        if data.get("slots") or data.get("photos") or data.get("images"):
            entries.extend(expand_content_obj(data))
        else:
            # bentuk per-slug: { "<slug>": {channel, slots, photos} }
            for slug_key, val in data.items():
                if isinstance(val, dict):
                    entries.extend(expand_content_obj(val, slug=slug_key))
                elif isinstance(val, list):
                    for item in val:
                        if isinstance(item, dict):
                            e = dict(item); e.setdefault("slug", slug_key)
                            n = normalize_entry(e)
                            if n:
                                entries.append(n)
    return entries


def iter_per_content(channel, slug, base_dir: Path):
    entries = []
    for fname in ("list-footage.json", "footage-list.json"):
        p = base_dir / "assets" / fname
        if not p.exists():
            continue
        data = load_json(p)
        if data is None:
            continue
        if isinstance(data, dict) and (data.get("slots") or data.get("photos")):
            entries.extend(expand_content_obj(data, channel=channel, slug=slug))
        elif isinstance(data, (list, dict)):
            # file list per konten berbentuk daftar entri langsung
            for n in iter_global(data):
                if not n.get("slug"):
                    n["slug"] = slug
                if not n.get("channel"):
                    n["channel"] = channel
                entries.append(n)
        if fname == "list-footage.json":
            break  # list-footage.json milik pemilik diprioritaskan atas footage-list.json hasil generate
    return entries


def http_get(url, timeout=120, tries=3):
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
                time.sleep(4 * (i + 1)); continue
            raise
    raise last


def find_ffmpeg():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    for cand in sorted((ROOT / "node_modules").glob("@remotion/compositor-*/ffmpeg.exe")):
        return str(cand)
    return None


def probe_duration_seconds(ffmpeg, path: Path):
    try:
        r = subprocess.run([ffmpeg, "-i", str(path)], capture_output=True, text=True, timeout=60)
        m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", r.stderr or "")
        if m:
            return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    except Exception:
        pass
    return None


def clip_video(ffmpeg, src: Path, dst: Path, start: float, duration):
    """Potong video menjadi klip mp4. Mengembalikan True bila berhasil; src dihapus hanya bila dst tercipta."""
    tmp = dst.with_suffix(".clip.mp4")
    args = [ffmpeg, "-y", "-ss", str(start)]
    if duration:
        args += ["-t", str(duration)]
    args += ["-i", str(src), "-c:v", "libx264", "-preset", "veryfast", "-crf", "23",
             "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", str(tmp)]
    try:
        r = subprocess.run(args, capture_output=True, text=True, timeout=900)
        if r.returncode == 0 and tmp.exists() and tmp.stat().st_size > 0:
            tmp.replace(dst)
            if src != dst and src.exists():
                src.unlink()
            return True
    except Exception:
        pass
    if tmp.exists():
        try:
            tmp.unlink()
        except Exception:
            pass
    return False


def process(entry, args, ffmpeg):
    slug = entry.get("slug")
    channel = entry.get("channel")
    media = entry["media"]
    url = entry.get("url")
    label = f"{channel}/{slug} [{media}] {entry['targetName']}"
    if not slug or not channel:
        return (label, "no-slug-or-channel", entry)
    asset_root = CONTENT / channel / slug / "assets"
    if not asset_root.parent.is_dir():
        return (label, "content-not-found", entry)
    try:
        target = safe_target(asset_root, media, entry["targetName"])
    except ValueError as e:
        return (label, f"invalid-target: {e}", entry)
    exists = target.exists() and target.stat().st_size > 0
    if exists and not args.force:
        # video legacy di root assets/ juga dianggap sudah terisi untuk slot yang sama
        legacy = asset_root / target.name
        return (label, "exists", entry)
    if not url:
        return (label, "no-source-url", entry)
    if args.dry_run:
        return (label, f"planned <- {url}", entry)
    # unduh (atau salin bila url berupa path lokal yang ada)
    local_src = None
    if not str(url).startswith(("http://", "https://")):
        cand = Path(url)
        if not cand.is_absolute():
            cand = (ROOT / url) if (ROOT / url).exists() else (GLOBAL_LIST.parent / url)
        if cand.exists():
            local_src = cand
        else:
            return (label, f"local-source-not-found: {url}", entry)
    target.parent.mkdir(parents=True, exist_ok=True)
    part = target.with_suffix(target.suffix + ".part")
    try:
        if local_src is not None:
            part.write_bytes(local_src.read_bytes())
        else:
            part.write_bytes(http_get(url))
        if part.stat().st_size < 512:
            part.unlink(missing_ok=True)
            return (label, "download-too-small", entry)
        part.replace(target)
    except Exception as e:
        try:
            part.unlink(missing_ok=True)
        except Exception:
            pass
        return (label, f"download-failed: {e}", entry)
    clipped = False
    clip_note = ""
    if media == "video" and ffmpeg and not args.no_clip:
        start, dur = entry["clip"]
        want = dur or args.clip_seconds
        if want:
            probed = probe_duration_seconds(ffmpeg, target)
            if probed is None or probed > want:
                ok = clip_video(ffmpeg, target, target, start, want)
                clipped = ok
                clip_note = f"clip {start}s..{want}s" if ok else "clip-gagal-ffmpeg (berkas utuh disimpan)"
    return (label, f"downloaded ({target.stat().st_size} bytes)" + (f" {clip_note}" if clip_note else ""), entry)


def main():
    ap = argparse.ArgumentParser(description="Unduh footage dari list-footage.json ke assets konten (foto->photos/, video->videos/).")
    ap.add_argument("targets", nargs="*", help="filter: channel (timenull|korex|excode) dan/atau slug konten")
    ap.add_argument("--dry-run", action="store_true", help="tampilkan rencana saja, tanpa jaringan")
    ap.add_argument("--source", choices=["global", "per-content", "both"], default="both")
    ap.add_argument("--channel", choices=CHANNELS, default=None)
    ap.add_argument("--clip-seconds", type=float, default=30, help="panjang maksimum klip video (detik); 0 = tanpa klip global")
    ap.add_argument("--no-clip", action="store_true", help="jangan potong video sama sekali")
    ap.add_argument("--force", action="store_true", help="unduh ulang meski berkas tujuan sudah ada")
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()
    if args.clip_seconds == 0:
        args.no_clip = True

    wanted_chans = [t for t in args.targets if t in CHANNELS]
    if args.channel:
        wanted_chans = [args.channel]
    wanted_slugs = [t for t in args.targets if t not in CHANNELS]

    entries = []
    if args.source in ("global", "both"):
        gdata = load_json(GLOBAL_LIST)
        if gdata is not None:
            entries.extend(iter_global(gdata))
        elif GLOBAL_LIST.exists() and GLOBAL_LIST.stat().st_size > 0:
            print(f"PERINGATAN: {GLOBAL_LIST} ada tetapi tidak terbaca sebagai JSON entri.")
        else:
            print(f"Info: {GLOBAL_LIST} kosong/belum diisi — sumber global dilewati.")
    if args.source in ("per-content", "both"):
        for ch in CHANNELS:
            if wanted_chans and ch not in wanted_chans:
                continue
            base_dir = CONTENT / ch
            if not base_dir.exists():
                continue
            for d in sorted(p for p in base_dir.iterdir() if p.is_dir() and p.name != "assets"):
                if wanted_slugs and d.name not in wanted_slugs:
                    continue
                entries.extend(iter_per_content(ch, d.name, d))
    if wanted_chans and args.source == "global":
        entries = [e for e in entries if not e.get("channel") or e["channel"] in wanted_chans]
    if wanted_slugs and args.source == "global":
        entries = [e for e in entries if e.get("slug") in wanted_slugs]

    # dedupe persis (channel, slug, media, targetName, url)
    seen = set(); uniq = []
    for e in entries:
        key = (e.get("channel"), e.get("slug"), e.get("media"), e.get("targetName"), e.get("url"))
        if key in seen:
            continue
        seen.add(key); uniq.append(e)
    entries = uniq

    ffmpeg = find_ffmpeg() if not args.no_clip else None
    print(f"entri: {len(entries)} | dry-run={args.dry_run} | clip={'off' if args.no_clip else str(args.clip_seconds) + 's'} | ffmpeg={ffmpeg or 'tidak ditemukan'}")
    counts = {}
    results = []
    if args.dry_run:
        for e in entries:
            label, status, _ = process(e, args, ffmpeg)
            counts[status.split(" ")[0]] = counts.get(status.split(" ")[0], 0) + 1
            results.append((label, status))
            print(f"  [{status}] {label}")
    else:
        with ThreadPoolExecutor(max_workers=max(1, args.workers)) as ex:
            futs = {ex.submit(process, e, args, ffmpeg): e for e in entries}
            for f in as_completed(futs):
                try:
                    label, status, _ = f.result()
                except Exception as err:
                    label, status = "(?)", f"error: {err}"
                counts[status.split(" ")[0]] = counts.get(status.split(" ")[0], 0) + 1
                results.append((label, status))
                print(f"  [{status}] {label}", flush=True)
        report = {
            "source": args.source,
            "dryRun": False,
            "clipSeconds": None if args.no_clip else args.clip_seconds,
            "counts": counts,
            "results": [{"item": l, "status": s} for l, s in sorted(results)],
        }
        (GLOBAL_LIST.parent / "download-report.json").write_text(
            json.dumps(report, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        print(f"Laporan: {GLOBAL_LIST.parent / 'download-report.json'}")
    print("Ringkasan:", counts)


if __name__ == "__main__":
    main()
