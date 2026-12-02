# Gumbara Loka — Prototype revisi

## Struktur
- `index.html` — halaman utama, peta, permainan, profil/avatar, Paseban Juara, pengaturan, dan panel developer.
- `css/style.css` — gaya responsif, mode gelap, kontras, dan podium leaderboard.
- `js/app.js` — 50 level, progres, streak, nyawa, petunjuk harian, avatar, lencana, leaderboard, dan editor developer.
- `js/challenge-bank.js` — 250 tantangan (5 per level) yang diimpor dari workbook Bank Tantangan Level 1–50; instruksi, pilihan/kunci, jawaban teks, umpan balik, fokus materi, XP, dan catatan validasi dipakai langsung oleh permainan.
- `assets/avatars/` — 10 ilustrasi avatar siap pilih.
- `referensi-materi/` — workbook bank tantangan dan PDF sumber CP Simpay serta materi Guguritan kelas VIII.
- `map-*.jpg` — lima peta wilayah.
- `maskot-loka.png` — maskot Loka.
- `logo-gumbara-loka.png` — logo Gumbara Loka yang diambil dari ilustrasi peta yang diberikan.
- `logo-gumbara-loka.svg` — ikon buku/daun vektor lama, disimpan sebagai aset alternatif.
- `MATERI_REFERENSI.md` — ringkasan CP Fase D dan materi guguritan dari PDF yang diberikan.

## Menjalankan
1. Ekstrak ZIP.
2. Buka folder `GumbaraLoka_Prototype_5Wilayah_v5` di VS Code.
3. Jalankan `index.html` lewat Live Server atau localhost.
4. Untuk mencoba fitur pemain, buat akun melalui menu Daftar. Untuk panel developer, pilih akses developer pada halaman login.

## Perubahan pada revisi ini
- Mempertahankan peta sebagai tampilan utama dengan lima wilayah dan 50 level; tidak mengganti peta dengan kartu-kartu level.
- Mengatur level 1–15 untuk kosakata/ungkapan awal, level 16–25 untuk kosakata dengan latihan menyimak/menulis, level 26–35 untuk menyimak dan mengetik, dan level 36–50 untuk pokok materi guguritan.
- Memvariasikan kombinasi aktivitas tambahan secara acak per akun dan level, sambil mempertahankan level sebelumnya sebagai syarat membuka level berikutnya.
- Mengubah tombol pojok kiri bawah pada peta menjadi **Menu Login**.
- Menghapus studio kustomisasi avatar. Pemain kini dapat mengunggah foto profil atau memilih satu dari 10 ilustrasi avatar siap pakai. Tampilan avatar memakai pemotongan dari atas agar kepala tetap terlihat dan bagian badan terpotong di bawah.
- Menghubungkan bank tantangan XLSX ke permainan: 5 tantangan dari bank untuk tiap level, dengan pilihan ganda/kontekstual, menjodohkan, isian, dan menyimak sesuai tipe pada bank.
- Menampilkan fokus materi, ringkasan materi guguritan yang bersumber dari bahan yang diberikan, serta catatan sumber/validasi di dalam tantangan.
- Menambahkan pilihan bahasa antarmuka Indonesia/Basa Sunda; materi level dan tantangan tetap diarahkan menggunakan Basa Sunda.
- Memperbaiki keterbacaan beberapa panel pada mode gelap.
- Menambahkan satu petunjuk per hari.
- Memperluas editor developer agar dapat mengubah instruksi, pilihan jawaban, nomor kunci jawaban, jawaban teks, pasangan menjodohkan, kata untuk disusun, urutan benar, pembahasan, dan audio.
- Memperbaiki tampilan progres tanpa akun agar tidak menampilkan progres lama milik pengguna lain yang sebelumnya aktif pada browser yang sama.

## Batasan yang perlu diketahui
Versi ini masih **prototipe berbasis penyimpanan browser (localStorage)**. Akun, progres, lencana, avatar, hasil leaderboard, dan unggahan developer belum tersinkron otomatis ke perangkat lain. Membuka ZIP atau situs di HP dan laptop akan menghasilkan penyimpanan yang berbeda. Untuk sinkronisasi lintas perangkat, perlu integrasi backend/database (misalnya Supabase Auth, tabel progres, dan Storage) serta aturan keamanan yang benar.

Akun developer demo lokal awal: ID `admin`, kata sandi `LokaDev!2026`. Ganti akses demo sebelum dipakai bersama; autentikasi lokal ini bukan sistem keamanan produksi.

## Validasi materi
Materi kosakata awal merupakan draf prototipe. Materi guguritan level 36–50 disusun dari pokok bahasan yang terbaca pada PDF *Simpay Basa Sunda* yang diberikan. Sebelum digunakan untuk penelitian atau pembelajaran formal, validasikan soal, kunci jawaban, undak-usuk basa, dan tingkat kesulitan dengan guru Bahasa Sunda.


## Akses developer (prototipe lokal)
- Buka menu login, pilih **Akses khusus developer**.
- ID awal: `admin`
- Kata sandi awal: `LokaDev!2026`
- Setelah masuk, ubah kata sandi melalui panel **Kelola akun developer**.
- Peringatan: kredensial ini disimpan dan diperiksa di JavaScript browser, sehingga bukan autentikasi aman untuk produksi. Jangan gunakan di situs publik tanpa backend autentikasi.

