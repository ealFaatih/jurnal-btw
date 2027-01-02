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

Setelah onboarding, `today` menggunakan rute awal `/` di `src/app/index.tsx`. Tab lain memakai rute sesuai ID, termasuk `/insights` untuk Statistics. Komponen `Screen` mengatur safe area dan scroll untuk lima tab. Empat tab pertama memakai `TabScreen`. Settings menampilkan profil lokal, bahasa dan tema.

### Phase 4.3 — Bahasa Aplikasi

Buka Pengaturan → Bahasa Aplikasi (Settings → Application Language). Gunakan grup radio `PreferenceGroup` dengan pilihan **Bahasa Indonesia** dan **English**. Pertahankan nama asli kedua bahasa agar mudah ditemukan. Letakkan grup ini di atas Tampilan, gunakan target sentuh minimal 64 dp dan izinkan teks panjang membungkus.

- Saat sesi dimulai, baca bahasa utama perangkat dari `expo-localization`. Gunakan `id` untuk Indonesia, `en` untuk Inggris, dan `en` jika bahasa utama kosong atau belum didukung.
- Gunakan key yang sama di `src/i18n/id.ts` dan `src/i18n/en.ts`. i18next memuat kedua kamus dari bundle lokal. `useTranslation()` memperbarui judul, deskripsi, label tab, grup radio, pilihan tema dan label aksesibilitas langsung saat bahasa berubah.
- Pertahankan rute, pilihan tema aktif, nama Jurnal Btw dari konfigurasi dan teks yang ditulis pengguna. Pilihan bahasa manual berlaku selama sesi. Reload penuh membaca kembali bahasa perangkat.
- Untuk teks besar, gunakan susunan vertikal di header Pengaturan serta layar utama saat ruang horizontal terbatas. Sediakan scroll dan label tab lengkap untuk pembaca layar.
- `useFormatters()` mengikuti bahasa terpilih. Tanggal kalender `2024-02-29` tampil sebagai **29 Februari 2024** atau **February 29, 2024**. Timestamp memakai zona waktu perangkat. Nominal uji `125000` tampil sebagai **Rp125.000** atau **IDR 125,000**, tanpa pecahan. Nilai ini hanya contoh format.

### Phase 4.4 — Onboarding dan Profil Lokal

- Saat profil kosong, tampilkan nama aplikasi, ilustrasi kalender, penjelasan penyimpanan nama di perangkat, kolom nama, pilihan bahasa dan tampilan, serta tombol **Mulai / Get Started**. Gunakan safe area di empat sisi dan scroll hingga tombol terakhir.
- Gunakan `ProfileForm` untuk pembuatan dan penyuntingan. Pangkas spasi tepi, pertahankan spasi di tengah dan tolak nama kosong. Batas awal yang dipilih untuk uji adalah 40 code point Unicode. Tampilkan pesan validasi sesuai bahasa aktif dan arahkan fokus ke kolom nama jika input salah.
- Setelah profil dibuat, tampilkan lima tab dengan Hari ini sebagai tujuan pertama. Pertahankan ejaan nama panggilan dalam sapaan. Tombol Back dari tab lain kembali ke Hari ini.
- Pengaturan → Profil Lokal memakai tombol **Simpan nama / Save name**. Setelah penyimpanan berhasil, tampilkan konfirmasi dan perbarui sapaan Hari ini.

### Phase 4.5 — Lima layar utama

