# Development Tasks — Jurnal Btw
Revision 3

Status di sini mencatat keputusan pengguna dan progres yang telah diverifikasi. Catat hasil pengujian kode setelah pengujian dijalankan.

## Phase 1–2
- [x] Environment setup (konfirmasi pengguna/screenshot; belum diuji ulang di mesin ini).
- [x] Tetapkan nama Jurnal Btw, Android APK, public repo, offline-first, target Rp0.
- [x] Tetapkan bilingual, Light/Dark, Minimalist & Modern, profil lokal, recurring, dua streak, notifikasi lokal, backup.
- [x] Revisi 8 Markdown, tambah Financial Tracker, tanggal jurnal dan brand colors.
- [x] Tinjau Revision 3 dan catat persetujuan atas seluruh usulan teknis.
- [x] Catat rencana logo. Pemilik proyek akan membuatnya sendiri menggunakan Figma.

## Phase 3 — Project Initialization (selesai)
- [x] Periksa workspace dan status Git. Workspace awal berisi delapan dokumen perencanaan.
- [x] Buat `.gitignore` awal dan inisialisasi Git lokal pada branch `main`.
- [x] Verifikasi baseline `Add initial project planning` (`2e2acf7`) di `main`, `origin/main`, dan GitHub Public `ealFaatih/jurnal-btw`.
- [x] Ekstrak template Expo SDK 58 di folder sementara, salin file secara selektif dan periksa integritas delapan dokumen.
- [x] Siapkan TypeScript, Expo Router, nama Jurnal Btw, slug `jurnal-btw` dan ikon sementara.
- [x] Perluas `.gitignore` dan uji 21 contoh jalur lokal dengan `git check-ignore`.
- [x] Periksa dependensi, TypeScript, lint, dan Expo Doctor.
- [x] Verifikasi manifest dan bundle Android melalui Metro dalam mode Expo Go.
- [x] Android First Launch Test di Redmi Note 11 melalui Expo Go. Teks **Jurnal Btw** muncul saat aplikasi pertama dibuka.
- [x] Reload Test pada perangkat yang sama. Teks **Jurnal Btw** tetap muncul setelah Reload.
- [x] Tinjau perubahan fondasi Expo dan catat persetujuan pengguna untuk commit `Initialize Expo project` serta push ke `origin/main`.

Pengguna mengonfirmasi kedua uji perangkat lulus tanpa error yang dilaporkan. Versi Android dan Expo Go belum diketahui.

## Phase 4–5

- [ ] Buat navigasi, onboarding dan screen shell; tema #1B6B93/#A2FF86; id/en.
- [ ] Implementasikan SQLite migrations, profile/settings, typed data access dan test.

## Phase 6–8
- [ ] CRUD template, recurring hari tertentu/harian, archive dengan history.
- [ ] Generate occurrence tanpa duplikat; uji skipped dates dan date rollover.
- [ ] Simpan checklist, uji restart dan perubahan jadwal.
- [ ] CRUD jurnal, kategori, tanggal kejadian, waktu dibuat/diubah.
- [ ] Daily/activity current & longest streak; progress/calendar.
- [ ] Uji hari kosong, aktivitas mingguan, today-in-progress dan reset streak.

## Phase 9: Financial Tracker
- [x] Konfirmasi Financial Tracker khusus pengeluaran, nominal IDR bulat positif, pekan Senin–Minggu, kategori yang dapat dikelola, grafik, dan navigasi.
- [ ] Implementasi expenses + expense_categories migrations dan CRUD.
- [ ] Validasi nominal integer rupiah positif dan tanggal transaksi.
- [ ] Rekap hari, pekan, bulan, tahun + navigasi periode sebelumnya/berikutnya.
- [ ] Grafik distribusi kategori dan riwayat dengan filter yang sama.
- [ ] Uji edit/hapus, kategori arsip, nominal invalid, periode kosong.
- [ ] Uji batas pekan, bulan/tahun, tahun kabisat; total kategori = total periode.

## Phase 10–12
- [ ] Notifikasi lokal, izin, penjadwalan ulang setelah perubahan.
- [ ] Export/import backup JSON seluruh data termasuk pengeluaran; validasi format/FK/versi, rollback bila gagal, konfirmasi replace.
- [ ] Uji backup round trip, file rusak, pemulihan notifikasi.
- [ ] Putuskan apakah App Lock masuk versi berikutnya; jangan implementasi otomatis.
- [ ] Lint/typecheck/tests, device smoke test dan uji offline, restart, two themes/languages, upgrade.
- [ ] Verifikasi biaya/kuota EAS, APK build profile, package ID dan signing.
- [ ] Build APK, install langsung pada Android dan verifikasi fitur.
- [ ] Update README/catatan rilis setelah berhasil; review Git commit/push.

Setiap milestone yang terverifikasi: update task, changelog, review diff, commit deskriptif, push setelah persetujuan. Catat hasil pengujian sebenarnya, termasuk yang belum dilakukan.
