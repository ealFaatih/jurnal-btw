# UI/UX Design — Jurnal Btw
Minimalist & Modern

## Identitas visual
| Token | Value | Penggunaan |
|---|---|---|
| Primary | #1B6B93 | Tombol utama, dashboard, navigasi aktif light mode |
| Accent | #A2FF86 | Progress, checklist selesai, streak, highlight |
| Light background | #F5F7FA | Latar terang |
| Light surface | #FFFFFF | Kartu |
| Dark background | #12181D | Latar gelap |
| Dark surface | #202A32 | Kartu |
| Text on accent | #16321C | Teks di atas hijau terang |
| Text on primary | #FFFFFF | Teks di atas biru |

Pemilik proyek akan membuat logo sendiri menggunakan Figma. Uji keterbacaan, ukuran target sentuh, dan label panjang dalam bahasa Indonesia dan Inggris pada perangkat Android.

### Penerapan Phase 4.1

Gunakan token di `src/theme.ts`. Tema mengikuti pengaturan Android. Bilah navigasi memakai warna surface. Ikon aktif tampil di atas warna accent dengan label tebal. Label aktif menggunakan primary di tema terang dan accent di tema gelap.

| Token | Light | Dark |
|---|---|---|
| Teks utama | #163042 | #F2F7FA |
| Teks sekunder dan tab inaktif | #526575 | #B7C8D4 |
| Garis pemisah | #DAE3EB | #354654 |

Skala spacing terdiri dari 4, 8, 16, 24, 32 dan 48 dp. Radius tersedia dalam ukuran 8, 16, 24 dp dan bentuk kapsul. Tipografi memakai font sistem dengan ukuran dasar 32 sp untuk judul, 19 sp untuk nama aplikasi, 16 sp untuk isi dan 12 sp untuk label tab. Ikon garis dan ilustrasi memakai SVG lokal. Font dan ikon ini merupakan pilihan awal untuk uji perangkat.

## Navigasi
Pertahankan lima bottom tabs agar tidak terlalu ramai:
| Tab ID | Indonesia | English | Isi |
|---|---|---|---|
| today | Hari ini | Today | Tanggal, checklist, progress, streak, kelola rutinitas, shortcut jurnal/pengeluaran |
| journal | Jurnal | Journal | Daftar entri berdasarkan tanggal, tambah/edit/hapus |
| finance | Keuangan | Finance | Ringkasan pengeluaran, grafik, kategori, transaksi dan filter periode |
| insights | Statistik | Statistics | Streak harian/per aktivitas, progress dan akses kalender histori |
| settings | Pengaturan | Settings | Nama, tema, bahasa, pengingat, backup/restore |

Calendar History tersedia melalui Statistics dan pintasan tanggal Today. Tab Finance khusus mencatat dan merangkum pengeluaran.

Pada Phase 4.1, `today` menggunakan rute awal `/` di `src/app/index.tsx`. Tab lain memakai rute sesuai ID, termasuk `/insights` untuk Statistics. Setiap layar memakai `TabScreen` dengan judul dan deskripsi dari `src/i18n/tabs.ts`. Bahasa utama perangkat memilih label id atau en dengan fallback en. Layar mengikuti safe area dan menyediakan scroll ketika ruang terbatas.

## Flow utama
- Onboarding: nama lokal, pilihan bahasa/tema → Today. Jelaskan bahwa data berada di perangkat.
- Rutinitas: Today → Manage → Create/Edit → pilih Daily atau weekdays → reminder opsional → Save. Arsip meminta konfirmasi, jelaskan histori akan tetap ada.
- Jurnal: Journal → Add → pilih tanggal kejadian, kategori, judul, isi → Save. Daftar dikelompokkan menurut tanggal kejadian, tampilkan tanggal/jam pencatatan terpisah; tampilan detail menunjukkan perubahan terakhir.
- Keuangan: Finance → Add Expense → nominal IDR, tanggal, kategori, keterangan → Save. Gunakan keyboard angka dengan format rupiah yang jelas; validasi sebelum simpan. Detail transaksi memungkinkan edit/hapus dengan konfirmasi. Pengguna bisa mengelola kategori.
- Ringkasan keuangan: filter Hari/Pekan/Bulan/Tahun, tombol sebelumnya/berikutnya atau date picker, tampilkan rentang aktif; total pengeluaran, rincian kategori dan riwayat mengikuti filter yang sama. Periode kosong: Rp0 dan pesan belum ada transaksi.
- Backup: Settings → Export/Import → pilih file lokal → validasi dan ringkasan → konfirmasi sebelum mengganti data. Tampilkan risiko file plaintext.

## State dan localization
Gunakan translation keys id/en untuk label, tanggal, validasi, pesan sukses/error dan empty state. User content tidak diterjemahkan. Format IDR tanpa pecahan berdasarkan locale; data tersimpan angka, bukan string berformat. Simpan language/theme lokal. Tampilkan loading, empty, error dan retry yang relevan; jangan tampilkan data simulasi sebagai riwayat nyata. Jaga konsistensi layout, spacing, safe area dan scroll. Semua aksi harus berfungsi saat sudah diimplementasikan.
