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

Gunakan token di `src/theme.ts`. Bilah navigasi memakai warna surface. Ikon aktif tampil di atas warna accent dengan label tebal. Label aktif menggunakan primary di tema terang dan accent di tema gelap.

| Token | Light | Dark |
|---|---|---|
| Teks utama | #163042 | #F2F7FA |
| Teks sekunder dan tab inaktif | #526575 | #B7C8D4 |
| Garis pemisah | #DAE3EB | #354654 |
| Latar opsi tema terpilih | #E4F2FA | #203C31 |

Skala spacing terdiri dari 4, 8, 16, 24, 32 dan 48 dp. Radius tersedia dalam ukuran 8, 16, 24 dp dan bentuk kapsul. Tipografi memakai font sistem dengan ukuran dasar 32 sp untuk judul, 19 sp untuk nama aplikasi, 16 sp untuk isi dan 12 sp untuk label tab. Ikon garis dan ilustrasi memakai SVG lokal. Font dan ikon ini merupakan pilihan awal untuk uji perangkat.

### Phase 4.2 — Tampilan

Di Pengaturan, tampilkan tiga pilihan sebagai grup radio. Setiap baris memiliki ikon, label dan target sentuh dengan tinggi minimal 64 dp. Opsi aktif memiliki titik di dalam lingkaran, label tebal dan latar berbeda. Teks dapat membungkus dan layar dapat digulir. Ukuran dasar judul bagian 18 sp dan teks bantuan 14 sp.

| Pilihan | English | Nilai sesi | Perilaku |
|---|---|---|---|
| Mode Terang | Light Mode | `light` | Selalu gunakan palet terang. |
| Mode Gelap | Dark Mode | `dark` | Selalu gunakan palet gelap. |
| Ikuti Sistem | System Default | `system` | Pilihan awal. Gunakan tema perangkat terkini dengan cadangan terang. |

`AppThemeProvider` berada di atas lima tab. Tema efektif mengatur tampilan layar, ikon, ilustrasi, warna navigasi dan status bar. Ikon status bar berwarna gelap pada latar terang dan terang pada latar gelap. Pilihan di Settings menandai preferensi pengguna, termasuk ketika tema perangkat kebetulan sama dengan pilihan manual.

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

`today` menggunakan rute awal `/` di `src/app/index.tsx`. Tab lain memakai rute sesuai ID, termasuk `/insights` untuk Statistics. Komponen `Screen` mengatur safe area dan scroll untuk lima tab. Empat tab pertama memakai `TabScreen`. Settings menampilkan pilihan tema. Bahasa utama perangkat memilih label id atau en dari `src/i18n/tabs.ts` dengan fallback en.

## Flow utama
- Onboarding: nama lokal, pilihan bahasa/tema → Today. Jelaskan bahwa data berada di perangkat.
- Rutinitas: Today → Manage → Create/Edit → pilih Daily atau weekdays → reminder opsional → Save. Arsip meminta konfirmasi, jelaskan histori akan tetap ada.
- Jurnal: Journal → Add → pilih tanggal kejadian, kategori, judul, isi → Save. Daftar dikelompokkan menurut tanggal kejadian, tampilkan tanggal/jam pencatatan terpisah; tampilan detail menunjukkan perubahan terakhir.
- Keuangan: Finance → Add Expense → nominal IDR, tanggal, kategori, keterangan → Save. Gunakan keyboard angka dengan format rupiah yang jelas; validasi sebelum simpan. Detail transaksi memungkinkan edit/hapus dengan konfirmasi. Pengguna bisa mengelola kategori.
- Ringkasan keuangan: filter Hari/Pekan/Bulan/Tahun, tombol sebelumnya/berikutnya atau date picker, tampilkan rentang aktif; total pengeluaran, rincian kategori dan riwayat mengikuti filter yang sama. Periode kosong: Rp0 dan pesan belum ada transaksi.
- Backup: Settings → Export/Import → pilih file lokal → validasi dan ringkasan → konfirmasi sebelum mengganti data. Tampilkan risiko file plaintext.

## State dan localization
Gunakan translation keys id/en untuk label, tanggal, validasi, pesan sukses/error dan empty state. User content tidak diterjemahkan. Format IDR tanpa pecahan berdasarkan locale; data tersimpan angka, bukan string berformat. Simpan language/theme lokal. Tampilkan loading, empty, error dan retry yang relevan; jangan tampilkan data simulasi sebagai riwayat nyata. Jaga konsistensi layout, spacing, safe area dan scroll. Semua aksi harus berfungsi saat sudah diimplementasikan.
