#!/usr/bin/env python3
"""
Karantina foto duplikat persis (SHA256 sama) di assets/photos/ 3 channel.

Untuk setiap grup hash dengan >1 berkas, satu salinan terbaik dipertahankan
(skor: stem cocok dengan targetPath footage-list kontennya, token nama berkas
tumpang tindih dengan slug konten, terdaftar di media.manifest localPhotos).
Salinan lainnya dipindah ke:
  src/content/_quarantine-2026-12-30/<channel>/<slug>/photos/<nama-asli>
dan dicatat di data/photo-quarantine-report.json. Entri localPhotos untuk
berkas yang dipindah dihapus dari lib/media.manifest.json konten terkait.
Tidak ada berkas yang dihapus permanen.

Pakai: python scripts/quarantine-duplicate-photos.py [--dry-run]
"""
import hashlib, json, os, re, shutil, sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src/content"
CHANNELS = ["korex", "excode", "timenull"]
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
QUAR = CONTENT / "_quarantine-2026-12-30"
REPORT = ROOT / "data" / "photo-quarantine-report.json"


def tokens(s):
    return set(w for w in re.findall(r"[a-z0-9]+", (s or "").lower()) if len(w) >= 3)


def load_json(p, default=None):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def content_context(ch, slug):
    cdir = CONTENT / ch / slug
    fl = load_json(cdir / "assets/footage-list.json", {}) or {}
    stems = {}
    for it in fl.get("photos") or []:
        tgt = it.get("targetPath") or ""
        if "photos/" in tgt:
            stems[Path(tgt.split("photos/")[-1]).stem] = it
    mm = load_json(cdir / "lib/media.manifest.json", {}) or {}
    local = {Path(e.get("file") or "").name for e in (mm.get("localPhotos") or [])}
    return cdir, stems, local


def score(ch, slug, path, stems, local_names):
    s = 0
    stem = path.stem
    if stem in stems:
        s += 5
        s += 2 * len(tokens(stem) & tokens(stems[stem].get("label") or ""))
    s += 3 * len(tokens(stem) & tokens(slug))
    if path.name in local_names:
        s += 2
    return s


def main():
    dry = "--dry-run" in sys.argv
    hashmap = defaultdict(list)
    ctx = {}
    for ch in CHANNELS:
        base = CONTENT / ch
        for slug in sorted(os.listdir(base)):
            cdir = base / slug
            if slug == "assets" or not cdir.is_dir():
                continue
            ctx[(ch, slug)] = content_context(ch, slug)
            pdir = cdir / "assets/photos"
            if not pdir.exists():
                continue
            for p in sorted(pdir.iterdir()):
                if p.is_file() and p.suffix.lower() in EXTS:
                    h = hashlib.sha256(p.read_bytes()).hexdigest()
                    hashmap[h].append((ch, slug, p))
    moved = []
    groups = 0
    for h, copies in sorted(hashmap.items()):
        if len(copies) < 2:
            continue
        groups += 1
        def keyfn(c):
            ch, slug, p = c
            _, stems, local = ctx[(ch, slug)]
            return (-score(ch, slug, p, stems, local), f"{ch}/{slug}", p.name)
        ordered = sorted(copies, key=keyfn)
        keeper = ordered[0]
        for ch, slug, p in ordered[1:]:
            dest = QUAR / ch / slug / "photos" / p.name
            rel = str(p.relative_to(ROOT)).replace(os.sep, "/")
            entry = {"content": f"{ch}/{slug}", "file": rel,
                     "quarantinedTo": str(dest.relative_to(ROOT)).replace(os.sep, "/"),
                     "sha256": h, "keeper": f"{keeper[0]}/{keeper[1]}/{keeper[2].name}"}
            moved.append(entry)
            print(f"{'[dry] ' if dry else ''}QUARANTINE {rel} (keeper {keeper[0]}/{keeper[1]}/{keeper[2].name})")
            if not dry:
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(p), str(dest))
                # hapus entri localPhotos berkas ini
                mm_p = CONTENT / ch / slug / "lib/media.manifest.json"
                mm = load_json(mm_p, {}) or {}
                if mm.get("localPhotos"):
                    before = len(mm["localPhotos"])
                    mm["localPhotos"] = [e for e in mm["localPhotos"]
                                          if Path(e.get("file") or "").name != p.name]
                    if len(mm["localPhotos"]) != before:
                        mm_p.write_text(json.dumps(mm, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"grup duplikat={groups} dipindah={len(moved)}")
    if not dry:
        REPORT.parent.mkdir(parents=True, exist_ok=True)
        prev = load_json(REPORT, {}) or {}
        prev_entries = prev.get("quarantined") or []
        # hindari dobel bila dijalankan ulang
        have = {e.get("file") for e in prev_entries}
        prev_entries += [e for e in moved if e["file"] not in have]
        REPORT.write_text(json.dumps(
            {"generated": "2026-12-30", "groups": groups, "quarantined": prev_entries},
            ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"laporan: {REPORT} (total tercatat {len(prev_entries)})")


if __name__ == "__main__":
    main()
