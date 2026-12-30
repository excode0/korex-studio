import json, re

timing = json.load(open('data/timing.json', encoding='utf-8'))
chapters = {c['id']: c for c in timing['chapters']}

# (chapterId, anchor, template, asset, subjects, reveals, legalStatus, motion)
SPEC = [
 # PROLOG
 ("prolog","Tewas di rumah jenderal","HookCard","teks/grafis",["rumah jenderal"],["Tewas di rumah jenderal"],"PERNYATAAN RESMI","Judul hook muncul di atas denah samar"),
 ("prolog","Polisi menyebutnya baku tembak","HookCard","teks/grafis",["Polisi"],["Versi awal polisi: baku tembak"],"PERNYATAAN RESMI","Label versi awal muncul di bawah judul"),
 ("prolog","Tiga puluh dua hari kemudian, Kapolri menyatakan","HookCard","teks/grafis",["Kapolri"],["32 hari kemudian: Kapolri menyatakan"],"PERNYATAAN RESMI","Penghitung hari berjalan 0 ke 32 pada garis waktu"),
 ("prolog","tidak ada tembak-menembak","HookCard","teks/grafis",["tembak-menembak"],["Koreksi: tidak ada tembak-menembak"],"PERNYATAAN RESMI","Label baku tembak dicoret; koreksi Kapolri mengambil layar"),
 # BAB-1
 ("bab-1","Malam 7 Juli 2022","RelationMap","teks/grafis",["7 Juli 2022"],["Malam 7 Juli 2022 · Magelang"],"PERNYATAAN RESMI","Penanda waktu malam muncul di peta hubungan rombongan"),
 ("bab-1","Rombongan Irjen Ferdy Sambo bersiap pulang","RelationMap","teks/grafis",["Ferdy Sambo","Rombongan"],["Rombongan Sambo bersiap pulang"],"PERNYATAAN RESMI","Garis rute Magelang menuju Jakarta mulai menyala"),
 ("bab-1","dari Magelang ke Jakarta","RelationMap","teks/grafis",["Magelang","Jakarta"],["Rute: Magelang ke Jakarta"],"PERNYATAAN RESMI","Panah rute Magelang-Jakarta menuntaskan garisnya"),
 ("bab-1","Di antara mereka, Brigadir Nofriansyah Yosua Hutabarat","RelationMap","teks/grafis",["Nofriansyah Yosua Hutabarat"],["Brigadir Nofriansyah Yosua Hutabarat"],"PERNYATAAN RESMI","Simpul Yosua menyala di antara simpul rombongan"),
 ("bab-1","27 tahun, ajudan keluarga","RelationMap","teks/grafis",["ajudan"],["27 tahun · ajudan keluarga"],"PERNYATAAN RESMI","Label usia dan peran muncul di simpul Yosua"),
 ("bab-1","Menurut Putri Candrawathi","QuoteCard","Putri Candrawathi",["Putri Candrawathi"],["Klaim dari Putri Candrawathi","KLAIM — BELUM TERBUKTI"],"KLAIM","Foto Putri (konteks) masuk dengan bingkai kutipan berlabel klaim"),
 ("bab-1","malam itu pula Yosua melecehkannya","QuoteCard","teks/grafis",["Yosua"],["Isi klaim teks kutipan","KLAIM — BELUM TERBUKTI"],"KLAIM","Isi klaim diketik dalam kartu kutipan berlabel klaim"),
 ("bab-1","Di pengadilan, klaim itu kemudian dinyatakan tidak dapat dibuktikan","DocumentCard","teks/grafis",["Pengadilan"],["Pengadilan menilai klaim tersebut"],"PUTUSAN","Kartu putusan naik menimpa kartu klaim"),
 ("bab-1","tidak dapat dibuktikan menurut hukum","DocumentCard","teks/grafis",["hukum"],["Stempel: tidak dapat dibuktikan menurut hukum"],"PUTUSAN","Stempel tidak dapat dibuktikan menghentak kartu"),
 # BAB-2
 ("bab-2","Yosua dipanggil ke rumah dinas","FloorPlan","teks/grafis",["Yosua"],["Yosua dipanggil ke rumah dinas"],"DAKWAAN","Denah rumah dinas muncul dengan label REKONSTRUKSI"),
 ("bab-2","ke rumah dinas Sambo di Duren Tiga","FloorPlan","teks/grafis",["Sambo","Duren Tiga"],["Lokasi menurut dakwaan: Duren Tiga"],"DAKWAAN","Titik lokasi Duren Tiga menyala pada denah"),
 ("bab-2","Menurut dakwaan jaksa, Sambo memerintahkan","FloorPlan","teks/grafis",["Sambo"],["Label: MENURUT DAKWAAN"],"DAKWAAN","Cap dakwaan turun di atas denah"),
 ("bab-2","Bharada Richard Eliezer untuk menembak","FloorPlan","teks/grafis",["Richard Eliezer"],["Dakwaan: Eliezer diperintah menembak"],"DAKWAAN","Siluet penembak pada denah menyala tanpa wajah"),
 ("bab-2","Yosua tewas di ruang tamu","FloorPlan","teks/grafis",["Yosua","ruang tamu"],["Ruang tamu pada denah (REKONSTRUKSI)"],"DAKWAAN","Ruang tamu pada denah disorot; tanpa gambar tubuh"),
 ("bab-2","Untuk menutupinya, Sambo menembakkan pistol","EvidenceBoard","teks/grafis",["Sambo"],["Penembakan dinding menurut dakwaan lanjutan"],"PERNYATAAN RESMI","Papan bukti menandai titik dinding pada denah"),
 ("bab-2","pistol Yosua ke dinding","EvidenceBoard","teks/grafis",["pistol Yosua","dinding"],["Pistol Yosua ditembakkan ke dinding"],"PERNYATAAN RESMI","Titik dinding pada papan bukti menyala"),
 ("bab-2","seolah terjadi baku tembak","EvidenceBoard","teks/grafis",["baku tembak"],["Efek seolah baku tembak"],"PERNYATAAN RESMI","Label seolah baku tembak muncul di papan bukti"),
 # BAB-3
 ("bab-3","Tiga hari setelah kematian","QuoteCard","teks/grafis",["kematian"],["H+3 setelah kematian"],"PERNYATAAN RESMI","Penanda H+3 muncul pada kartu kutipan"),
 ("bab-3","polisi baru bicara kepada publik","QuoteCard","teks/grafis",["polisi","publik"],["Polisi pertama kali bicara ke publik"],"PERNYATAAN RESMI","Kutipan polisi pertama naik ke layar"),
 ("bab-3","Versi resmi itu menyebut Yosua melecehkan istri Sambo","QuoteCard","teks/grafis",["Yosua","istri Sambo"],["Versi resmi: pelecehan dan todongan pistol"],"PERNYATAAN RESMI","Kartu kutipan versi resmi berganti isi"),
 ("bab-3","menodongkan pistol kepadanya","QuoteCard","teks/grafis",["pistol"],["Versi resmi: Eliezer membalas tembakan"],"PERNYATAAN RESMI","Baris balasan tembakan ditambah pada kutipan"),
 ("bab-3","lalu Eliezer membalas tembakan","QuoteCard","teks/grafis",["Eliezer"],["Versi resmi: Eliezer membalas tembakan"],"PERNYATAAN RESMI","Baris balasan tembakan ditambah pada kutipan"),
 ("bab-3","DVR dan CCTV pos keamanan sudah diganti","EvidenceBoard","teks/grafis",["CCTV"],["CCTV pos keamanan sudah diganti"],"PUTUSAN","Papan bukti menandai slot CCTV kosong"),
 ("bab-3","pada 9 Juli — sehari setelah kejadian","EvidenceBoard","teks/grafis",["9 Juli"],["Diganti 9 Juli — sehari setelah kejadian"],"PUTUSAN","Tanggal penggantian mengunci pada papan bukti"),
 # BAB-4
 ("bab-4","Publik pun tidak percaya","Timeline","teks/grafis",["Publik"],["Publik pun tidak percaya"],"PERNYATAAN RESMI","Simpul publik pada garis waktu menyala merah"),
 ("bab-4","Presiden Joko Widodo memerintahkan","Timeline","teks/grafis",["Presiden"],["Perintah Presiden: usut tuntas"],"PERNYATAAN RESMI","Simpul perintah presiden muncul berikutnya"),
 ("bab-4","agar perkara ini diusut tuntas","Timeline","teks/grafis",["perkara","diusut tuntas"],["Perintah: usut tuntas"],"PERNYATAAN RESMI","Isi perintah usut tuntas muncul pada garis waktu"),
 ("bab-4","dibuka apa adanya","QuoteCard","teks/grafis",["dibuka apa adanya"],["Kutipan: dibuka apa adanya, dan tidak ditutup-tutupi"],"PERNYATAAN RESMI","Kutipan perintah ditampilkan besar pada kartu"),
 ("bab-4","12 Juli, Kapolri membentuk Tim Khusus","Timeline","teks/grafis",["Kapolri","Tim Khusus"],["12 Juli: Tim Khusus dibentuk"],"PERNYATAAN RESMI","Simpul 12 Juli dan Tim Khusus menyambung garis waktu"),
 ("bab-4","Enam hari kemudian, Sambo dinonaktifkan","Timeline","teks/grafis",["Sambo"],["Sambo dinonaktifkan"],"PERNYATAAN RESMI","Simpul penonaktifan Sambo muncul enam hari kemudian"),
 ("bab-4","dari jabatan Kadiv Propam","Timeline","teks/grafis",["Kadiv Propam"],["Jabatan yang ditinggalkan: Kadiv Propam"],"PERNYATAAN RESMI","Label Kadiv Propam terlepas dari simpul Sambo"),
 ("bab-4","Komnas HAM pun menyelidiki sendiri","Timeline","teks/grafis",["Komnas HAM"],["Komnas HAM pun menyelidiki sendiri"],"PERNYATAAN RESMI","Simpul Komnas HAM membuka cabang penyelidikan"),
 ("bab-4","Tekanan kini datang dari semua arah","Timeline","teks/grafis",["Tekanan"],["Tekanan dari semua arah"],"PERNYATAAN RESMI","Garis tekanan menutup bab dari banyak arah"),
 # BAB-5
 ("bab-5","makam Yosua di Jambi akhirnya dibongkar","EvidenceBoard","teks/grafis",["Yosua","Jambi"],["27 Juli: makam dibongkar di Jambi"],"PERNYATAAN RESMI","Penanda makam Jambi muncul pada papan bukti"),
 ("bab-5","Keluarga menuntut jawaban dari tubuhnya sendiri","EvidenceBoard","teks/grafis",["Keluarga"],["Keluarga menuntut jawaban"],"PERNYATAAN RESMI","Kartu tuntutan keluarga naik di samping penanda makam"),
 ("bab-5","Tim forensik gabungan hanya menemukan luka tembak","EvidenceBoard","teks/grafis",["Tim forensik"],["Forensik gabungan: hanya luka tembak"],"PERNYATAAN RESMI","Baris temuan forensik pertama mengunci pada papan"),
 ("bab-5","lima luka masuk, empat keluar","EvidenceBoard","teks/grafis",["luka masuk","luka keluar"],["5 luka masuk · 4 luka keluar"],"PERNYATAAN RESMI","Hitungan luka masuk dan keluar muncul berurutan"),
 ("bab-5","satu peluru bersarang","EvidenceBoard","teks/grafis",["peluru"],["1 peluru bersarang"],"PERNYATAAN RESMI","Penanda peluru bersarang ditambahkan terakhir"),
 ("bab-5","Tidak ada tanda penyiksaan","EvidenceBoard","teks/grafis",["penyiksaan"],["Tidak ada tanda penyiksaan"],"PERNYATAAN RESMI","Baris negatif penyiksaan dicentang pada papan"),
 ("bab-5","Jarak tembak tidak lagi dapat dipastikan","EvidenceBoard","teks/grafis",["Jarak tembak"],["Jarak tembak tidak dapat dipastikan"],"PERNYATAAN RESMI","Label jarak tembak memudar sebagai tidak pasti"),
 # BAB-6
 ("bab-6","Eliezer ditetapkan sebagai tersangka","QuoteCard","teks/grafis",["Eliezer"],["3 Agustus: Eliezer ditetapkan tersangka"],"PERNYATAAN RESMI","Kartu status Eliezer berubah menjadi tersangka"),
 ("bab-6","Tiga hari kemudian, ia mencabut keterangannya","QuoteCard","teks/grafis",["keterangannya"],["Eliezer mencabut keterangannya"],"PERNYATAAN RESMI","Kutipan lama Eliezer dicoret pada kartu"),
 ("bab-6","dan mengaku diperintah Sambo","QuoteCard","teks/grafis",["Sambo"],["Pengakuan baru: diperintah Sambo"],"PERNYATAAN RESMI","Kutipan pengakuan baru menggantikan yang dicoret"),
 ("bab-6","Pada 8 Agustus 2022","QuoteCard","teks/grafis",["8 Agustus 2022"],["8 Agustus 2022"],"PERNYATAAN RESMI","Penanda tanggal pengajuan JC muncul pada kartu"),
 ("bab-6","ia bahkan mengajukan diri sebagai justice collaborator","QuoteCard","teks/grafis",["justice collaborator"],["8 Agustus: mengajukan justice collaborator"],"PERNYATAAN RESMI","Label justice collaborator naik pada kartu"),
 ("bab-6","ke LPSK","QuoteCard","teks/grafis",["LPSK"],["Pengajuan ke LPSK"],"PERNYATAAN RESMI","Tujuan LPSK mengunci di bawah label JC"),
 ("bab-6","pada 9 Agustus 2022","QuoteCard","teks/grafis",["9 Agustus 2022"],["9 Agustus 2022"],"PERNYATAAN RESMI","Penanda tanggal pernyataan Kapolri muncul pada kartu"),
 ("bab-6","Kapolri menyatakan","QuoteCard","teks/grafis",["Kapolri"],["Kapolri menyatakan"],"PERNYATAAN RESMI","Kartu kutipan berganti ke pernyataan Kapolri"),
 ("bab-6","tidak ada tembak-menembak","QuoteCard","teks/grafis",["tembak-menembak"],["Kutipan: tidak ada tembak-menembak"],"PERNYATAAN RESMI","Isi kutipan Kapolri tampil penuh"),
 ("bab-6","Sambo resmi ditetapkan sebagai tersangka","QuoteCard","teks/grafis",["Sambo"],["Sambo resmi ditetapkan sebagai tersangka"],"PERNYATAAN RESMI","Kartu status Sambo berubah menjadi tersangka"),
 # BAB-7
 ("bab-7","Di pengadilan, Sambo membantah","VerdictTransform","teks/grafis",["Sambo","pengadilan"],["Sambo membantah di pengadilan"],"KESAKSIAN","Panel bantahan Sambo muncul di sisi kiri transformasi"),
 ("bab-7","memerintahkan pembunuhan","VerdictTransform","teks/grafis",["pembunuhan"],["Isi bantahan: tidak memerintahkan pembunuhan"],"KESAKSIAN","Isi bantahan terketik pada panel Sambo"),
 ("bab-7","Eliezer justru bersaksi sebaliknya","VerdictTransform","teks/grafis",["Eliezer"],["Eliezer justru bersaksi sebaliknya"],"KESAKSIAN","Panel kesaksian Eliezer muncul berhadapan"),
 ("bab-7","Jaksa menuntut Sambo seumur hidup","VerdictTransform","teks/grafis",["Jaksa","Sambo"],["Tuntutan jaksa: seumur hidup"],"DAKWAAN","Label tuntutan seumur hidup terkunci di panel jaksa"),
 ("bab-7","Majelis justru menjatuhkan hukuman mati","VerdictTransform","teks/grafis",["Majelis"],["Vonis majelis: hukuman mati"],"PUTUSAN","Panel vonis mengubah label tuntutan menjadi hukuman mati"),
 ("bab-7","Putri divonis 20 tahun","PhotoFocus","Putri Candrawathi",["Putri"],["Putri: 20 tahun"],"PUTUSAN","Foto Putri (konteks berlisensi) fokus dengan label vonisnya"),
 ("bab-7","Kuat 15 tahun, dan Ricky 13 tahun","VerdictTransform","teks/grafis",["Kuat","Ricky"],["Kuat 15 tahun · Ricky 13 tahun"],"PUTUSAN","Baris vonis Kuat dan Ricky ditambahkan berurutan"),
 ("bab-7","Eliezer — yang bekerja sama","VerdictTransform","teks/grafis",["Eliezer"],["Eliezer bekerja sama"],"PUTUSAN","Penanda kerja sama menyala pada baris Eliezer"),
 ("bab-7","hanya dijatuhi 1 tahun 6 bulan","VerdictTransform","teks/grafis",["1 tahun 6 bulan"],["Eliezer: 1 tahun 6 bulan"],"PUTUSAN","vonis ringan Eliezer mengunci sebagai penutup transformasi"),
 # VONIS
 ("vonis","Banding Sambo dikuatkan","DocumentCard","teks/grafis",["Banding"],["Banding Sambo dikuatkan"],"PUTUSAN","Dokumen banding terverifikasi muncul pada kartu amar"),
 ("vonis","pada 8 Agustus 2023","DocumentCard","teks/grafis",["8 Agustus 2023"],["8 Agustus 2023: putusan kasasi dibacakan"],"PUTUSAN","Dokumen kasasi MA naik menggantikan dokumen banding"),
 ("vonis","Mahkamah Agung menolak kasasi","DocumentCard","teks/grafis",["Mahkamah Agung"],["MA menolak kasasi"],"PUTUSAN","Cap menolak kasasi menghentak dokumen MA"),
 ("vonis","dan memperbaiki pidana Sambo menjadi seumur hidup","DocumentCard","teks/grafis",["Sambo","seumur hidup"],["Pidana Sambo diperbaiki: seumur hidup"],"PUTUSAN","Baris pidana Sambo berubah dari mati menjadi seumur hidup"),
 ("vonis","Putri dan Kuat masing-masing 10 tahun","DocumentCard","teks/grafis",["Putri","Kuat"],["Putri 10 tahun · Kuat 10 tahun"],"PUTUSAN","Baris vonis kasasi Putri dan Kuat ditambahkan"),
 ("vonis","Ricky 8 tahun","DocumentCard","teks/grafis",["Ricky"],["Ricky: 8 tahun"],"PUTUSAN","Baris vonis Ricky mengunci di bawahnya"),
 ("vonis","Eliezer tetap 1 tahun 6 bulan","DocumentCard","teks/grafis",["Eliezer"],["Eliezer tetap 1 tahun 6 bulan"],"PUTUSAN","Baris Eliezer tidak berubah dan disorot tetap"),
 ("vonis","dan sejak 4 Agustus 2023","DocumentCard","teks/grafis",["4 Agustus 2023"],["Sejak 4 Agustus 2023"],"PERNYATAAN RESMI","Tanggal mulai cuti bersyarat muncul pada baris Eliezer"),
 ("vonis","menjalani cuti bersyarat","DocumentCard","teks/grafis",["cuti bersyarat"],["Menjalani cuti bersyarat"],"PERNYATAAN RESMI","Label cuti bersyarat mengunci pada baris Eliezer"),
 # SESUDAHNYA
 ("sesudahnya","Enam mantan anak buah Sambo diadili","VictimTribute","teks/grafis",["Sambo","enam mantan anak buah"],["Enam eks anak buah diadili terpisah"],"PUTUSAN","Papan perkara terpisah obstruction muncul di bawah tribute"),
 ("sesudahnya","karena merintangi penyidikan","VictimTribute","teks/grafis",["penyidikan"],["Dalil perkara terpisah: merintangi penyidikan"],"PUTUSAN","Label merintangi penyidikan mengunci pada papan"),
 ("sesudahnya","Sambo juga terbukti melakukan obstruction","VictimTribute","teks/grafis",["Sambo","obstruction"],["Sambo terbukti obstruction di perkara utama"],"PUTUSAN","Baris obstruction Sambo ditambahkan pada papan perkara"),
 ("sesudahnya","22 Februari 2023, sidang etik","VictimTribute","teks/grafis",["sidang etik"],["22 Feb 2023: sidang etik Eliezer"],"PERNYATAAN RESMI","Kartu sidang etik muncul di bawah papan perkara"),
 ("sesudahnya","mempertahankan Eliezer sebagai polisi","VictimTribute","teks/grafis",["Eliezer","polisi"],["Eliezer dipertahankan sebagai polisi"],"PERNYATAAN RESMI","Hasil sidang etik menempel pada kartu Eliezer"),
 ("sesudahnya","sanksi demosi satu tahun","VictimTribute","teks/grafis",["demosi"],["Demosi satu tahun"],"PERNYATAAN RESMI","Label demosi satu tahun menempel pada kartu etik"),
 ("sesudahnya","Namanya Nofriansyah Yosua Hutabarat, 27 tahun","VictimTribute","teks/grafis",["Nofriansyah Yosua Hutabarat"],["Nofriansyah Yosua Hutabarat · 27 tahun"],"PERNYATAAN RESMI","Nama korban tampil besar sebagai penutup fokus korban"),
 ("sesudahnya","Putusan kasasi berkekuatan hukum tetap","VictimTribute","teks/grafis",["Putusan kasasi"],["Putusan kasasi berkekuatan hukum tetap"],"PUTUSAN","Label berkekuatan hukum tetap muncul di bawah nama korban"),
 ("sesudahnya","sejak 8 Agustus 2023","VictimTribute","teks/grafis",["8 Agustus 2023"],["Berlaku sejak 8 Agustus 2023"],"PUTUSAN","Cap inkrah terakhir turun dengan tanggal 8 Agu 2023"),
]

