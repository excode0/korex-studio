#!/usr/bin/env python3
"""Buat assets/footage-list.json per konten: satu file daftar footage untuk tahap download berikutnya.

Kontrak penempatan (arahan pemilik proyek, 28 Des 2026):
  - VIDEO autentik (bila ditemukan; boleh dipotong/diklip per slot saat download)
    -> assets/videos/<chapterId>.mp4
  - GAMBAR asli per konten -> assets/photos/<slug-nama-item>.<ext>
  - Bila video autentik tidak ditemukan: pakai GAMBAR asli subjek bab itu
    (fallback per slot dicantumkan), bukan stok generik.
  - Pelengkap hanya footage/foto yang terkait erat dengan isi bab.
  - Ilustrasi penjelasan dilapiskan di atas footage asli bila ada; bila tidak ada,
    ilustrasi scene yang lengkap yang tampil (peran ini di Remotion, dicatat di notes).

Skrip ini TIDAK mengunduh apa pun dari jaringan. Ia hanya membaca manifest.json,
chapters.json, footage-harvest.json (bila ada), dan berkas yang sudah ada di disk,
lalu menulis inventory + daftar target unduhan ke assets/footage-list.json.

Pakai: python scripts/massgen/make_footage_lists.py [channel|slug ...]
"""
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
CONTENT = ROOT / "src/content"
CHANNELS = ["timenull", "korex", "excode"]
PRIORITY_AUTHENTIC = ["prolog", "bab-1", "bab-2"]
PRIORITY_THEMATIC = ["vonis", "sesudahnya"]
IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
VID_EXTS = {".mp4", ".webm"}


def load(p, fb=None):
    try:
        return json.loads(Path(p).read_text(encoding="utf-8"))
    except Exception:
        return fb


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", str(s).lower()).strip("-")[:60] or "foto"


def ext_of(path_or_url):
    if not path_or_url:
        return None
    clean = str(path_or_url).split("?")[0]
    ext = Path(os.path.basename(clean)).suffix.lower()
    if ext == ".jpeg":
        ext = ".jpg"
    return ext if ext in IMG_EXTS else None


def file_info(path: Path, base: Path):
    try:
        rel = path.relative_to(base).as_posix()
    except Exception:
        rel = path.name
    return {"file": rel, "targetPath": rel, "sizeBytes": path.stat().st_size}


