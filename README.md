# Tugas Pengembangan Web Modern — UNAMA Batch 2

- **Nama** — Kayla NabilaKhansa
- **NIM** — 8040230417
- **Kelas** — 8040230417

Setiap materi memuat source dan bukti pengujian. Gunakan Node.js 24 untuk menjalankan tugas Node.js, Tailwind, dan React. Pada PowerShell yang memblokir `npm.ps1`, gunakan `npm.cmd` sebagai pengganti `npm`.

[Panduan pengumpulan mentor](https://github.com/dicky-mentor/tugas-unama-batch-2)

## Daftar Materi

1. [Profil Mahasiswa](#materi-01---profil-mahasiswa)
2. [Pendaftaran Workshop](#materi-02---pendaftaran-workshop)
3. [Kartu Profil Mentor](#materi-03---kartu-profil-mentor)
4. [Galeri Proyek Responsif](#materi-04---galeri-proyek-responsif)
5. [Katalog Kelas](#materi-05---katalog-kelas)
6. [Form Pendaftaran Terang dan Gelap](#materi-06---form-pendaftaran-terang-dan-gelap)
7. [Kasir Kantin](#materi-07---kasir-kantin)
8. [Penghitung Tiket](#materi-08---penghitung-tiket)
9. [Peminjaman Buku](#materi-09---peminjaman-buku)
10. [Pencarian Pengguna](#materi-10---pencarian-pengguna)
11. [Checklist Workshop](#materi-11---checklist-workshop)
12. [Panel Sesi Belajar](#materi-12---panel-sesi-belajar)
13. [Pengelola Tugas](#materi-13---pengelola-tugas)
14. [Buku Kontak](#materi-14---buku-kontak)

## Materi 01 - Profil Mahasiswa

Buka `materi-01/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat profil. | Satu judul utama, foto lokal dengan teks alternatif, dan tiga target belajar tampil. |
| Klik Kontak dan Portofolio. | Kontak menuju `#kontak` dan Portofolio menuju bagian portofolio pada halaman yang sama. |

[Bukti tampilan](materi-01/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-01/README.md)

## Materi 02 - Pendaftaran Workshop

Buka `materi-02/index.html` di browser. Gunakan data contoh.

| Skenario uji | Hasil aktual |
| --- | --- |
| Kirim email `kayla@`, lalu coba email valid dengan persetujuan kosong. | Kedua percobaan tertahan oleh validasi HTML. |
| Isi semua data dengan benar dan kirim. | Halaman terima kasih terbuka dengan parameter dari form GET. |
| Periksa jadwal dan putar media. | Tabel memuat tiga sesi. Audio WAV dan video WebM dapat diputar dan dijeda. |

[Bukti tampilan](materi-02/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-02/README.md)

## Materi 03 - Kartu Profil Mentor

Buka `materi-03/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Gulir bio yang berisi lima paragraf. | Area bio dapat digulir. |
| Uji pada 375 px dan tambah padding serta border kartu. | Kartu tetap di dalam layar dan label Mentor tetap di pojok. |

[Bukti tampilan](materi-03/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-03/README.md)

## Materi 04 - Galeri Proyek Responsif

Buka `materi-04/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Uji pada lebar 375, 768, dan 1280 px. | Enam kartu tampil dalam 1, 2, dan 3 kolom tanpa gulir horizontal. |
| Tekan Tab, lalu buka Detail Buku Kontak. | Fokus berada pada tautan Lihat proyek. Tautan detail membuka bagian Buku Kontak. |

[Bukti tampilan](materi-04/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-04/README.md)

## Materi 05 - Katalog Kelas

Dari `materi-05`, jalankan `npm ci` dan `npm start`, lalu buka `src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Bangun CSS dan uji katalog pada 375, 768, dan 1280 px. | Build Tailwind v4 berhasil. Enam kartu tampil dalam 1, 2, dan 3 kolom. |
| Klik Info pendaftaran. | Browser menuju `#pendaftaran`. |

[Bukti tampilan](materi-05/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-05/README.md)

## Materi 06 - Form Pendaftaran Terang dan Gelap

Dari `materi-06`, jalankan `npm ci` dan `npm start`, lalu buka `src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Tekan Tab dan ganti tema. | Fokus berada pada tombol tema. Mode gelap mengubah warna latar dan status tombol. |
| Isi email `kayla@` dan periksa pilihan React. | Email berstatus invalid dan border berubah. Opsi React (penuh) dinonaktifkan. |

[Bukti tampilan](materi-06/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-06/README.md)

## Materi 07 - Kasir Kantin

Dari `materi-07`, jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Bandingkan anggota dan nonanggota pada subtotal Rp55.000. | Anggota mendapat diskon Rp5.500 dan membayar Rp49.500. Nonanggota membayar Rp55.000. |
| Hapus susu, lalu coba jumlah kosong, nonangka, nol, negatif, dan pecahan. | Total menjadi Rp40.000 tanpa diskon. Kelima jumlah ditolak. |

[Bukti output](materi-07/bukti/output.txt) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-07/README.md)

## Materi 08 - Penghitung Tiket

Dari `materi-08`, jalankan `node tiket.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Pesan dua tiket Sesi A, lalu minta empat lagi. | Sisa Sesi A menjadi 3, sama dengan Sesi B. Pesanan empat tiket ditolak dan sisa tetap 3. |
| Jalankan demo hoisting. | Function declaration dapat dipanggil sebelum definisi. Pemanggilan ekspresi `const` sebelum inisialisasi menghasilkan `ReferenceError` yang ditangani. |

[Bukti output](materi-08/bukti/output.txt) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-08/README.md)

## Materi 09 - Peminjaman Buku

Dari `materi-09`, jalankan `node perpustakaan.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Periksa kode, durasi, dan referensi method. | `BK-001` valid, `ABC` tidak valid. Buku fisik 7 hari dan digital 3 hari. Dua instance fisik berbagi method `pinjam`. |
| Kembalikan sebelum pinjam, pinjam dua kali, kembalikan, dan pinjam kembali. | Pengembalian awal serta peminjaman ganda ditolak. Buku berhasil dipinjam kembali setelah dikembalikan. |

[Bukti output](materi-09/bukti/output.txt) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-09/README.md)

## Materi 10 - Pencarian Pengguna

Dari `materi-10`, jalankan `node pengguna.js 1` untuk simulasi fetch berhasil dengan mock lokal. Jalankan `node pengguna.js 1 --offline` untuk simulasi kegagalan jaringan.

| Skenario uji | Hasil aktual |
| --- | --- |
| Jalankan `node pengguna.js 1`. | Nama Kayla Asyilaf dan email tampil, disusul pesan Pencarian selesai. |
| Jalankan `node pengguna.js 2`. | Nama Kayla NabilaKhansa dan email contoh tampil, disusul pesan Pencarian selesai. |
| Jalankan `node pengguna.js 9999`, `node pengguna.js abc`, dan `node pengguna.js 1 --offline`. | Masing-masing menampilkan pesan 404, ID tidak valid, atau gangguan jaringan. Pesan selesai tampil pada ketiganya. |

[Bukti output](materi-10/bukti/output.txt) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-10/README.md)

## Materi 11 - Checklist Workshop

Buka `materi-11/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Kirim judul yang hanya berisi spasi. | Judul ditolak dan penghitung tetap 0. |
| Tambah dua item, ubah salah satu menjadi selesai, aktifkan kembali, lalu hapus keduanya. | Penghitung berubah 2 → 1 → 2 → 0. Tombol untuk item selesai memiliki `aria-pressed=true`. Pesan daftar kosong tampil setelah penghapusan. |

[Bukti tampilan](materi-11/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-11/README.md)

## Materi 12 - Panel Sesi Belajar

Dari `materi-12`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang ditampilkan Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat panel dan mulai timer. | Salam dan dua kartu mentor tampil. Timer mencapai 00:01 dan tombol Mulai dinonaktifkan selama berjalan. |
| Jeda, reset, lalu sembunyikan dan tampilkan timer kembali. | Jeda menahan 00:01. Reset dan penayangan ulang timer mengembalikan waktu ke 00:00. |

[Bukti tampilan](materi-12/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-12/README.md)

## Materi 13 - Pengelola Tugas

Dari `materi-13`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang ditampilkan Vite.

| Skenario uji | Hasil aktual |
| --- | --- |
| Tambah satu tugas manual dan klik Tambah 3 contoh. | Fokus kembali ke input setelah penambahan manual. Daftar berisi empat tugas. |
| Cari `DOM`, `dom`, dan `zzz`. Kosongkan pencarian lalu selesaikan satu tugas. | `DOM` dan `dom` menemukan Latihan DOM. `zzz` menampilkan pesan hasil kosong. Satu tugas berubah menjadi selesai. |

[Bukti tampilan](materi-13/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-13/README.md)

## Materi 14 - Buku Kontak

Dari `materi-14`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang ditampilkan Vite. Untuk fetch berhasil, muat ulang dengan `public/contacts.json` tersedia. Untuk fetch gagal, blokir `*/contacts.json` di DevTools melalui Network request blocking dan muat ulang. Hapus blokir lalu klik **Coba lagi**.

| Skenario uji | Hasil aktual |
| --- | --- |
| Blokir fixture, hapus blokir, lalu klik Coba lagi dengan respons diperlambat. | Pesan galat tampil. Percobaan ulang menampilkan status memuat, lalu memulihkan dua kontak awal. |
| Uji nama kosong dan email invalid. Tambah satu kontak, edit, lalu hapus semua. | Input invalid ditolak. Kontak valid masuk, ID tetap saat diedit, dan daftar kosong menampilkan pesan. |
| Ganti tema dan ulangi pemuatan dengan respons `[]`. | Tema berubah pada header dan daftar. Respons `[]` menampilkan pesan daftar kosong. |

[Bukti tampilan](materi-14/bukti/tampilan.png) · [Brief mentor](https://github.com/dicky-mentor/tugas-unama-batch-2/blob/main/materi-14/README.md)