def norm(s):
    return re.sub(r'[^a-z0-9]', '', s.lower())

# timeline absolut: prefix jumlah chapterDurationMs
prefix = {}
acc = 0
for c in timing['chapters']:
    prefix[c['id']] = acc
    acc += c['chapterDurationMs']
total_ms = acc

def anchor_start_ms(ch, anchor):
    # stream offsets per word
    words = ch['words']
    stream = ''
    spans = []
    for w in words:
        n = norm(w['text'])
        spans.append((len(stream), len(stream)+len(n), w['startMs']))
        stream += n
    na = norm(anchor)
    idx = stream.find(na)
    if idx < 0:
        return None
    for a, b, ms in spans:
        if a <= idx < b and b > a:
            return ms
    return spans[-1][2]

shots = []
# kelompokkan per bab untuk hitung durasi
from collections import OrderedDict
grouped = OrderedDict()
for item in SPEC:
    grouped.setdefault(item[0], []).append(item)

warnings = []
for ch_id, items in grouped.items():
    ch = chapters[ch_id]
    starts = []
    for (cid, anchor, template, asset, subjects, reveals, legal, motion) in items:
        ms = anchor_start_ms(ch, anchor)
        if ms is None:
            warnings.append(f'ANCHOR NOT FOUND {ch_id}: {anchor}')
            ms = 0
        starts.append(ms)
    for i, (cid, anchor, template, asset, subjects, reveals, legal, motion) in enumerate(items):
        start_rel = starts[i]
        if i + 1 < len(items):
            end_rel = starts[i+1]
        else:
            end_rel = ch['durationMs'] + ch['pauseAfterMs']
        dur = end_rel - start_rel
        if dur > 4000:
            warnings.append(f'DURASI >4s {ch_id} "{anchor}" = {dur}ms')
        if dur <= 0:
            warnings.append(f'DURASI <=0 {ch_id} "{anchor}" = {dur}ms')
        shots.append({
            'id': f"s{len(shots)+1:02d}",
            'chapterId': ch_id,
            'template': template,
            'anchor': anchor,
            'anchorStartMs': prefix[ch_id] + start_rel,
            'anchorStartInChapterMs': start_rel,
            'durationMs': dur,
            'startAbsMs': prefix[ch_id] + start_rel,
            'endAbsMs': prefix[ch_id] + end_rel,
            'asset': asset,
            'subjects': subjects,
            'reveals': reveals,
            'revealAtMs': prefix[ch_id] + start_rel,
            'legalStatus': legal,
            'motion': motion,
        })

doc = {
    'slug': timing['slug'],
    'version': 'shots-1.0',
    'note': 'Tahap 2 PROMPT-PRODUKSI-KRIMINAL. Anchor = frasa persis naskah; waktu dari data/timing.json (suara senja). Urutan bab mengikuti urutan array chapters.json. Total VO 192,63 dtk melewati 180 atas keputusan user (prioritas sinkronisasi).',
    'timingSource': 'data/timing.json',
    'totalDurationMs': total_ms,
    'shots': shots,
}
with open('data/shots.json', 'w', encoding='utf-8') as f:
    json.dump(doc, f, ensure_ascii=False, indent=2)
    f.write('\n')

print(f'shots: {len(shots)}')
for w in warnings:
    print('WARN:', w)
print('--- tabel ringkas ---')
for s in shots:
    print(f"{s['id']} {s['chapterId']:<11} {s['anchorStartInChapterMs']:>6}ms dur={s['durationMs']:>5}ms {s['template']:<18} {s['legalStatus']:<16} {s['anchor'][:60]}")
