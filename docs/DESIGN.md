# UI/UX Design — Jurnal Btw
Revision 3 | Minimalist & Modern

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

Gunakan theme tokens terpusat dan utamakan teks serta ikon berkontras tinggi pada kedua tema. Gunakan label atau ikon untuk memperjelas status selain warna. Uji keterbacaan, ukuran tap target, dan teks Indonesia/English yang lebih panjang. Pemilik proyek akan membuat logo sendiri menggunakan Figma. Ikon dan font belum dipilih.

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

## Flow utama
- Onboarding: nama lokal, pilihan bahasa/tema → Today. Jelaskan bahwa data berada di perangkat.
- Rutinitas: Today → Manage → Create/Edit → pilih Daily atau weekdays → reminder opsional → Save. Arsip meminta konfirmasi, jelaskan histori akan tetap ada.
- Jurnal: Journal → Add → pilih tanggal kejadian, kategori, judul, isi → Save. Daftar dikelompokkan menurut tanggal kejadian, tampilkan tanggal/jam pencatatan terpisah; tampilan detail menunjukkan perubahan terakhir.
- Keuangan: Finance → Add Expense → nominal IDR, tanggal, kategori, keterangan → Save. Gunakan keyboard angka dengan format rupiah yang jelas; validasi sebelum simpan. Detail transaksi memungkinkan edit/hapus dengan konfirmasi. Pengguna bisa mengelola kategori.
- Ringkasan keuangan: filter Hari/Pekan/Bulan/Tahun, tombol sebelumnya/berikutnya atau date picker, tampilkan rentang aktif; total pengeluaran, rincian kategori dan riwayat mengikuti filter yang sama. Periode kosong: Rp0 dan pesan belum ada transaksi.
- Backup: Settings → Export/Import → pilih file lokal → validasi dan ringkasan → konfirmasi sebelum mengganti data. Tampilkan risiko file plaintext.

## State dan localization
Gunakan translation keys id/en untuk label, tanggal, validasi, pesan sukses/error dan empty state. User content tidak diterjemahkan. Format IDR tanpa pecahan berdasarkan locale; data tersimpan angka, bukan string berformat. Simpan language/theme lokal. Tampilkan loading, empty, error dan retry yang relevan; jangan tampilkan data simulasi sebagai riwayat nyata. Jaga konsistensi layout, spacing, safe area dan scroll. Semua aksi harus berfungsi saat sudah diimplementasikan.
