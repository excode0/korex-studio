#!/usr/bin/env python3
"""Panen foto Commons per konten ke assets/photos/ (retroaktif untuk konten yang dibangun NO_DOWNLOAD).
Memakai fungsi engine yang sama persis dengan build asli:
  - download_all_photos/download_photo_for: cache global per berkas Commons (sekali unduh dipakai semua konten)
  - place_photos: salin ke assets/photos/<itemslug>.<ext> + isi imageUrl/credit/license/pageTitle pada item manifest
  - footage_tsx: regenerasi HANYA bila footage.tsx saat ini belum mengimpor foto sama sekali
    (konten telusur _uploaded/specials dengan impor File: atau foto yang sudah ada tidak disentuh)
Resumable: berkas yang sudah ada di assets/photos/ dilewati; item yang sudah punya imageUrl+kredit utuh dipertahankan.
Pakai: python scripts/massgen/harvest_photos.py [channel|slug ...]
"""
import json, os, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import engine  # noqa: E402

ROOT = HERE.parent.parent
CONTENT = ROOT / "src/content"


def existing_photo_file(dest_photos: Path, label: str):
    base = engine.slugify(label)
    if not dest_photos.exists():
        return None
    for p in sorted(dest_photos.iterdir()):
        if p.is_file() and p.stem == base and p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp"):
            return p
    return None


def harvest_one(channel, slug):
    base = CONTENT / channel / slug
    manifest = engine.load(base / "lib/manifest.json")
    if not manifest:
        return (channel, slug, 0, 0)
    dest_photos = base / "assets/photos"
    dest_photos.mkdir(parents=True, exist_ok=True)
    items = engine.all_items(manifest)
    cache = {}
    tasks = []
    for a in items:
        wiki = a.get("wikiTitle") or ""
        if not wiki:
            continue
        f = existing_photo_file(dest_photos, a.get("label", ""))
        if f and a.get("imageUrl") and a.get("credit"):
            cache[wiki] = {"local": str(f), "ext": f.suffix.lower().replace(".jpeg", ".jpg"),
                           "sourceUrl": a["imageUrl"], "pageTitle": a.get("pageTitle") or "",
                           "credit": a["credit"], "license": a.get("license") or ""}
        elif not f:
            tasks.append({"wiki": wiki, "image": a.get("imageUrl")})
    have_before = len([p for p in dest_photos.iterdir() if p.is_file()]) if dest_photos.exists() else 0
    if tasks:
        cache.update(engine.download_all_photos(tasks))
    photo_items = engine.place_photos(dest_photos, items, cache)
    # tulis balik field foto ke manifest asli (urutan all_items sama dengan cast/places/evidence)
    idx = 0
    for kind in ("cast", "places", "evidence"):
        for orig in manifest.get(kind, []):
            copy_item = items[idx]; idx += 1
            for fkey in ("imageUrl", "pageTitle", "credit", "license"):
                if copy_item.get(fkey):
                    orig[fkey] = copy_item[fkey]
    engine.save(base / "lib/manifest.json", engine.strip_private(manifest))
    # media.manifest: perbarui localPhotos
    media_path = base / "lib/media.manifest.json"
    media = engine.load(media_path)
    if media is not None:
        media["localPhotos"] = [{"file": f"src/content/{channel}/{slug}/assets/photos/{p['file']}",
                                 "credit": p["credit"], "license": p["license"], "label": p["label"]} for p in photo_items]
        engine.save(media_path, media)
    # footage.tsx: regenerasi hanya bila belum ada impor foto sama sekali
    foot_path = base / "component/footage.tsx"
    regenerated = False
    if photo_items and foot_path.exists():
        cur = foot_path.read_text(encoding="utf-8", errors="replace")
        if "assets/photos/" not in cur and "File:" not in cur:
            chapters_doc = engine.load(base / "lib/chapters.json")
            if chapters_doc:
                foot_path.write_text(engine.footage_tsx(channel, slug, manifest, chapters_doc, photo_items), encoding="utf-8")
                regenerated = True
    have_after = len([p for p in dest_photos.iterdir() if p.is_file()]) if dest_photos.exists() else 0
    print(f"{channel}/{slug}: foto={len(photo_items)} (+{have_after - have_before} baru){' footage-regen' if regenerated else ''}")
    return (channel, slug, len(photo_items), have_after - have_before)


def main():
    wanted = sys.argv[1:]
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
    print(f"panen foto {len(contents)} konten")
    total_items = 0
    total_new = 0
    for ch, slug in contents:
        try:
            _, _, n, added = harvest_one(ch, slug)
            total_items += n; total_new += added
        except Exception as e:
            print(f"GAGAL {ch}/{slug}: {e}")
    print(f"SELESAI panen foto — item berfoto: {total_items}, berkas baru: {total_new}")


if __name__ == "__main__":
    main()
