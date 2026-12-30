#!/usr/bin/env python3
"""
Regenerasi component/footage.tsx HANYA untuk konten yang masih template kosong
(belum mengimpor foto sama sekali), memakai foto LOKAL yang sudah ada di
assets/photos/ — tanpa mengunduh apa pun (mesin lokal, tanpa https).

Berkas footage.tsx bespoke yang sudah mengimpor foto tidak disentuh.
pickFootage hasil regenerasi sadar-cue: memilih foto yang entitasnya menjadi
cue di bab terkait (sinkron narasi), fallback pemetaan bab lama.

Pakai: python scripts/regen-footage-local.py [--dry-run]
"""
import json, os, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / "massgen"))
import engine  # noqa: E402

ROOT = HERE.parent
CONTENT = ROOT / "src/content"
CHANNELS = ["timenull", "korex", "excode"]
IMG_EXTS = (".jpg", ".jpeg", ".png", ".webp")


def find_file(pdir: Path, label: str):
    stem = engine.slugify(label)
    if not pdir.exists():
        return None
    for p in sorted(pdir.iterdir()):
        if p.is_file() and p.stem == stem and p.suffix.lower() in IMG_EXTS:
            return p
    return None


def main():
    dry = "--dry-run" in sys.argv
    regenerated = skipped_bespoke = skipped_nophotos = 0
    for ch in CHANNELS:
        base = CONTENT / ch
        for slug in sorted(os.listdir(base)):
            cdir = base / slug
            if slug == "assets" or not cdir.is_dir():
                continue
            foot = cdir / "component/footage.tsx"
            if not foot.exists():
                continue
            cur = foot.read_text(encoding="utf-8", errors="replace")
            if "assets/photos/" in cur:
                skipped_bespoke += 1
                continue
            manifest = engine.load(cdir / "lib/manifest.json")
            if not manifest:
                continue
            chapters_doc = engine.load(cdir / "lib/chapters.json")
            if not chapters_doc:
                continue
            items = engine.all_items(manifest)
            fl = engine.load(cdir / "assets/footage-list.json") or {}
            fl_by_label = {i.get("label"): i for i in (fl.get("photos") or [])}
            pdir = cdir / "assets/photos"
            photo_items = []
            seen = set()
            for a in items:
                f = find_file(pdir, a.get("label", ""))
                if not f:
                    # coba dari imageUrl lokal hasil wiring
                    iu = a.get("imageUrl") or ""
                    if iu.startswith("/assets/photos/"):
                        cand = pdir / Path(iu).name
                        if cand.exists():
                            f = cand
                if not f or f.name in seen:
                    continue
                seen.add(f.name)
                fi = fl_by_label.get(a.get("label")) or {}
                photo_items.append({
                    "key": engine.camel(a["label"]),
                    "file": f.name,
                    "label": (("ARSIP · " if a.get("_kind") != "tokoh" else "TOKOH · ") + a["label"].upper())[:52],
                    "note": (a.get("caption") or "")[:150],
                    "credit": a.get("credit") or fi.get("credit") or "",
                    "license": a.get("license") or fi.get("license") or "",
                    "position": "center 18%" if a.get("_kind") == "tokoh" else "center 50%",
                })
            if not photo_items:
                skipped_nophotos += 1
                continue
            regenerated += 1
            print(f"{'[dry] ' if dry else ''}REGEN {ch}/{slug}: {len(photo_items)} foto")
            if dry:
                continue
            foot.write_text(engine.footage_tsx(ch, slug, manifest, chapters_doc, photo_items), encoding="utf-8")
            # sinkronkan media.manifest localPhotos (gabung, jangan hapus manual)
            mm_p = cdir / "lib/media.manifest.json"
            mm = engine.load(mm_p) or {}
            have = {e.get("file") for e in (mm.get("localPhotos") or [])}
            merged = list(mm.get("localPhotos") or [])
            for ph in photo_items:
                fpath = f"src/content/{ch}/{slug}/assets/photos/{ph['file']}"
                if fpath not in have:
                    merged.append({"file": fpath, "credit": ph["credit"], "license": ph["license"], "label": ph["label"]})
            mm["localPhotos"] = merged
            engine.save(mm_p, mm)
    print(f"regen={regenerated} bespoke-dilewati={skipped_bespoke} tanpa-foto-lokal={skipped_nophotos}")


if __name__ == "__main__":
    main()