## Catatan revisi 26 Oktober 2026
- Logo diganti menjadi PNG dengan latar transparan.
- Avatar disederhanakan menjadi foto profil atau 10 pilihan avatar siap pakai; kustomisasi per bagian dihapus.
- Kontras tulisan pada halaman lencana dan popup diperbaiki untuk mode gelap.
- Peta maintenance developer hanya membuka level bebas saat mode peta developer diaktifkan secara eksplisit; mode pemain tetap mengunci level berurutan.
- Pilihan bahasa hanya mengubah label antarmuka. Teks materi dan tantangan tetap berbahasa Sunda.


## Catatan revisi 29 Oktober 2026
- Tampilan utama tetap mengikuti gaya visual pada screenshot acuan: header, peta, panel progres, dan warna dasar tidak dirombak.
- Profil mendukung unggah foto (JPG/PNG/WebP, maksimal 5 MB; foto diperkecil di browser) atau 10 avatar. Kepala avatar tidak dipotong oleh bingkai lingkaran; badan berakhir di area bawah kartu.
- Lencana dipisahkan menjadi 7 tingkat pangkat dan lencana pencapaian. Nama pangkat: Pangumbara Dasar, Juru Basa Perunggu, Waskita Perak, Mahér Sunda Emas, Jawara Basa Epik, Wiku Pangaweruh Legenda, dan Mahaguru Sunda Mitos. Sepuluh lencana pencapaian awal meliputi Tapak Kahiji, Getol Diajar, Pangregep, Lancar Nyarita, Rarangken Kecap, Jago Tatakrama, Pangawasa Kecap, Pangarang Guguritan, Pamungkas Wewengkon, dan Legenda Gumbara. Ambang XP dan beberapa syarat pencapaian di dalam kode masih perlu disamakan dengan dokumen rancangan final.
- Penguncian level berurutan dipertahankan: pemain hanya bisa membuka level berikutnya setelah level sebelumnya diselesaikan.
- Aktivitas tantangan memiliki interaksi untuk pilihan jawaban, menjodohkan, menyusun kata, mengetik, mengelompokkan, menyimak, dan rekaman suara. Perubahan konten tantangan bisa dilakukan lewat editor developer.
- Catatan sumber: ZIP yang direvisi ini tidak memuat file spreadsheet bank tantangan ataupun dokumen Word rancangan lencana final. Karena itu, konten tantangan yang tertanam di prototipe tetap merupakan konten bawaan kode dan belum dapat diverifikasi satu per satu terhadap workbook bank tantangan. Unggah workbook/dokumen final untuk pemetaan persis tanpa menebak isi atau kunci jawabannya.


## Struktur aset Revisi 5

- `assets/branding/` — logo PNG dan SVG.
- `assets/mascot/` — maskot Loka.
- `assets/maps/` — lima peta wilayah.
- `assets/avatars/` — sepuluh avatar bawaan.
- `css/` dan `js/` — stylesheet dan logika aplikasi.
- `data/` — katalog pangkat dan lencana.
- `reference/` — dokumen sumber bank tantangan dan rancangan lencana.

Bank tantangan aplikasi di `js/challenge-bank.js` dihasilkan dari file Excel Revisi 1 yang diberikan. Isi sumber asli tetap disertakan pada tiap baris bersama alias kolom untuk kompatibilitas prototipe. Seluruh materi yang ditandai WAJIB validasi guru tetap harus diperiksa sebelum digunakan oleh peserta didik.

Katalog lencana di `data/badge-catalog.js` mengikuti ambang pangkat 0, 500, 1.500, 3.000, 5.000, 8.000, dan 12.000 XP serta daftar pencapaian dari dokumen rancangan. Beberapa pencapaian memerlukan pencatatan aktivitas yang belum seluruhnya tersedia pada prototipe; jangan menganggapnya sudah terukur otomatis.


## Pembaruan lokal (versi sebelum Supabase)
- Kamus induk Indonesia–Sunda v2.0 disimpan di `reference/01_Kamus_Induk_Indonesia_Sunda_Gumbara_Loka_v2.docx` sebagai acuan sementara; status validasinya tetap mengikuti dokumen.
- Tujuh aset gambar pangkat berada di `assets/ranks/`. Desain lencana pencapaian belum ditambahkan.
- Panel developer memiliki ringkasan pendaftaran bulanan/tahunan, pengguna aktif 30 hari, unduhan rapor HTML per siswa, dan ekspor rekap CSV.
- Semua statistik dan rapor hanya membaca akun lokal pada browser/perangkat ini. Angka tersebut tidak mewakili seluruh pengguna Gumbara Loka.
- Rapor menampilkan progres yang memang tersimpan di snapshot lokal. Nilai per butir, detail aktivitas, dan penilaian rekaman tidak dibuat-buat jika belum tersedia.
- Belum ada koneksi Supabase, sinkronisasi lintas perangkat, atau publikasi online. Integrasi tersebut dilakukan setelah versi produk diselesaikan.
