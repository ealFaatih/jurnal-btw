# Product Requirements Document — Jurnal Btw
Target v1.0.0

**Tahapan FR-01.** Phase 5.2 menghubungkan onboarding dan penyuntingan nama ke SQLite. Aplikasi memulihkan profil sebelum menentukan layar awal. Hanya profil kosong yang membuka onboarding. Sapaan berubah setelah penulisan berhasil. Pengguna mengonfirmasi profil bertahan setelah Reload dan restart di Redmi Note 11. Bahasa dan tema berlaku selama sesi.

## 1. Tujuan dan batasan
Aplikasi Android untuk mengelola kegiatan rutin, jurnal pribadi, dan pengeluaran. Penggunaan offline-first dengan profil nama lokal, tanpa login akun online, server, hosting atau domain. APK dapat dibagikan langsung kepada teman; instalasi terpisah memiliki data independen. Repository GitHub Public hanya menyimpan source code, dokumentasi, dan data uji fiktif. Target biaya tambahan Rp0; tidak ada publikasi Play Store wajib.

## 2. Kebutuhan fungsional

| ID | Fitur | Acceptance criteria |
|---|---|---|
| FR-01 | Local Profile | Nama pengguna dapat diisi saat pertama buka dan diedit; data bertahan setelah restart. |
| FR-02 | Daily Checklist | Tanggal dan daftar kegiatan terjadwal tampil; centang/batal centang tersimpan. |
| FR-03 | Routine CRUD | Tambah, lihat, edit, arsipkan/hapus dari jadwal; histori tetap utuh. |
| FR-04 | Recurring | Harian atau pilihan hari dalam pekan; tanggal terlewat dipulihkan dari versi jadwal yang berlaku; tidak ada duplikat. |
| FR-05 | Personal Journal | CRUD beberapa entri per tanggal, judul, isi, tanggal kejadian, waktu pencatatan dan waktu edit. |
| FR-06 | Idea Notes | Ide, pengalaman, kejadian atau catatan pribadi dapat dibedakan melalui kategori jurnal. |
| FR-07 | Daily Streak | Current/longest streak berasal dari hari terjadwal yang seluruh checklist-nya selesai. |
| FR-08 | Activity Streak | Current/longest streak per aktivitas berdasarkan kejadian terjadwal; hari tanpa jadwal netral. |
| FR-09 | Progress Tracker | Tampilkan jumlah selesai/total dan persentase; hari kosong tidak dianggap sukses otomatis. |
| FR-10 | Calendar History | Pilih tanggal untuk melihat checklist dan jurnal historis. |
| FR-11 | Bilingual | Semua label sistem, validasi dan tanggal mengikuti pilihan Indonesia/English; teks pengguna tidak diterjemahkan otomatis. |
| FR-12 | Light & Dark Mode | Tema dapat diubah dan tersimpan; #1B6B93 dan #A2FF86 menjadi warna merek. |
| FR-13 | Local Notifications | Pengingat waktu kegiatan terjadwal; bisa dimatikan; penolakan izin tidak memblokir aplikasi. |
| FR-14 | Backup & Restore | Ekspor/impor semua data pengguna ke file lokal JSON berversi, validasi sebelum konfirmasi dan restore atomik. |
| FR-15 | App Lock | Opsional, di luar lingkup wajib sampai pengguna menyetujuinya. |
| FR-16 | Financial Tracker | CRUD transaksi pengeluaran: nominal, tanggal, kategori, keterangan; transaksi tersimpan offline. |
| FR-17 | Expense Categories | Kategori pengeluaran dapat dikelola; kategori historis tidak hilang saat diarsipkan. |
| FR-18 | Expense Reports | Total dan riwayat dapat difilter harian, pekanan, bulanan, tahunan, termasuk periode lampau; ringkasan dan grafik kategori konsisten dengan transaksi. |

FR-01–14 dan FR-16–18 direncanakan untuk v1.0.0. FR-15 opsional. Financial Tracker khusus pengeluaran. Pemasukan, saldo, budgeting, target tabungan, integrasi bank, sinkronisasi cloud, multi-akun dan pembayaran adalah di luar lingkup.

**Tahapan FR-11.** Phase 4.3 memakai kamus lokal Bahasa Indonesia dan English. Sesi baru mengikuti bahasa utama perangkat dengan cadangan bahasa Inggris. Pilihan di Pengaturan langsung memperbarui lima tab, deskripsi, label aksesibilitas dan menu tampilan. Nama Jurnal Btw dan isi yang ditulis pengguna tetap asli. Preferensi bahasa berlaku selama sesi. Pemulihan pilihan bahasa dan tema melalui SQLite dijadwalkan pada Phase 5.

**Tahapan FR-12.** Pada Phase 4.2, pengguna memilih Mode Terang, Mode Gelap atau Ikuti Sistem. Pilihan awal Ikuti Sistem merespons perubahan tema perangkat. Pilihan manual tetap berlaku selama sesi. Phase 5 mencakup penyimpanan dan pemulihan preferensi melalui SQLite untuk memenuhi kriteria aplikasi setelah restart.

## 3. Aturan bisnis
- Checklist dihasilkan sesuai tanggal lokal perangkat. Satu aktivitas maksimal satu occurrence per tanggal.
- Perubahan template tidak menulis ulang checklist historis. Edit atau arsip berlaku mulai esok dan template baru boleh mulai hari ini. Occurrence yang terlewat dibuat sesuai versi jadwal yang berlaku dengan status belum selesai.
- Hari ini belum dianggap gagal sebelum berganti tanggal. Hari tanpa jadwal tidak menambah atau memutus streak.
- Tanggal kejadian jurnal dapat dipilih, berbeda dari timestamp pencatatan otomatis. Pengeditan tidak mengubah timestamp pencatatan.
- Simpan nominal pengeluaran sebagai bilangan bulat rupiah (IDR) positif. Pengguna dapat memilih tanggal transaksi. Rekap mengikuti tanggal transaksi dengan pekan Senin–Minggu serta bulan dan tahun kalender.
- Grafik dan total menggunakan data transaksi yang sama serta diperbarui saat transaksi diedit/dihapus.
- Backup mencakup profil, preferensi, rutinitas/versi, checklist, jurnal, kategori dan pengeluaran. File plaintext sensitif; tampilkan peringatan dan konfirmasi penggantian data.

## 4. Non-functional requirements
Offline setelah aplikasi terpasang; ringan dan responsif pada Android; UI minimalis modern dengan kontras dan aksesibilitas baik; penulisan basis data aman, tahan restart, migrasi menjaga data, dan tidak ada duplikasi jadwal. Tidak mengirim data pengguna ke layanan eksternal. Gunakan parameterized SQL; jangan melakukan operasi destruktif tanpa konfirmasi. Semua tahap implementasi diuji dan dicatat di GitHub. Target biaya tambahan Rp0 bukan jaminan kuota layanan build selalu gratis.

## 5. Keputusan yang belum final
Pemilik proyek akan membuat logo sendiri menggunakan Figma. Font, ikon, package ID, lisensi source, dan izin edit manual checklist historis belum ditetapkan. Backup lokal menggunakan JSON tanpa enkripsi sesuai rancangan yang disetujui. Setiap perubahan lingkup memerlukan persetujuan.
