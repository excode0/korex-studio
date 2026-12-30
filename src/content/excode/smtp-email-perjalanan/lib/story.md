# SMTP — Suratmu Melompat dari Server ke Server

SMTP (Simple Mail Transfer Protocol, spesifikasi awal 1982 dan kini RFC 5321) adalah protokol store-and-forward untuk pengiriman email antarserver. Server pengirim menanyakan catatan MX domain penerima lewat DNS, membuka koneksi (tradisional port 25 untuk antar-server, 587 untuk submission dari klien), dan menyerahkan pesan yang kemudian disimpan server penerima hingga dibaca melalui IMAP/POP3.

Hook: Saat kamu menekan ‘kirim’, emailmu tidak terbang langsung ke kota tujuan. Ia diserahkan ke server suratmu, yang bertanya DNS menemukan server penerima, lalu meneruskannya dari server ke server — seperti surat pos yang berganti tangan di tiap kota.

Status: Port 25 untuk relay antar-server dan 587 untuk submission klien adalah penggunaan standar; detailnya diatur RFC 5321 dan 6409.

Peringatan konten: Konten edukasi protokol email. SMTP dijelaskan sebagai sistem penerusan surat digital yang standar.

### 02. BAB · SURAT TIDAK TERBANG LANGSUNG — Berhenti di tiap kota. — Store-and-forward

**Narasi VO**

Emailmu pertama-tama diserahkan ke server surat penyedia layananmu, bukan ke penerima.
Server itu lalu meneruskannya ke server penerima tujuan.
Setiap lompatan dicatat sidik waktunya di header pesan.

**Arahan visual**



### 03. BAB · DNS MENUNJUKKAN KANTOR POS TUJUAN — Peta server surat domain. — Catatan MX

**Narasi VO**

Server pengirim bertanya DNS: server surat apa yang resmi untuk domain tujuan?
Jawabannya adalah catatan MX yang menunjuk hostname server penerima.
Tanpa catatan itu, suratmu tidak tahu kantor pos mana yang harus dituju.

**Arahan visual**



### 04. BAB · DITERIMA BARU DIBACA — SMTP hanya mengantar. — IMAP/POP3

**Narasi VO**

Setelah tiba, pesan disimpan di mailbox server penerima.
Klien emailmu mengambilnya lewat IMAP atau POP3 — protokol berbeda dari pengiriman.
SMTP adalah truk posnya; mailbox adalah laci rumahnya.

**Arahan visual**



### 05. BAB · 1982 DISTANDARKAN — Bahasa surat yang awet. — RFC 821 lalu 5321

**Narasi VO**

SMTP distandardisasi pada 1982 (RFC 821) dan disempurnakan menjadi RFC 5321 yang berlaku kini.
Perintah teks sederhananya seperti HELO dan MAIL FROM masih sama bentuknya.
Surat digital tertua yang kita pakai setiap hari itu berumur empat dekade lebih.

**Arahan visual**



### 06. VONIS/JAWABAN — Email adalah surat berantai yang sopan. — Protokol Email

**Narasi VO**

Server meneruskan pesanmu dari lompatan ke lompatan setelah menanyakan DNS.
SMTP yang berumur 1982 itu masih mengantar suratmu hari ini.

**Arahan visual**



### 07. SESUDAHNYA — Submission kini terpisah rapi. — Email Modern

**Narasi VO**

Port 587 khusus untuk klien yang mengirim dengan autentikasi dan enkripsi.
Truk posnya kini memakai gerbang terpisah untuk warga.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — Simple Mail Transfer Protocol (ensiklopedia)
  https://en.wikipedia.org/wiki/Simple_Mail_Transfer_Protocol
- **IETF** — RFC 5321 — SMTP (resmi)
  https://www.rfc-editor.org/rfc/rfc5321.txt
- **Wikipedia EN** — MX record (ensiklopedia)
  https://en.wikipedia.org/wiki/MX_record


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±85 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±16 dtk — PROLOG — Hook
- ±11 dtk — BAB · SURAT TIDAK TERBANG LANGSUNG — Berhenti di tiap kota.
- ±14 dtk — BAB · DNS MENUNJUKKAN KANTOR POS TUJUAN — Peta server surat domain.
- ±12 dtk — BAB · DITERIMA BARU DIBACA — SMTP hanya mengantar.
- ±16 dtk — BAB · 1982 DISTANDARKAN — Bahasa surat yang awet.
- ±8 dtk — VONIS/JAWABAN — Email adalah surat berantai yang sopan.
- ±8 dtk — SESUDAHNYA — Submission kini terpisah rapi.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Saat kamu menekan ‘kirim’, emailmu tidak terbang langsung ke kota tujuan. / Ia diserahkan ke server suratmu, yang bertanya DNS menemukan server penerima, lalu meneruskannya dari server ke server — seperti surat pos yang berganti tangan di tiap kota.

**BAB · SURAT TIDAK TERBANG LANGSUNG — Berhenti di tiap kota.**

Emailmu pertama-tama diserahkan ke server surat penyedia layananmu, bukan ke penerima. //
Server itu lalu meneruskannya ke server penerima tujuan. //
Setiap lompatan dicatat sidik waktunya di header pesan.

**BAB · DNS MENUNJUKKAN KANTOR POS TUJUAN — Peta server surat domain.**

Server pengirim bertanya DNS: server surat apa yang resmi untuk domain tujuan? //
Jawabannya adalah catatan MX yang menunjuk hostname server penerima. //
Tanpa catatan itu, suratmu tidak tahu kantor pos mana yang harus dituju.

**BAB · DITERIMA BARU DIBACA — SMTP hanya mengantar.**

Setelah tiba, pesan disimpan di mailbox server penerima. //
Klien emailmu mengambilnya lewat IMAP atau POP3 — protokol berbeda dari pengiriman. //
SMTP adalah truk posnya; mailbox adalah laci rumahnya.

**BAB · 1982 DISTANDARKAN — Bahasa surat yang awet.**

SMTP distandardisasi pada 1982 (RFC 821) dan disempurnakan menjadi RFC 5321 yang berlaku kini. //
Perintah teks sederhananya seperti HELO dan MAIL FROM masih sama bentuknya. //
Surat digital tertua yang kita pakai setiap hari itu berumur empat dekade lebih.

**VONIS/JAWABAN — Email adalah surat berantai yang sopan.**

Server meneruskan pesanmu dari lompatan ke lompatan setelah menanyakan DNS. //
SMTP yang berumur 1982 itu masih mengantar suratmu hari ini.

**SESUDAHNYA — Submission kini terpisah rapi.**

Port 587 khusus untuk klien yang mengirim dengan autentikasi dan enkripsi. //
Truk posnya kini memakai gerbang terpisah untuk warga.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Server SMTP
- Catatan MX
- Mailbox server penerima
- Koneksi port 25/587
- DNS
- FROM
- HELO
- IMAP
- MAIL
- MX
- POP3
- RFC
- SMTP
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
