# korex Skills Pack

Paket ini berisi tiga skill editorial dan produksi:

1. `korex-narrative-standard/skill.md` — standar narasi, hook, bahasa, struktur, ritme, retensi, dan voice-over.
2. `korex-fact-check/skill.md` — riset, source register, claim ledger, atribusi, kronologi, dan audit fakta.
3. `korex-content-production/skill.md` — workflow produksi dari brief hingga handoff Next.js + Remotion.

## Integrasi
Salin folder skill ke lokasi skill yang dikenali coding agent lokal Anda. Periksa format frontmatter dan lokasi skill yang diwajibkan agent tersebut; sesuaikan hanya bagian metadata/path jika diperlukan.

Skill produksi mengoordinasikan dua skill lainnya. Pastikan agent membaca `korex-narrative-standard` dan `korex-fact-check` saat menjalankan workflow.

## Catatan
- Paket ini tidak mengubah repository project Anda.
- Contoh JSON di skill produksi bersifat konseptual; jangan mengganti schema project yang sudah berjalan tanpa audit.
- Verifikasi fakta tetap membutuhkan sumber yang benar-benar dibuka dan diperiksa.

## korex-visual-storytelling
Menerjemahkan beat narasi menjadi visual, shot, motion, aset, dan sinkronisasi Remotion. Jalankan setelah naskah dan fact-check siap.
