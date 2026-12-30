# Sakelar Dimmer TRIAC — Cahaya yang Direduksi Gelombangnya

Sakelar dimmer modern tidak memakai resistor variabel yang membuang energi sebagai panas seperti pengatur cahaya jadul. Di dalamnya terdapat komponen semikonduktor TRIAC yang dapat menunda sesaat titik penyalaan gelombang arus bolak-balik setiap setengah siklusnya. Dengan menunda penyalaan TRIAC itu beberapa milidetik pada setiap setengah gelombang AC, hanya sebagian tegangan awal gelombang yang mencapai lampu pijar pengguna sehingga lampu menyala lebih redup secara proporsional dengan penundaan itu. Pemotongan fase gelombang itulah prinsip seluruh dimmer TRIAC modern yang mengatur suasana cahaya ruangan penggunanya setiap malam di rumah-rumah modern.

Hook: Cahayamu direduksi gelombangnya sendiri. Dimmer TRIAC memotong gelombang AC mengatur terang lampu pijar kamarmu.

Status: Penjelasan dimmer pemotong fasa TRIAC umum; kompatibilitas lampu LED memerlukan dimmer LED khusus karena karakteristik bebannya berbeda.

Peringatan konten: Keselamatan dimmer umum; mengganti sakelar dimmer pada instalasi tetap sebaiknya dilakukan teknisi listrik yang berkompeten sesuai standar setempatnya.

### 02. BAB · GELOMBANG DIPOTONG DI AWAL — Sebagian dilewatkan saja. — Setengah siklus AC

**Narasi VO**

Dimmer TRIAC tidak meneruskan seluruh gelombang tegangan arus bolak-balik jaringan listrik rumah tangga penggunanya sama sekali.
Setiap setengah gelombang TRIAC-nya menahan tegangan itu sesaat sebelum diizinkan mengalir ke lampu pijar penggunanya.
Penahanan sesaat di awal setiap setengah gelombang itulah pemotongan fasa yang menjadi prinsip seluruh dimmer modern.

**Arahan visual**



### 03. BAB · TUNDA MENENTUKAN TERANG — Sudut picu berubah. — Kenop dimmer diputar pengguna

**Narasi VO**

Memutar kenop dimmer lebih jauh menunda pemicuan TRIAC-nya lebih lama pada setiap setengah gelombang AC yang mengalir di sirkuitnya itu.
Semakin lama tunda pemicuannya, semakin kecil bagian gelombang yang mencapai lampu pijar penggunanya pada setiap siklusnya itu.
Hubungan tunda-terang itulah pengatur cahaya kontinu yang diputar pengguna di dinding kamar tidurnya setiap malam.

**Arahan visual**



### 04. BAB · TANPA RESISTOR TERBUANG — Hampir tanpa panas sia-sia. — Efisiensi pemotongan fasa

**Narasi VO**

Berbeda dengan dimmer resistif jadul yang membuang energi berlebih sebagai panas pada resistor variabelnya yang besar itu.
Dimmer TRIAC modern hanya memotong gelombang tanpa menghamburkan energi berlebih sehingga tetap dingin disentuh penggunanya di dinding kamarnya.
Efisiensi pemotongan sakelar itulah alasan TRIAC menggantikan resistor dalam seluruh dimmer modern penggunanya di seluruh dunia.

**Arahan visual**



### 05. BAB · KECOCOKAN BEBAN DIPERHATIKAN — Karakteristik beban berbeda. — Lampu LED khusus dimmer

**Narasi VO**

Lampu LED yang dirancang untuk dimmer memerlukan sirkuit driver khusus agar pemotongan fasa TRIAC tidak membuatnya berkedip-kedip mengganggu penggunanya.
Dimmer TRIAC lama yang dirancang untuk lampu pijar dapat menyebabkan LED berkedip tidak stabil pada beban lampu LED modern penggunanya.
Kecocokan beban itulah pertimbangan instalasi dimmer modern yang harus diperhatikan pengguna lampu LED di rumahnya setiap hari.

**Arahan visual**



### 06. VONIS/JAWABAN — Gelombang dipotong, terang diatur. — Kontrol cahaya

**Narasi VO**

Dimmer TRIAC menunda pemicuannya pada setiap setengah gelombang AC memotong bagian awal tegangan yang mencapai lampu pijar penggunanya secara proporsional dengan penundaannya itu.
Pemotongan fasa tanpa resistor itu efisien dingin dan memerlukan kecocokan beban khusus untuk lampu LED modern penggunanya.

**Arahan visual**



### 07. SESUDAHNYA — Kenop yang memotong gelombang listriknya sendiri. — Dinding kamar

**Narasi VO**

Memutar dimmer kamarmu adalah menunda setengah gelombang listriknya beberapa milidetik setiap siklusnya tanpa henti.
Cahaya redup yang nyaman itu adalah gelombang AC yang dipotong di awalnya oleh TRIAC mungil di dinding kamarmu.

**Arahan visual**



### SUMBER & RISET (bab terakhir, wajib)

- **Wikipedia EN** — TRIAC (ensiklopedia)
  https://en.wikipedia.org/wiki/TRIAC
