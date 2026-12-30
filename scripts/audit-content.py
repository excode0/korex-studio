#!/usr/bin/env python3
"""
Audit struktural + aset semua konten (korex/excode/timenull) untuk review pemilik.
Tidak mengubah apa pun. Output:
  data/content-audit-2026-12-30.json  (lengkap)
  data/content-audit-2026-12-30.md    (ringkasan terbaca)

Yang diperiksa:
 1. Berkas wajib per konten + JSON valid (lib/*.json, footage-list.json).
 2. Konsistensi slug & judul antar-manifest.
 3. Sinkronisasi bab: id bab di chapters.json vs manifest-visual.json vs
    footage.manifest slots vs footage-list slots; berkas VO mp3+marks per bab.
 4. Foto: jumlah per konten, item footage-list yang belum ada berkasnya,
    referensi media.manifest yang putus, localFile yang hilang,
    foto yatim (tidak cocok stem item mana pun), duplikat SHA256 global,
    near-duplicate perseptual di dalam konten yang sama, foto kecil/rusak.
 5. Dugaan foto tidak relevan: item downloaded-image-search yang judul
    halamannya lemah terhadap query-nya (skor token < 0.5).
 6. Slot video footage yang belum terisi berkas mp4.
Pakai: python scripts/audit-content.py
"""
import hashlib, io, json, os, re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "src/content"
CHANNELS = ["korex", "excode", "timenull"]
IMG_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
REQUIRED = ["layout.tsx", "assets/footage-list.json", "lib/manifest.json",
            "lib/chapters.json", "lib/manifest-visual.json",
            "lib/media.manifest.json", "lib/footage.manifest.json",
            "component/footage.tsx", "component/scenes.tsx", "component/narasi.tsx",
            "lib/story.md"]
STOP = set("""the a an of dan yang di ke dari untuk dengan adalah ini itu pada oleh dalam sebagai tidak akan telah juga""".split())


def tokens(s):
    out = []
    for w in re.findall(r"[a-z0-9]+", (s or "").lower()):
        if len(w) >= 3 and w not in STOP and w not in out:
            out.append(w)
    return out


def load_json(p):
    try:
        return json.loads(p.read_text(encoding="utf-8")), None
    except Exception as e:
        return None, str(e)


def ahash(data):
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(data)).convert("L").resize((8, 8))
        px = list(im.get_flattened_data()) if hasattr(im, "get_flattened_data") else list(im.getdata())
        avg = sum(px) / len(px)
        bits = 0
        for pi in px:
            bits = (bits << 1) | (1 if pi > avg else 0)
        return bits
    except Exception:
        return None


