#!/usr/bin/env python3
"""
Tautkan foto lokal (assets/photos/) ke item manifest.json (cast/places/evidence)
agar tampil di render Remotion & web, bukan kartu placeholder ILUSTRASI.

Untuk setiap item yang punya berkas lokal (dari footage-list.json status
downloaded-image-search, atau dari media.manifest localPhotos):
  - hardlink berkas ke public/assets/photos/<slug>/<nama>
  - set item.imageUrl = "/assets/photos/<slug>/<nama>", credit, license
Item tanpa berkas lokal mempertahankan imageUrl remote yang sudah ada.
Idempoten: dijalankan ulang hanya memperbarui yang berubah.

Pakai: python scripts/wire-local-photos.py [--dry-run]
"""
import json, os, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src/content"
CHANNELS = ["korex", "excode", "timenull"]
PUBLIC_PHOTOS = ROOT / "public/assets/photos"


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", (s or "").lower()).strip("-")[:70]


def load_json(p, default=None):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def link_file(src: Path, dest: Path):
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists():
        if dest.stat().st_size == src.stat().st_size:
            return "exists"
        dest.unlink()
    try:
        os.link(src, dest)
        return "hardlink"
    except OSError:
        shutil.copy2(src, dest)
        return "copy"


def main():
    dry = "--dry-run" in sys.argv
    wired = already = remote_kept = unmatched = 0
    unmatched_list = []
    for ch in CHANNELS:
        base = CONTENT / ch
        for slug in sorted(os.listdir(base)):
            cdir = base / slug
            if slug == "assets" or not cdir.is_dir():
                continue
            man_p = cdir / "lib/manifest.json"
            man = load_json(man_p)
            if not man:
                continue
            fl = load_json(cdir / "assets/footage-list.json", {}) or {}
            mm = load_json(cdir / "lib/media.manifest.json", {}) or {}
            items = []
            for kind in ("cast", "places", "evidence"):
                for it in man.get(kind) or []:
                    items.append(it)
            by_norm_label = {norm(it.get("label")): it for it in items}
            by_stem = {slugify(it.get("label")): it for it in items}

            def wire(item, src_path: Path, credit, license_):
                nonlocal wired, already
                dest_name = src_path.name
                url = f"/assets/photos/{slug}/{dest_name}"
                if item.get("imageUrl") == url and (PUBLIC_PHOTOS / slug / dest_name).exists():
                    already += 1
                    return
                wired += 1
                if not dry:
                    link_file(src_path, PUBLIC_PHOTOS / slug / dest_name)
                    item["imageUrl"] = url
                    if credit:
                        item["credit"] = credit
                    if license_:
                        item["license"] = license_

            # sumber 1: footage-list hasil unduhan script
            for fi in fl.get("photos") or []:
                if fi.get("status") != "downloaded-image-search" or not fi.get("localFile"):
                    continue
                src = cdir / fi["localFile"]
                if not src.exists():
                    continue
                item = by_norm_label.get(norm(fi.get("label")))
                if not item:
                    tgt = fi.get("targetPath") or ""
                    stem = Path(tgt.split("photos/")[-1]).stem if "photos/" in tgt else ""
                    item = by_stem.get(stem)
                if not item:
                    unmatched += 1
                    unmatched_list.append(f"{ch}/{slug}: {fi.get('label')}")
                    continue
                wire(item, src, fi.get("credit"), fi.get("license"))
            # sumber 2: media.manifest localPhotos lama (foto existing lain)
            for e in mm.get("localPhotos") or []:
                f = e.get("file") or ""
                if not f or not (ROOT / f).exists():
                    continue
                src = ROOT / f
                item = by_norm_label.get(norm(e.get("label"))) or by_stem.get(src.stem)
                if not item:
                    continue
                if item.get("imageUrl") == f"/assets/photos/{slug}/{src.name}":
                    continue
                wire(item, src, e.get("credit"), e.get("license"))
            for it in items:
                if it.get("imageUrl") and it["imageUrl"].startswith("http"):
                    remote_kept += 1
            if not dry:
                man_p.write_text(json.dumps(man, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wired={wired} already={already} remoteUtuh={remote_kept} unmatched={unmatched}")
    for u in unmatched_list[:20]:
        print(" UNMATCHED", u)
    if dry:
        print("(dry-run, tidak ada perubahan)")


if __name__ == "__main__":
    main()