- **Wikipedia EN** — Dimmer (ensiklopedia)
  https://en.wikipedia.org/wiki/Dimmer
- **Britannica** — Phase control — Britannica (ensiklopedia)
  https://www.britannica.com/


## Catatan produksi

- Dibangun massal 26 Des 2026 sesuai fokus channel `excode` (lihat README channel). SVG ilustrasi digambar khusus konten ini (spesifikasi visual per bab di manifest-visual.json + component/svg-animation.tsx), bukan template generik antar-konten.
- Foto nyata diunduh dari Wikimedia Commons ke assets/photos/ dengan kredit+lisensi di plate. Footage slot yang berkasnya sudah ada di assets/<chapterId>.mp4 dipakai otomatis; slot kosong tampil placeholder berlabel.
- VO dan render dikerjakan pemilik proyek.

## Panduan Rekam VO (auto — mengikuti README channel excode)

- Tempo patokan channel: **±145 kata/menit** (tenang). Total estimasi naskah ini **±121 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±6 dtk — PROLOG — Hook
- ±19 dtk — BAB · GELOMBANG DIPOTONG DI AWAL — Sebagian dilewatkan saja.
- ±22 dtk — BAB · TUNDA MENENTUKAN TERANG — Sudut picu berubah.
- ±21 dtk — BAB · TANPA RESISTOR TERBUANG — Hampir tanpa panas sia-sia.
- ±23 dtk — BAB · KECOCOKAN BEBAN DIPERHATIKAN — Karakteristik beban berbeda.
- ±17 dtk — VONIS/JAWABAN — Gelombang dipotong, terang diatur.
- ±13 dtk — SESUDAHNYA — Kenop yang memotong gelombang listriknya sendiri.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Cahayamu direduksi gelombangnya sendiri. / Dimmer TRIAC memotong gelombang AC mengatur terang lampu pijar kamarmu.

**BAB · GELOMBANG DIPOTONG DI AWAL — Sebagian dilewatkan saja.**

Dimmer TRIAC tidak meneruskan seluruh gelombang tegangan arus bolak-balik jaringan listrik rumah tangga penggunanya sama sekali. //
Setiap setengah gelombang TRIAC-nya menahan tegangan itu sesaat sebelum diizinkan mengalir ke lampu pijar penggunanya. //
Penahanan sesaat di awal setiap setengah gelombang itulah pemotongan fasa yang menjadi prinsip seluruh dimmer modern.

**BAB · TUNDA MENENTUKAN TERANG — Sudut picu berubah.**

Memutar kenop dimmer lebih jauh menunda pemicuan TRIAC-nya lebih lama pada setiap setengah gelombang AC yang mengalir di sirkuitnya itu. //
Semakin lama tunda pemicuannya, semakin kecil bagian gelombang yang mencapai lampu pijar penggunanya pada setiap siklusnya itu. //
Hubungan tunda-terang itulah pengatur cahaya kontinu yang diputar pengguna di dinding kamar tidurnya setiap malam.

**BAB · TANPA RESISTOR TERBUANG — Hampir tanpa panas sia-sia.**

Berbeda dengan dimmer resistif jadul yang membuang energi berlebih sebagai panas pada resistor variabelnya yang besar itu. //
Dimmer TRIAC modern hanya memotong gelombang tanpa menghamburkan energi berlebih sehingga tetap dingin disentuh penggunanya di dinding kamarnya. //
Efisiensi pemotongan sakelar itulah alasan TRIAC menggantikan resistor dalam seluruh dimmer modern penggunanya di seluruh dunia.

**BAB · KECOCOKAN BEBAN DIPERHATIKAN — Karakteristik beban berbeda.**

Lampu LED yang dirancang untuk dimmer memerlukan sirkuit driver khusus agar pemotongan fasa TRIAC tidak membuatnya berkedip-kedip mengganggu penggunanya. //
Dimmer TRIAC lama yang dirancang untuk lampu pijar dapat menyebabkan LED berkedip tidak stabil pada beban lampu LED modern penggunanya. //
Kecocokan beban itulah pertimbangan instalasi dimmer modern yang harus diperhatikan pengguna lampu LED di rumahnya setiap hari.

**VONIS/JAWABAN — Gelombang dipotong, terang diatur.**

Dimmer TRIAC menunda pemicuannya pada setiap setengah gelombang AC memotong bagian awal tegangan yang mencapai lampu pijar penggunanya secara proporsional dengan penundaannya itu. //
Pemotongan fasa tanpa resistor itu efisien dingin dan memerlukan kecocokan beban khusus untuk lampu LED modern penggunanya.

**SESUDAHNYA — Kenop yang memotong gelombang listriknya sendiri.**

Memutar dimmer kamarmu adalah menunda setengah gelombang listriknya beberapa milidetik setiap siklusnya tanpa henti. //
Cahaya redup yang nyaman itu adalah gelombang AC yang dipotong di awalnya oleh TRIAC mungil di dinding kamarmu.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- TRIAC dimmer pemotong fasa
- Gelombang AC terpotong
- Ruang keluarga lampu redup
- Pemotongan fasa dimmer
- AC
- LED
- TRIAC
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