- `TabScreen` memakai judul tab dan tombol **Lihat contoh** khusus mode pengembangan. Setiap tab data mulai kosong dan memiliki pilihan contoh sendiri. Saat mode contoh aktif, tampilkan label **Contoh fiktif** dan keterangan penyimpanan di atas halaman serta label di setiap kartu. Sumber contoh tetap berada di `src/preview/samples.ts`.
- Hari ini menampilkan sapaan dan tanggal HP. Kartu progres biru memakai cincin hijau untuk contoh. Tampilkan tanda pisah saat target atau riwayat belum tersedia. **Kelola rutinitas** membuka jadwal baca-saja.
- Jurnal mengelompokkan catatan menurut tanggal kejadian. Setiap baris menampilkan kategori, judul dan waktu pencatatan lokal. Gunakan `Disclosure` untuk membuka isi di bawah judul.
- Keuangan menampilkan satu periode aktif dan satuan IDR bulat. Filter hari, pekan Senin–Minggu, bulan dan tahun mengubah seluruh bagian laporan. Batang kategori disertai nama dan nominal. Periode kosong menampilkan Rp0 serta penjelasan pada grafik dan daftar.
- Statistik menampilkan streak harian dan per kegiatan, nilai saat ini dan terpanjang, persentase tujuh hari, serta kalender mulai Senin. Simbol dan label mendampingi warna. Pada ruang sempit atau skala teks besar, tampilkan tanggal dan status sebagai daftar.
- Pengaturan mempertahankan formulir profil serta pilihan bahasa dan tema. Tampilkan pengingat, pencadangan dan pemulihan dengan status **Belum tersedia**. Bagian informasi memakai identitas dari konfigurasi aplikasi.
- `Panel`, `Row`, `Meter`, `Disclosure` dan `Planned` menyatukan tampilan dan status aksesibilitas. Semua aksi yang memerlukan data permanen berstatus nonaktif. Diagram dilengkapi nilai teks.

### Phase 5.2 — Pemulihan profil

- Tunggu hasil pembacaan SQLite sebelum menampilkan onboarding atau tab. Jika gagal, tampilkan pesan pemuatan profil dan tombol **Coba lagi** untuk gangguan sementara.
- Saat menyimpan, tampilkan **Menyimpan… / Saving…** dan nonaktifkan kolom nama serta tombol kirim. Jika gagal, pertahankan isian dan sapaan terakhir, lalu tawarkan **Coba lagi / Try again**.
- Aplikasi memulihkan nama saat dibuka ulang. Pilihan bahasa dan tampilan berlaku selama sesi.

## Flow utama
- Onboarding: nama lokal, pilihan bahasa/tema → Today. Jelaskan bahwa data berada di perangkat.
- Rutinitas: Today → Manage → Create/Edit → pilih Daily atau weekdays → reminder opsional → Save. Arsip meminta konfirmasi, jelaskan histori akan tetap ada.
- Jurnal: Journal → Add → pilih tanggal kejadian, kategori, judul, isi → Save. Daftar dikelompokkan menurut tanggal kejadian, tampilkan tanggal/jam pencatatan terpisah; tampilan detail menunjukkan perubahan terakhir.
- Keuangan: Finance → Add Expense → nominal IDR, tanggal, kategori, keterangan → Save. Gunakan keyboard angka dengan format rupiah yang jelas; validasi sebelum simpan. Detail transaksi memungkinkan edit/hapus dengan konfirmasi. Pengguna bisa mengelola kategori.
- Ringkasan keuangan: filter Hari/Pekan/Bulan/Tahun, tombol sebelumnya/berikutnya atau date picker, tampilkan rentang aktif; total pengeluaran, rincian kategori dan riwayat mengikuti filter yang sama. Periode kosong: Rp0 dan pesan belum ada transaksi.
- Backup: Settings → Export/Import → pilih file lokal → validasi dan ringkasan → konfirmasi sebelum mengganti data. Tampilkan risiko file plaintext.

## State dan localization
Gunakan translation keys id/en untuk label, tanggal, validasi, pesan sukses/error dan empty state. User content tidak diterjemahkan. Format IDR tanpa pecahan berdasarkan locale; data tersimpan angka, bukan string berformat. Simpan language/theme lokal. Tampilkan loading, empty, error dan retry yang relevan; jangan tampilkan data simulasi sebagai riwayat nyata. Jaga konsistensi layout, spacing, safe area dan scroll. Semua aksi harus berfungsi saat sudah diimplementasikan.
