# Cara Kerja Spam Filter — Bayes di Kotak Masukmu

Filter spam modern menggabungkan klasifikasi statistik (sering berbasis Naive Bayes atas frekuensi kata pada korpus spam vs ham yang ditandai pengguna), reputasi pengirim dan domain, autentikasi email (SPF/DKIM/DMARC), serta pola tautan dan lampiran. Model dilatih dari jutaan pesan berlabel dan diperbarui terus-menerus, sehingga keputusan spam/ham adalah skor probabilitas gabungan — bukan aturan tunggal pada satu kata.

Hook: Probabilitas kata memilah sampahmu. Filter spam membaca setiap kata di email dan menimbangnya — kata yang terlalu sering muncul di spam menurunkan nilainya.

Status: Arsitektur filter spam (konten, reputasi, autentikasi) adalah praktik standar penyedia email modern; bobot tiap sinyal bervariasi antarpenyedia.

Peringatan konten: Konten edukasi keamanan email. Filter spam dijelaskan sebagai sistem klasifikasi defensif.

### 02. BAB · KATA PUNYA BOBOT — Mayat kata di korpus. — Naive Bayes

**Narasi VO**

Setiap kata dalam emailmu diberi bobot dari seberapa sering ia muncul di spam dibanding pesan sah.
Kata hadiah besar kini dan klik di sini menaikkan skor spam pesan itu.
Satu kata saja tidak menghukum — akumulasi bobotlah yang memutuskan.

**Arahan visual**



### 03. BAB · ASAL PENGIRIM DIPERIKSA — Sidik asal resmi. — SPF DKIM DMARC

**Narasi VO**

Filter juga memeriksa apakah pengirim benar berhak mengirim atas nama domainnya.
Catatan SPF, tanda DKIM, dan kebijakan DMARC di DNS menjadi bukti asal.
Email dengan asal mencurigakan turun nilainya bahkan sebelum isinya dibaca.

**Arahan visual**



### 04. BAB · TAUTAN DAN LAMPIRAN — Bentuk pesan ikut dinilai. — Pola berbahaya

**Narasi VO**

URL yang baru dibuat dan lampiran yang tak biasa menaikkan skor risiko.
Struktur pesan dan perilaku pengirim massal ikut masuk hitungan.
Filter membaca surat itu sebagai sidik jari utuh, bukan hanya isinya.

**Arahan visual**



### 05. BAB · MODEL BELAJAR DARI LABELMU — Korpus yang bernapas. — Ham dan spam tertandai

**Narasi VO**

Setiap penandaanmu sebagai spam atau bukan spam memberi label latih baru.
Model penyedia memperbarui bobotnya dari jutaan label semacam itu setiap hari.
Kotak masukmu adalah kelas latih yang tidak pernah libur.

**Arahan visual**



### 06. VONIS/JAWABAN — Spam adalah skor, bukan vonis satu kata. — Keamanan Email

**Narasi VO**

Bayes menimbang kata, autentikasi memeriksa asal, pola menilai bentuk pesannya.
Model yang belajar dari label pengguna itulah penjaga kotak masuk modern.

**Arahan visual**



### 07. SESUDAHNYA — Autentikasi jadi syarat tak terlihat. — Email Modern

**Narasi VO**

Domain tanpa pengaturan autentikasi makin mudah tersisih ke spam.
Label yang kamu berikan hari ini melatih filter esok hari.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Spam filtering (ensiklopedia)
  https://en.wikipedia.org/wiki/Spam_filtering
- **Wikipedia EN** — Naive Bayes spam filtering (ensiklopedia)
  https://en.wikipedia.org/wiki/Naive_Bayes_spam_filtering
- **MDN Web Docs** — Email authentication — MDN glossary (resmi)
  https://developer.mozilla.org/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±83 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±10 dtk — PROLOG — Hook
- ±16 dtk — BAB · KATA PUNYA BOBOT — Mayat kata di korpus.
- ±14 dtk — BAB · ASAL PENGIRIM DIPERIKSA — Sidik asal resmi.
- ±13 dtk — BAB · TAUTAN DAN LAMPIRAN — Bentuk pesan ikut dinilai.
- ±13 dtk — BAB · MODEL BELAJAR DARI LABELMU — Korpus yang bernapas.
- ±9 dtk — VONIS/JAWABAN — Spam adalah skor, bukan vonis satu kata.
- ±8 dtk — SESUDAHNYA — Autentikasi jadi syarat tak terlihat.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Probabilitas kata memilah sampahmu. / Filter spam membaca setiap kata di email dan menimbangnya — kata yang terlalu sering muncul di spam menurunkan nilainya.

**BAB · KATA PUNYA BOBOT — Mayat kata di korpus.**

Setiap kata dalam emailmu diberi bobot dari seberapa sering ia muncul di spam dibanding pesan sah. //
Kata hadiah besar kini dan klik di sini menaikkan skor spam pesan itu. //
Satu kata saja tidak menghukum — akumulasi bobotlah yang memutuskan.

**BAB · ASAL PENGIRIM DIPERIKSA — Sidik asal resmi.**

Filter juga memeriksa apakah pengirim benar berhak mengirim atas nama domainnya. //
Catatan SPF, tanda DKIM, dan kebijakan DMARC di DNS menjadi bukti asal. //
Email dengan asal mencurigakan turun nilainya bahkan sebelum isinya dibaca.

**BAB · TAUTAN DAN LAMPIRAN — Bentuk pesan ikut dinilai.**

URL yang baru dibuat dan lampiran yang tak biasa menaikkan skor risiko. //
Struktur pesan dan perilaku pengirim massal ikut masuk hitungan. //
Filter membaca surat itu sebagai sidik jari utuh, bukan hanya isinya.

**BAB · MODEL BELAJAR DARI LABELMU — Korpus yang bernapas.**

Setiap penandaanmu sebagai spam atau bukan spam memberi label latih baru. //
Model penyedia memperbarui bobotnya dari jutaan label semacam itu setiap hari. //
Kotak masukmu adalah kelas latih yang tidak pernah libur.

**VONIS/JAWABAN — Spam adalah skor, bukan vonis satu kata.**

Bayes menimbang kata, autentikasi memeriksa asal, pola menilai bentuk pesannya. //
Model yang belajar dari label pengguna itulah penjaga kotak masuk modern.

**SESUDAHNYA — Autentikasi jadi syarat tak terlihat.**

Domain tanpa pengaturan autentikasi makin mudah tersisih ke spam. //
Label yang kamu berikan hari ini melatih filter esok hari.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Klasifier Bayes
- Autentikasi SPF/DKIM/DMARC
- Server email penyedia
- Skor probabilitas kata
- DKIM
- DMARC
- DNS
- SPF
- URL
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
