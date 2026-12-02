# Catatan Revisi 8 — Fokus tantangan dan keterbacaan

## Perubahan pada versi ini
- Menghilangkan Taksonomi Bloom dan KKO dari tampilan pemain.
- Menghilangkan catatan sumber/validasi dari tampilan tantangan pemain.
- Menyederhanakan label progres tantangan.
- Merapikan hierarki visual area tantangan, kartu jawaban, dan area interaksi.
- Memperkuat kontras elemen tantangan, input, placeholder, dan pilihan pada mode gelap.
- Memperjelas petunjuk di editor tantangan agar berfokus pada konten yang benar-benar dimainkan siswa.
- Mempertahankan dokumen rancangan lencana terbaru di folder `reference/`.

## Catatan penting
Versi ini adalah revisi antarmuka lokal, belum merupakan integrasi Supabase/online. Bank tantangan tetap memerlukan penyuntingan isi per butir dan validasi guru Bahasa Sunda. Baris bank yang masih berupa arahan produksi (misalnya audio/naskah yang belum tersedia atau rubrik umum) tidak boleh dianggap sebagai soal final. Jangan mengaktifkan aktivitas rekaman sebagai penilaian otomatis; aplikasi hanya dapat menyimpan/memutar rekaman latihan tanpa penilaian pelafalan otomatis.

## Revisi 8.1 — Aktivitas Teka-teki Silang
- Menambahkan mode TTS dengan cerita/studi kasus, timer yang baru berjalan setelah tombol Mulai, nomor petunjuk yang dapat dipilih, isian huruf per kotak, dan pemeriksaan jawaban.
- Menambahkan pengaturan TTS pada editor tantangan: cerita, durasi, serta daftar jawaban dan petunjuk dengan format `JAWABAN | Petunjuk`.
- TTS aktif ketika minimal dua baris petunjuk disimpan pada tantangan tersebut.
- Papan saat ini menggunakan baris mendatar bernomor (belum membentuk persilangan antarjawaban otomatis); tata letak silang-interlocking dan kurasi materi Level 32 masih tahap lanjutan.
