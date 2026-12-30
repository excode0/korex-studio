# Rice Cooker Termostat — Bimetal yang Tahu Nasi Matang

Rice cooker konvensional tidak memakai timer elektronik untuk mematikan pemanasan. Di dasar panci terdapat magnet atau strip bimetal yang sangat peka suhu: selama air masih ada, suhu dasar tidak pernah melebihi titik didih air sehingga magnet tetap menahan sakelar pemanasan menyala. Saat air habis diserap nasi, suhu dasar melonjak melampaui 100 derajat Celsius, magnet termal itu kehilangan gaya magnetnya atau bimetal melengkung, memutus daya dan beralih ke mode hangat. Deteksi kematangan itu murni fisika titik didih air, bukan jam elektronik sama sekali.

Hook: Nasi matang memutus listriknya sendiri. Strip bimetal rice cooker melengkung tepat saat air habis menandakan nasi sempurna.

Status: Penjelasan sakelar magnetik termal rice cooker umum; model elektronik modern memakai sensor suhu dan timer tambahan.

Peringatan konten: Pembahasan peralatan dapur umum; bersihkan elemen pemanas sesuai panduan produsen untuk keamanan.

### 02. BAB · AIR MENJAGA SUHU 100 — Titik didih stabil. — Selama memasak

**Narasi VO**

Selama nasi masih dimasak dengan air, suhu dasar panci tidak pernah melebihi titik didih air yang mendidih.
Kestabilan suhu 100 derajat itu adalah penanda alamiah bahwa proses pemasakan masih berlangsung.
Rice cooker membaca penanda fisika sederhana ini tanpa perlu jam atau sensor rumit sama sekali.

**Arahan visual**



### 03. BAB · MAGNET MENAHAN SAKELAR — Daya tetap mengalir. — Selama air ada

**Narasi VO**

Magnet termal di dasar panci menahan sakelar pemanasan tetap menyala selama suhu dasar tetap stabil.
Arus listrik terus mengalir ke elemen pemanas mempertahankan didihan pemasakan nasi itu.
Selama air belum habis, magnet suhu rendah itu tidak pernah melepaskan sakelarnya.

**Arahan visual**



### 04. BAB · AIR HABIS SUHU MELONJAK — Lepas terjadi. — Tanda nasi matang

**Narasi VO**

Begitu air habis diserap nasi, suhu dasar panci melonjak cepat melampaui titik didih airnya.
Lonjakan suhu itu membuat magnet termal kehilangan gaya magnetnya seketika atau bimetal melengkung.
Pelepasan itulah sinyal fisika pasti bahwa nasi di dalam panci telah matang sempurna.

**Arahan visual**



### 05. BAB · BERPINDAH KE MODE HANGAT — Hangat kecil tersisa. — Sakelar terputus

**Narasi VO**

Sakelar yang terlepas memutus pemanas besar dan beralih ke elemen hangat berdaya kecil saja.
Nasi matang tetap hangat berjam-jam tanpa terus memasak hingga hangus kering di dasar panci.
Transisi otomatis mode hangat inilah otomatisasi rice cooker yang sesungguhnya bekerja.

**Arahan visual**



### 06. VONIS/JAWABAN — Titik didih adalah timernya. — Fisika dapur

**Narasi VO**

Selama air ada suhu dasar tertahan 100 derajat dan magnet menahan sakelar.
Air habis membuat suhu melonjak, magnet lepas, dan mode hangat aktif.

**Arahan visual**



### 07. SESUDAHNYA — Nasi tahu kapan ia matang sendiri. — Dapur Asia

**Narasi VO**

Rice cooker tidak berjam ia membaca fisika titik didih airnya saja.
Keputusan mematikan pemanas adalah karya strip logam yang melengkung tepat waktu.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Rice cooker (ensiklopedia)
  https://en.wikipedia.org/wiki/Rice_cooker
- **Wikipedia EN** — Bimetal thermostat (ensiklopedia)
  https://en.wikipedia.org/wiki/Thermostat
- **Zojirushi** — Rice cooker operation — manuals (resmi)
  https://www.zojirushi.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±94 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±7 dtk — PROLOG — Hook
- ±19 dtk — BAB · AIR MENJAGA SUHU 100 — Titik didih stabil.
- ±16 dtk — BAB · MAGNET MENAHAN SAKELAR — Daya tetap mengalir.
- ±17 dtk — BAB · AIR HABIS SUHU MELONJAK — Lepas terjadi.
- ±16 dtk — BAB · BERPINDAH KE MODE HANGAT — Hangat kecil tersisa.
- ±10 dtk — VONIS/JAWABAN — Titik didih adalah timernya.
- ±9 dtk — SESUDAHNYA — Nasi tahu kapan ia matang sendiri.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Nasi matang memutus listriknya sendiri. / Strip bimetal rice cooker melengkung tepat saat air habis menandakan nasi sempurna.

**BAB · AIR MENJAGA SUHU 100 — Titik didih stabil.**

Selama nasi masih dimasak dengan air, suhu dasar panci tidak pernah melebihi titik didih air yang mendidih. //
Kestabilan suhu 100 derajat itu adalah penanda alamiah bahwa proses pemasakan masih berlangsung. //
Rice cooker membaca penanda fisika sederhana ini tanpa perlu jam atau sensor rumit sama sekali.

**BAB · MAGNET MENAHAN SAKELAR — Daya tetap mengalir.**

Magnet termal di dasar panci menahan sakelar pemanasan tetap menyala selama suhu dasar tetap stabil. //
Arus listrik terus mengalir ke elemen pemanas mempertahankan didihan pemasakan nasi itu. //
Selama air belum habis, magnet suhu rendah itu tidak pernah melepaskan sakelarnya.

**BAB · AIR HABIS SUHU MELONJAK — Lepas terjadi.**

Begitu air habis diserap nasi, suhu dasar panci melonjak cepat melampaui titik didih airnya. //
Lonjakan suhu itu membuat magnet termal kehilangan gaya magnetnya seketika atau bimetal melengkung. //
Pelepasan itulah sinyal fisika pasti bahwa nasi di dalam panci telah matang sempurna.

**BAB · BERPINDAH KE MODE HANGAT — Hangat kecil tersisa.**

Sakelar yang terlepas memutus pemanas besar dan beralih ke elemen hangat berdaya kecil saja. //
Nasi matang tetap hangat berjam-jam tanpa terus memasak hingga hangus kering di dasar panci. //
Transisi otomatis mode hangat inilah otomatisasi rice cooker yang sesungguhnya bekerja.

**VONIS/JAWABAN — Titik didih adalah timernya.**

Selama air ada suhu dasar tertahan 100 derajat dan magnet menahan sakelar. //
Air habis membuat suhu melonjak, magnet lepas, dan mode hangat aktif.

**SESUDAHNYA — Nasi tahu kapan ia matang sendiri.**

Rice cooker tidak berjam ia membaca fisika titik didih airnya saja. //
Keputusan mematikan pemanas adalah karya strip logam yang melengkung tepat waktu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Strip bimetal rice cooker
- Magnet termal dasar
- Dapur rumah Asia
- Titik didih air penanda matang
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
