#!/usr/bin/env python3
"""
Generate paket SFX korex ke public/assets/sfx/*.mp3 (lisensi: karya sendiri, bebas pakai).

Sumber: sintesis deterministik (seed tetap) — tidak ada unduhan.
camera-shutter.mp3 berasal dari Wikimedia Commons CC0 (lihat sfx-manifest.json);
diunduh terpisah oleh scripts/download-sfx-commons.py bila tersedia.
Pakai: python scripts/generate-sfx.py
Konversi WAV->MP3 memakai ffmpeg: PATH, atau fallback ffmpeg bawaan Remotion
(node_modules/@remotion/compositor-*/ffmpeg.exe).
"""
import math, random, struct, subprocess, sys, wave, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "assets" / "sfx"
SR = 44100
random.seed(20261222)

def ffmpeg() -> str:
    found = shutil.which("ffmpeg")
    if found: return found
    for p in (ROOT / "node_modules").glob("@remotion/compositor-*/ffmpeg.exe"):
        return str(p)
    sys.exit("ffmpeg tidak ditemukan (PATH maupun @remotion/compositor).")

def lowpass(samples, coeff):
    out, y = [], 0.0
    for x in samples:
        y += coeff * (x - y); out.append(y)
    return out

def render(name, dur, fn):
    n = int(dur * SR)
    samples = [fn(i / SR, i) for i in range(n)]
    peak = max((abs(s) for s in samples), default=0) or 1
    gain = 0.85 / peak
    wav = OUT / f"{name}.wav.tmp.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        frames = b"".join(struct.pack("<h", max(-32767, min(32767, int(s * gain * 32767)))) for s in samples)
        w.writeframes(frames)
    mp3 = OUT / f"{name}.mp3"
    subprocess.run([ffmpeg(), "-y", "-v", "error", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "128k", str(mp3)], check=True)
    wav.unlink()
    print(f"{name}.mp3  ({dur:.2f}s)")

def noise():
    return random.uniform(-1, 1)

# --- tick: klik sangat pendek (transien akhir kalimat / perpindahan node)
def tick(t, i):
    return (noise() * 0.9 + math.sin(2 * math.pi * 3200 * t) * 0.3) * math.exp(-t * 220)
render("tick", 0.08, tick)

# --- soft impact: dentuman pelan pembuka
_lp = [0.0]
def impact_soft(t, i):
    y = _lp[0] + 0.08 * ((math.sin(2 * math.pi * (110 - 260 * t) * t)) - _lp[0])
    _lp[0] = y
    return y * 3.2 * math.exp(-t * 9)
render("impact-soft", 0.45, impact_soft)

# --- low impact: dentuman berat (reveal vonis)
_lp = [0.0]
def impact_low(t, i):
    y = _lp[0] + 0.05 * ((math.sin(2 * math.pi * (75 - 90 * t) * t)) - _lp[0])
    _lp[0] = y
    return y * 5.0 * math.exp(-t * 5.5)
render("impact-low", 0.7, impact_low)

# --- low thud: gedebuk rendah (kartu temuan)
_lp = [0.0]
def thud(t, i):
    y = _lp[0] + 0.06 * ((math.sin(2 * math.pi * 58 * t)) - _lp[0])
    _lp[0] = y
    return y * 4.5 * math.exp(-t * 7) + noise() * 0.12 * math.exp(-t * 40)
render("thud-low", 0.5, thud)

# --- low pulse: dua denyut rendah (ketegangan ditahan)
def pulse(t, i):
    env = math.exp(-((t - 0.15) ** 2) / 0.004) + 0.8 * math.exp(-((t - 0.5) ** 2) / 0.004)
    return (math.sin(2 * math.pi * 52 * t) * 0.85 + noise() * 0.05) * env * (1 - t / 0.9)
render("pulse-low", 0.9, pulse)

# --- stamp hit: gedebuk stempel + klik kertas
_lp = [0.0]
def stamp(t, i):
    y = _lp[0] + 0.07 * ((math.sin(2 * math.pi * 95 * t)) - _lp[0]); _lp[0] = y
    return y * 4.0 * math.exp(-t * 16) + noise() * 0.5 * math.exp(-t * 60) + noise() * 0.15 * math.exp(-((t - 0.09) ** 2) / 0.001)
render("stamp-hit", 0.35, stamp)

# --- gavel: dua ketukan kayu (senada cue 'gavel x2')
def knock(t):
    return (math.sin(2 * math.pi * 210 * t) * 0.6 * math.exp(-t * 55)
            + math.sin(2 * math.pi * 88 * t) * 0.9 * math.exp(-t * 28)
            + noise() * 0.35 * math.exp(-t * 90))
def gavel(t, i):
    v = knock(t) if t < 0.22 else 0.0
    if t >= 0.24: v += knock(t - 0.24)
    return v
render("gavel", 0.55, gavel)

# --- paper slide: gesekan kertas (noise terfilter, amplop naik-turun)
_state = {"lp": 0.0, "hp": 0.0}
def paper(t, i):
    raw = noise()
    _state["lp"] += 0.25 * (raw - _state["lp"])
    _state["hp"] = _state["lp"]; band = raw - _state["lp"]
    env = math.sin(math.pi * min(1.0, t / 0.55)) ** 1.5
    return (band * 0.7 + _state["lp"] * 0.5) * env
render("paper-slide", 0.55, paper)

# --- whoosh: sapuan udara transisi (band naik lalu turun)
_state = {"lp": 0.0}
def whoosh(t, i):
    raw = noise()
    coeff = 0.04 + 0.5 * math.sin(math.pi * (t / 0.65))
    _state["lp"] += coeff * (raw - _state["lp"]) * 0.3
    env = math.sin(math.pi * (t / 0.65)) ** 2
    return _state["lp"] * 3.0 * env
render("whoosh", 0.65, whoosh)

print("Selesai. camera-shutter.mp3: unduh CC0 via scripts/download-sfx-commons.py (opsional).")
