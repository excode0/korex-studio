#!/usr/bin/env python3
"""Pulihkan impor assets/photos yang hilang dari komponen manapun
(footage.tsx, svg-animation.tsx, scenes.tsx, narasi.tsx).

Sumber pemulihan berurutan per berkas hilang:
 1. item manifest berlabel sama (stem slugify) yang masih punya pageTitle
 2. item saudara se-wikiTitle yang masih punya pageTitle
 3. cache unduhan engine (meta dengan pageTitle bertoken label)
 4. lead image artikel via download_photo_for
Terakhir: alihkan impor ke foto lain yang ada di folder yang sama.
Pakai: python scripts/massgen/restore-broken-imports.py
"""
import json
import os
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import engine  # noqa: E402

ROOT = HERE.parent.parent
CONTENT = ROOT / "src" / "content"
CACHE = HERE / "cache" / "photos"

# Indeks cache: pageTitle(lower) -> (berkas cache, meta)
cache_by_title = {}
if CACHE.exists():
    for mp in CACHE.glob("*.json"):
        try:
            meta = json.loads(mp.read_text(encoding="utf-8"))
        except Exception:
            continue
        pt = (meta.get("pageTitle") or "").lower()
        if pt:
            cache_by_title[pt] = (mp.with_suffix(""), meta)


def manifest_items(base):
    m = engine.load(base / "lib" / "manifest.json") or {}
    out = []
    for kind in ("cast", "places", "evidence"):
        for a in m.get(kind, []) or []:
            out.append(a)
    return out


def try_download(item):
    if item.get("pageTitle"):
        meta = engine.download_photo_for({"wiki": item.get("wikiTitle") or "", "image": item.get("imageUrl") or ""})
        if meta and meta.get("local") and Path(meta["local"]).exists():
            return meta
    return None


def main():
    restored = repointed = failed = 0
    for ch in ("timenull", "korex", "excode"):
        base_dir = CONTENT / ch
        for slug in sorted(os.listdir(base_dir)):
            d = base_dir / slug
            comp = d / "component"
            if not comp.is_dir():
                continue
            items = manifest_items(d)
            for fn in sorted(os.listdir(comp)):
                if not fn.endswith((".tsx", ".ts")):
                    continue
                fp = comp / fn
                text = fp.read_text(encoding="utf-8", errors="replace")
                for rel in re.findall(r'from "\.\./assets/photos/([^"]+)"', text):
                    target = d / "assets" / "photos" / rel
                    if target.exists():
                        continue
                    stem = Path(rel).stem
                    item = next((a for a in items if engine.slugify(a.get("label", "")) == stem), None)
                    meta = None
                    # 1) item itu sendiri
                    if item is not None:
                        meta = try_download(item)
                    # 2) saudara se-wikiTitle
                    if meta is None and item is not None and item.get("wikiTitle"):
                        for sib in items:
                            if sib is not item and sib.get("wikiTitle") == item.get("wikiTitle") and sib.get("pageTitle"):
                                meta = try_download(sib)
                                if meta:
                                    break
                    # 3) cache engine berdasarkan token label di pageTitle
                    if meta is None and item is not None:
                        ltoks = set(re.findall(r"[a-z0-9]+", (item.get("label") or "").lower()))
                        for pt, (cached_file, cmeta) in cache_by_title.items():
                            if ltoks & set(re.findall(r"[a-z0-9]+", pt)):
                                if cached_file.exists():
                                    meta = dict(cmeta)
                                    meta["local"] = str(cached_file)
                                    break
                    # 4) lead image artikel
                    if meta is None and item is not None:
                        meta = engine.download_photo_for({"wiki": item.get("wikiTitle") or item.get("label") or ""})
                    if meta and meta.get("local") and Path(meta["local"]).exists():
                        target.parent.mkdir(parents=True, exist_ok=True)
                        target.write_bytes(Path(meta["local"]).read_bytes())
                        restored += 1
                        print(f"dipulihkan {ch}/{slug}/{fn}: {rel} <- {meta.get('pageTitle')}")
                        continue
                    # 5) alihkan impor ke foto lain yang ada di folder sama
                    sibs = [p.name for p in sorted((d / "assets" / "photos").glob("*"))
                            if p.is_file() and p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
                    if sibs:
                        new_text = text.replace(f"../assets/photos/{rel}", f"../assets/photos/{sibs[0]}", 1)
                        fp.write_text(new_text, encoding="utf-8")
                        text = new_text
                        repointed += 1
                        print(f"dialihkan {ch}/{slug}/{fn}: {rel} -> {sibs[0]} (sumber asli tak ditemukan)")
                        continue
                    failed += 1
                    print(f"GAGAL pulihkan {ch}/{slug}/{fn}: {rel}")
    print(f"SELESAI restore impor — dipulihkan: {restored}, dialihkan: {repointed}, gagal: {failed}")


if __name__ == "__main__":
    main()