def main():
    wanted = sys.argv[1:]
    chans = [w for w in wanted if w in CHANNELS]
    slugs = [w for w in wanted if w not in CHANNELS]
    written = 0
    total_slots = 0
    total_photos = 0
    contents_with_video = 0

    for channel in CHANNELS:
        if chans and channel not in chans:
            continue
        base_dir = CONTENT / channel
        if not base_dir.exists():
            continue
        for d in sorted(p for p in base_dir.iterdir() if p.is_dir() and p.name != "assets"):
            if slugs and d.name not in slugs:
                continue
            manifest = load(d / "lib/manifest.json")
            chapters = load(d / "lib/chapters.json")
            if not manifest or not chapters:
                continue
            slug = d.name
            assets = d / "assets"
            photos_dir = assets / "photos"
            videos_dir = assets / "videos"
            photos_dir.mkdir(parents=True, exist_ok=True)
            videos_dir.mkdir(parents=True, exist_ok=True)

            harvest = load(assets / "footage-harvest.json", {"slots": {}}) or {"slots": {}}
            hslots = harvest.get("slots", {}) if isinstance(harvest, dict) else {}

            existing_photos = [p for p in photos_dir.iterdir() if p.is_file() and p.suffix.lower() in IMG_EXTS] \
                if photos_dir.exists() else []
            existing_by_stem = {}
            for p in existing_photos:
                existing_by_stem.setdefault(p.stem, p)
            existing_videos = []
            for folder, prefix in ((videos_dir, "videos"), (assets, "")):
                if folder.exists():
                    for p in sorted(folder.iterdir()):
                        if p.is_file() and p.suffix.lower() in VID_EXTS:
                            existing_videos.append(p)

            # ---- foto subjek dari manifest (cast/places/evidence) ----
            photos = []
            matched_photo_paths = set()
            for group, kind in (("cast", "tokoh"), ("places", "tempat"), ("evidence", "bukti")):
                for it in manifest.get(group, []) or []:
                    label = str(it.get("label") or "")
                    stem = slugify(label)
                    found = existing_by_stem.get(stem)
                    image_url = it.get("imageUrl")
                    page_title = it.get("pageTitle")
                    ext = found.suffix.lower().replace(".jpeg", ".jpg") if found else ext_of(image_url)
                    expected_name = stem + ext if ext else stem
                    if found:
                        matched_photo_paths.add(found.resolve())
                        status = "available"
                    elif image_url:
                        status = "missing-file"
                    elif it.get("wikiTitle"):
                        status = "needs-source-resolution"
                    else:
                        status = "missing-source"
                    entry = {
                        "group": group,
                        "kind": kind,
                        "label": label,
                        "caption": it.get("caption"),
                        "role": it.get("role"),
                        "wikiTitle": it.get("wikiTitle"),
                        "sourceUrl": it.get("sourceUrl"),
                        "imageUrl": image_url,
                        "pageTitle": page_title,
                        "credit": it.get("credit"),
                        "license": it.get("license"),
                        "targetPath": f"photos/{expected_name}",
                        "folder": "photos",
                        "status": status,
                    }
                    if page_title and str(page_title).startswith("File:"):
                        fname = str(page_title)[5:]
                        entry["downloadUrlHint"] = (
                            "https://commons.wikimedia.org/wiki/Special:FilePath/"
                            + fname.replace(" ", "_") + "?width=1400"
                        )
                    if found:
                        entry["existingFile"] = f"photos/{found.name}"
                        entry["sizeBytes"] = found.stat().st_size
                    photos.append(entry)

            orphan_photos = [
                {"file": f"photos/{p.name}", "targetPath": f"photos/{p.name}", "sizeBytes": p.stat().st_size}
                for p in sorted(existing_photos)
                if p.resolve() not in matched_photo_paths
            ]

            # ---- slot video per bab ----
            chap_by_id = {c.get("id"): c for c in chapters.get("chapters", []) or []}
            slot_defs = []
            hook = chapters.get("hook") or manifest.get("hook") or ""
            slot_defs.append(("prolog", "PROLOG — hook", "", hook))
            for c in chapters.get("chapters", []) or []:
                slot_defs.append((
                    c.get("id") or "",
                    f"{c.get('chapter') or ''} — {c.get('headline') or ''}".strip(" —"),
                    c.get("dateLabel") or "",
                    " ".join(c.get("lines", []) or []),
                ))
            verdict = chapters.get("verdict") or {}
            aftermath = chapters.get("aftermath") or {}
            slot_defs.append(("vonis", f"JAWABAN / PUTUSAN — {verdict.get('headline') or ''}".strip(" —"),
                              verdict.get("dateLabel") or "", " ".join(verdict.get("lines", []) or [])))
            slot_defs.append(("sesudahnya", f"SESUDAHNYA — {aftermath.get('headline') or ''}".strip(" —"),
                              aftermath.get("dateLabel") or "", " ".join(aftermath.get("lines", []) or [])))

            slots = []
            for chapter_id, title, date_label, brief in slot_defs:
                if not chapter_id:
                    continue
                if chapter_id in PRIORITY_AUTHENTIC:
                    tier = "AUTENTIK"
                elif chapter_id in PRIORITY_THEMATIC:
                    tier = "TEMATIK"
                else:
                    tier = "tambahan"
                existing = None
                for cand in (videos_dir / f"{chapter_id}.mp4", videos_dir / f"{chapter_id}.webm",
                             assets / f"{chapter_id}.mp4", assets / f"{chapter_id}.webm"):
                    if cand.exists() and cand.stat().st_size > 0:
                        existing = cand
                        break
                prev = hslots.get(chapter_id, {}) if isinstance(hslots, dict) else {}
                slot = {
                    "chapterId": chapter_id,
                    "title": title,
                    "dateLabel": date_label,
                    "brief": brief[:240],
                    "tier": tier,
                    "preferredMedia": "video",
                    "targetVideoPath": f"videos/{chapter_id}.mp4",
                    "videoFolder": "videos",
                    "fallback": {
                        "media": "photo",
                        "targetPath": f"photos/{chapter_id}.jpg",
                        "folder": "photos",
                        "note": "Bila video autentik tidak ditemukan, pakai foto asli subjek bab ini (dari daftar photos); jangan stok generik tak terkait.",
                    },
                    "status": "available" if existing else ("missing-file-source-known" if prev.get("sourceUrl") else "missing"),
                }
                if existing:
                    slot["existingFile"] = existing.relative_to(assets).as_posix()
                    slot["sizeBytes"] = existing.stat().st_size
                if prev.get("sourceUrl"):
                    slot["previousSource"] = {
                        "tier": prev.get("tier"),
                        "query": prev.get("query"),
                        "title": prev.get("commonsTitle"),
                        "sourceUrl": prev.get("sourceUrl"),
                        "mime": prev.get("mime"),
                        "note": "Sumber ditemukan panen sebelumnya. Unduh ulang ke targetPath bila masih relevan; potong/klip per slot saat download.",
                    }
                slots.append(slot)

            video_files = []
            for p in existing_videos:
                rel = p.relative_to(assets).as_posix()
                video_files.append({"file": rel, "targetPath": f"videos/{p.name}" if not rel.startswith("videos/") else rel,
                                    "sizeBytes": p.stat().st_size,
                                    "location": "videos/" if rel.startswith("videos/") else "assets-root-legacy"})

            doc = {
                "slug": slug,
                "channel": channel,
                "title": manifest.get("title"),
                "version": 1,
                "downloadStage": "paused-by-owner-review",
                "notes": [
                    "Video autentik (bila ditemukan) ditaruh di assets/videos/<chapterId>.mp4; pada tahap download boleh dipotong/diklip per slot.",
                    "Bila video autentik tidak ditemukan, slot memakai foto asli subjek bab ini dari folder photos/ (lihat fallback tiap slot).",
                    "Pelengkap hanya footage/foto yang terkait erat dengan isi bab; jangan stok generik tak terkait.",
                    "Ilustrasi penjelasan dilapiskan di atas footage asli bila ada; bila tidak ada, ilustrasi scene yang lengkap yang tampil.",
                    "File ini dibuat tanpa jaringan oleh scripts/massgen/make_footage_lists.py; perbarui dengan menjalankan ulang skrip itu.",
                ],
                "counts": {
                    "slots": len(slots),
                    "slotsWithVideoFile": sum(1 for s in slots if s["status"] == "available"),
                    "photosListed": len(photos),
                    "photosAvailable": sum(1 for p in photos if p["status"] == "available"),
                    "existingPhotoFiles": len(existing_photos),
                    "existingVideoFiles": len(video_files),
                },
                "slots": slots,
                "photos": photos,
                "existingVideos": video_files,
                "existingPhotosUnlisted": orphan_photos,
            }
            out = assets / "footage-list.json"
            out.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
            written += 1
            total_slots += len(slots)
            total_photos += len(photos)
            if video_files:
                contents_with_video += 1

    print(f"footage-list.json dibuat untuk {written} konten ({total_slots} slot video, {total_photos} foto subjek)")
    print(f"konten dengan berkas video tersimpan: {contents_with_video}")


if __name__ == "__main__":
    main()