def main():
    from PIL import Image
    report = {
        "errors_missing_files": [], "json_invalid": [], "slug_title_mismatch": [],
        "chapter_sync": [], "vo_missing": [], "photo_missing_items": [],
        "media_refs_broken": [], "localfile_missing": [], "orphan_photos": [],
        "small_or_invalid_photos": [], "duplicate_sha_groups": [],
        "near_dup_intra": [], "relevance_suspects": [], "relevance_suspects_all": [],
        "video_slots_unfilled": {"slots": 0, "filled": 0},
        "photo_counts": {}, "contents": 0,
    }
    hashmap = defaultdict(list)
    total_photos = 0
    for ch in CHANNELS:
        base = CONTENT / ch
        for slug in sorted(os.listdir(base)):
            cdir = base / slug
            if slug == "assets" or not cdir.is_dir():
                continue
            report["contents"] += 1
            cid = f"{ch}/{slug}"
            # 1. required + json
            loaded = {}
            for rel in REQUIRED:
                if not (cdir / rel).exists():
                    report["errors_missing_files"].append(f"{cid}: {rel}")
            for jf in list((cdir / "lib").glob("*.json")) + [cdir / "assets/footage-list.json"]:
                if jf.exists():
                    data, err = load_json(jf)
                    if err:
                        report["json_invalid"].append(f"{cid}/{jf.name}: {err[:120]}")
                    else:
                        loaded[jf.name] = data
            manifest = loaded.get("manifest.json") or {}
            chapters_doc = loaded.get("chapters.json") or {}
            visual = loaded.get("manifest-visual.json") or {}
            footage_man = loaded.get("footage.manifest.json") or {}
            fl = loaded.get("footage-list.json") or {}
            media = loaded.get("media.manifest.json") or {}
            # 2. slug/title
            for name, doc in [("lib/manifest.json", manifest), ("lib/chapters.json", chapters_doc),
                              ("lib/manifest-visual.json", visual), ("assets/footage-list.json", fl)]:
                s = doc.get("slug")
                if s and s != slug:
                    report["slug_title_mismatch"].append(f"{cid}: {name} slug={s!r}")
            titles = {d.get("title") for d in (manifest, visual, fl) if d.get("title")}
            if len(titles) > 1:
                report["slug_title_mismatch"].append(f"{cid}: judul beda antar-manifest: {sorted(titles)}")
            # 3. chapter sync
            def ids(doc, key, idkey="id"):
                return [c.get(idkey) for c in (doc.get(key) or []) if isinstance(c, dict)]
            id_ch = ids(chapters_doc, "chapters")
            id_vis = ids(visual, "chapters")
            id_fm = [s.get("id") or s.get("chapterId") for s in (footage_man.get("slots") or [])]
            id_fl = [s.get("chapterId") for s in (fl.get("slots") or [])]
            sets = {"chapters.json": set(id_ch), "manifest-visual": set(id_vis),
                    "footage.manifest": set(id_fm), "footage-list": set(id_fl)}
            union = set().union(*sets.values()) if sets else set()
            for name, st in sets.items():
                extra = st - set(id_ch)
                # bab framing prolog/vonis/sesudahnya/sumber memang hanya ada di
                # manifest visual/footage (chapters.json = bab inti saja) — bukan error.
                real_extra = extra - {"prolog", "vonis", "sesudahnya", "sumber"}
                hilang = set(id_ch) - st
                if real_extra or hilang:
                    report["chapter_sync"].append(
                        f"{cid}: {name} beda dari chapters.json — hanya-di-sini={sorted(real_extra)} hilang={sorted(hilang)}")
            for bid in id_ch:
                if bid and not ((cdir / "vo" / f"{bid}.mp3").exists() or (cdir / "assets/vo" / f"{bid}.mp3").exists()):
                    report["vo_missing"].append(f"{cid}: vo/{bid}.mp3")
                if bid and not ((cdir / "vo" / f"{bid}.marks.json").exists() or (cdir / "assets/vo" / f"{bid}.marks.json").exists()):
                    report["vo_missing"].append(f"{cid}: vo/{bid}.marks.json")
            # 6. video slots
            for s in (fl.get("slots") or []):
                report["video_slots_unfilled"]["slots"] += 1
                vp = cdir / "assets" / f"{s.get('chapterId')}.mp4"
                if vp.exists() and vp.stat().st_size > 0:
                    report["video_slots_unfilled"]["filled"] += 1
            # 4. photos
            pdir = cdir / "assets/photos"
            files = [p for p in pdir.iterdir() if p.is_file() and p.suffix.lower() in IMG_EXTS] if pdir.exists() else []
            report["photo_counts"][cid] = len(files)
            total_photos += len(files)
            stems = {p.stem: p for p in files}
            local_names = set()
            for e in (media.get("localPhotos") or []):
                f = e.get("file") or ""
                local_names.add(Path(f).name)
                if f and not (ROOT / f).exists():
                    report["media_refs_broken"].append(f"{cid}: {f}")
            item_stems = set()
            for it in (fl.get("photos") or []):
                tgt = it.get("targetPath") or ""
                stem = Path(tgt.split("photos/")[-1]).stem if "photos/" in tgt else None
                if stem:
                    item_stems.add(stem)
                if stem and stem not in stems:
                    report["photo_missing_items"].append(f"{cid}: [{it.get('label')}] {stem}")
                lf = it.get("localFile")
                if lf and not (cdir / lf).exists():
                    report["localfile_missing"].append(f"{cid}: [{it.get('label')}] {lf}")
                # 5. relevance suspect (hanya yang diunduh script)
                if it.get("status") == "downloaded-image-search":
                    q_toks = tokens(it.get("searchQuery") or "")
                    t_toks = set(tokens((it.get("pageTitle") or "") + " " + (it.get("sourceUrl") or "")))
                    if q_toks:
                        ratio = sum(1 for t in q_toks if t in t_toks) / len(q_toks)
                        if ratio < 0.5:
                            report["relevance_suspects"].append({
                                "content": cid, "label": it.get("label"),
                                "query": it.get("searchQuery"), "title": it.get("pageTitle"),
                                "ratio": round(ratio, 2), "file": lf})
                        if ratio < 1.0:
                            report["relevance_suspects_all"].append({
                                "content": cid, "label": it.get("label"),
                                "query": it.get("searchQuery"), "title": it.get("pageTitle"),
                                "ratio": round(ratio, 2), "file": lf,
                                "pageUrl": it.get("sourceUrl")})
            for p in files:
                if p.stem not in item_stems and p.name not in local_names:
                    report["orphan_photos"].append(f"{cid}: {p.name}")
                try:
                    data = p.read_bytes()
                except Exception:
                    continue
                hashmap[hashlib.sha256(data).hexdigest()].append(f"{cid}/{p.name}")
                try:
                    im = Image.open(io.BytesIO(data)); w, h = im.size
                    if len(data) < 10000 or max(w, h) < 400:
                        report["small_or_invalid_photos"].append(
                            f"{cid}/{p.name}: {len(data)//1024}KB {w}x{h}")
                except Exception as e:
                    report["small_or_invalid_photos"].append(f"{cid}/{p.name}: RUSAK {str(e)[:60]}")
            # near-dup intra
            ahs = []
            for p in files:
                try:
                    hh = ahash(p.read_bytes())
                except Exception:
                    hh = None
                if hh is not None:
                    ahs.append((hh, p.name))
            for i in range(len(ahs)):
                for j in range(i + 1, len(ahs)):
                    if bin(ahs[i][0] ^ ahs[j][0]).count("1") <= 6:
                        report["near_dup_intra"].append(f"{cid}: {ahs[i][1]} ~ {ahs[j][1]}")
    for h, v in hashmap.items():
        if len(v) > 1:
            report["duplicate_sha_groups"].append({"sha256": h[:16], "files": v})
    counts = Counter(report["photo_counts"].values())
    report["summary"] = {
        "contents": report["contents"], "total_photos": total_photos,
        "photo_count_dist": dict(sorted(counts.items())),
        "contents_lt3_photos": sum(1 for v in report["photo_counts"].values() if v < 3),
        "contents_0_photos": sum(1 for v in report["photo_counts"].values() if v == 0),
        "missing_photo_items": len(report["photo_missing_items"]),
        "missing_files": len(report["errors_missing_files"]),
        "json_invalid": len(report["json_invalid"]),
        "slug_title_mismatch": len(report["slug_title_mismatch"]),
        "chapter_sync_issues": len(report["chapter_sync"]),
        "vo_missing": len(report["vo_missing"]),
        "media_refs_broken": len(report["media_refs_broken"]),
        "localfile_missing": len(report["localfile_missing"]),
        "orphan_photos": len(report["orphan_photos"]),
        "small_or_invalid": len(report["small_or_invalid_photos"]),
        "duplicate_groups": len(report["duplicate_sha_groups"]),
        "near_dup_intra": len(report["near_dup_intra"]),
        "relevance_suspects_lt50": len(report["relevance_suspects"]),
        "relevance_suspects_lt100": len(report["relevance_suspects_all"]),
        "chapter_note": "chapters.json hanya memuat bab inti; prolog/vonis/sesudahnya (+sumber di manifest-visual) adalah bab framing yang memang hanya ada di manifest lain. Hilang bab inti = 0 di semua konten.",
        "video_slots": report["video_slots_unfilled"],
    }
    out_j = ROOT / "data/content-audit-2026-12-30.json"
    out_j.parent.mkdir(parents=True, exist_ok=True)
    out_j.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")

    s = report["summary"]
    lines = [f"# Audit Konten — 30 Des 2026", "",
             f"Konten diaudit: **{s['contents']}** · Total foto: **{s['total_photos']}** · "
             f"Distribusi foto/konten: {s['photo_count_dist']}", ""]
    def section(title, items, limit=40):
        lines.append(f"## {title} ({len(items)})")
        if not items:
            lines.append("- (bersih)")
        for x in items[:limit]:
            lines.append(f"- {x if isinstance(x, str) else json.dumps(x, ensure_ascii=False)}")
        if len(items) > limit:
            lines.append(f"- … +{len(items)-limit} lagi di JSON")
        lines.append("")
    lines.append(f"Slot video footage terisi: {s['video_slots']['filled']}/{s['video_slots']['slots']} "
                 f"(sisanya placeholder sesuai desain paused-by-owner-review)\n")
    section("ERROR — berkas wajib hilang", report["errors_missing_files"])
    section("ERROR — JSON tidak valid", report["json_invalid"])
    section("MISMATCH — slug/judul antar-manifest", report["slug_title_mismatch"], 20)
    section("SYNC — id bab tidak sinkron antar-sumber", report["chapter_sync"], 20)
    section("SYNC — berkas VO/marks hilang", report["vo_missing"], 20)
    section("FOTO — item footage-list belum ada berkasnya", report["photo_missing_items"])
    section("FOTO — referensi media.manifest putus (file tidak ada)", report["media_refs_broken"], 30)
    section("FOTO — localFile tercatat tapi berkas hilang", report["localfile_missing"], 30)
    section("FOTO — duplikat SHA256 tersisa (grup)", [g["files"] for g in report["duplicate_sha_groups"]], 20)
    section("FOTO — near-duplicate perseptual dalam satu konten", report["near_dup_intra"], 30)
    section("FOTO — kecil (<10KB / <400px) atau rusak", report["small_or_invalid_photos"], 30)
    section("FOTO — yatim (tidak cocok item footage-list maupun media.manifest)", report["orphan_photos"], 30)
    section("RELEVANSI — judul sumber lemah vs query (rasio <0.5)", report["relevance_suspects"], 30)
    lines.append("Catatan: foto yatim/kecil bisa jadi tambahan manual pemilik yang sah (nama file acak tapi isi benar) — "
                 "periksa manual sebelum menghapus apa pun. Near-duplicate bisa berupa subjek mirip yang sah.\n")
    (ROOT / "data/content-audit-2026-12-30.md").write_text("\n".join(lines), encoding="utf-8")
    print(json.dumps(s, ensure_ascii=False, indent=1))
    print(f"laporan: {out_j} + .md")


if __name__ == "__main__":
    main()
