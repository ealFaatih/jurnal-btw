# Development Roadmap — Jurnal Btw

| Phase | Pekerjaan | Syarat selesai |
|---|---|---|
| 1 | Environment Setup | VS Code/Codex, Node/NPM, Git/GitHub, Expo Go, EAS tersedia (dilaporkan selesai). |
| 2 | Project Planning | Delapan dokumen konsisten dan usulan teknis Jurnal Btw disetujui. |
| 3 | Project Initialization **(selesai)** | Baseline perencanaan tersedia di Git lokal dan GitHub Public. Fondasi Expo, TypeScript dan Expo Router mempertahankan dokumentasi. Pemeriksaan paket dan kedua uji Expo Go Android lulus. |
| 4 | UI/UX Development **(selesai)** | Phase 4.1 hingga 4.5 selesai. Pemilik proyek mengonfirmasi hasil pengujian Android dan menyetujui penutupan Phase 4. |
| 5 | Database Implementation **(berjalan)** | SQLite services, migration, penyimpanan profil dan pengaturan termasuk pemulihan preferensi bahasa dan tema setelah restart, constraints dan test. |
| 6 | Daily Routine Management | CRUD, recurring harian/hari tertentu, checklist/history, rollover dan idempotence. |
| 7 | Journal & Idea Notes | CRUD catatan, tanggal kejadian dan timestamp pencatatan. |
| 8 | Streak & Statistics | Daily/activity streak, progress, longest/current, calendar history. |
| 9 | Financial Tracker | CRUD expense/categories, laporan empat periode, grafik dan tes boundary/totals. |
| 10 | Privacy, Notifications & Backup | Local reminders, permission handling, backup/restore seluruh modul; App Lock opsional jika disetujui. |
| 11 | Testing & Debugging | Evaluasi ulang [risiko dependensi](TASKS.md#risiko-tersisa), regresi, offline/restart, migrasi, tanggal, nominal, dua bahasa/tema, restore, pengingat lokal dan uji perangkat. |
| 12 | Build APK | Ulangi audit keamanan pada lockfile kandidat rilis sebelum build APK. Gunakan EAS preview APK bila kuota gratis tersedia atau build Android lokal. Instal dan uji upgrade di HP. Bagikan APK setelah verifikasi. |

## Workflow setiap milestone
Diskusi kebutuhan → persetujuan → implementasi kecil oleh Codex → test → review diff & rahasia → update TASKS/CHANGELOG → commit deskriptif → push setelah persetujuan. Jangan lanjut fase tanpa verifikasi. Jangan force push.

Gunakan Expo Go untuk iterasi awal; native feature tertentu harus diuji melalui development build/standalone APK. Pastikan versi paket kompatibel saat setup. Target biaya tambahan Rp0; cek kuota EAS dan konfigurasi saat build, jangan beralih paket berbayar tanpa izin. Local Android build adalah fallback yang tetap menggunakan stack yang sama.

## Phase 4.1 — Design System & Navigation (selesai)

Commit `Initialize Expo project` (`4aee8dc`) menjadi baseline Phase 4.1. TypeScript, lint, dependensi, kompatibilitas SDK dan Expo Doctor lulus. Pengguna mengonfirmasi 8/8 uji Expo Go di Redmi Note 11 lulus, mencakup kelima tab, indikator aktif, Back Android, Reload, tema terang, tema gelap, ukuran teks dan rotasi layar. [Rincian uji perangkat](TASKS.md#uji-perangkat)

## Phase 4.2 — Light & Dark Mode (selesai)

Baseline `Add design system and navigation` (`441fb9b`). Pengguna dapat memilih Mode Terang, Mode Gelap atau Ikuti Sistem melalui Pengaturan → Tampilan. Pilihan berlaku selama sesi. Phase 5 akan menyimpan preferensi melalui SQLite.

Pengguna mengonfirmasi **10/10 uji Expo Go pada Redmi Note 11 lulus** dan menyetujui commit serta push. Pemeriksaan lokal TypeScript, lint, dependensi dan kompatibilitas SDK lulus. Expo Doctor lulus 20/20 pemeriksaan. [Rincian pengujian tema](TASKS.md#uji-tema-android)

## Phase 4.3 — Bilingual Localization (selesai)

Baseline `Implement light and dark themes` (`c0f4290`). Kedua kamus tersedia secara offline melalui Pengaturan → Bahasa Aplikasi. Tema tetap aktif saat bahasa berubah. Helper tanggal dan rupiah siap digunakan oleh layar fitur. Penyimpanan permanen preferensi bahasa dan tema melalui SQLite dijadwalkan pada Phase 5.

Pemeriksaan lokal dan simulasi navigasi lulus. Pemilik proyek mengonfirmasi [12/12 pengujian Android lulus](TASKS.md#uji-bahasa-android) melalui Expo Go pada Redmi Note 11.

## Phase 4.4 — Onboarding & Local Profile UI (selesai)

Baseline `Add bilingual localization` (`5d27e82`). Onboarding, sapaan Hari ini dan penyuntingan nama di Pengaturan memakai satu profil sesi. Pemeriksaan lokal lulus. Pemilik proyek mengonfirmasi [seluruh pengujian Android lulus](TASKS.md#uji-profil-android) melalui Expo Go pada Redmi Note 11 dan menyetujui commit serta push.

Reload penuh memulai sesi baru. Penyimpanan permanen profil, bahasa dan tema melalui SQLite dijadwalkan pada Phase 5.

## Phase 4.5 — Main Application Screens (selesai)

Baseline `Add onboarding and profile interface` (`6be9fc1`). Kelima tab memakai komponen dan tema bersama. Empat layar data menyediakan tampilan kosong dan contoh fiktif terisolasi untuk menguji tata letak. Pengaturan mencakup notifikasi, cadangan, pemulihan dan informasi aplikasi. Pemilik proyek mengonfirmasi [pengujian Phase 4.5](TASKS.md#uji-layar-utama-android) berjalan lancar melalui Expo Go pada Redmi Note 11. Tombol tambah dan penyimpanan data fitur masih dinonaktifkan sesuai rancangan.

Pemilik proyek menyetujui penutupan Phase 4.5 dan Phase 4 — UI/UX Development, commit serta push. Penyimpanan permanen profil, bahasa dan tema melalui SQLite dijadwalkan pada Phase 5.

Logika rutinitas, jurnal, statistik, dan pengeluaran mengikuti jadwal Phase 6–9.

## Phase 5.1 — SQLite Database Foundation (selesai)

Baseline `Build main application screens` (`959aa30`). [Skema v1](DATABASE.md#skema-v1) mencakup delapan tabel lokal kosong. Pemeriksaan lokal mencakup migrasi atomik, integritas, rollback, pembukaan ulang dan regresi Phase 4. Pengguna mengonfirmasi [uji Expo Go pada Redmi Note 11](TASKS.md#uji-sqlite-android) berjalan lancar dan menyetujui penutupan Phase 5.1.

## Phase 5.2 — Database Access Layer & Local Profile Persistence (selesai)

Baseline `Update vulnerable dependencies` (`1a7f587`). Profil lokal tersimpan di SQLite setelah onboarding dan saat nama diedit di Pengaturan. Pengguna mengonfirmasi [12/12 pengujian Android lulus](TASKS.md#uji-profil-tersimpan-di-android) melalui Expo Go pada Redmi Note 11 dan menyetujui penutupan Phase 5.2. Penyimpanan preferensi bahasa dan tema dijadwalkan pada tahap berikutnya.

## Persiapan rilis

Pemilik proyek akan membuat logo sendiri menggunakan Figma. Package ID, signing key, dan strategi update perlu ditetapkan sebelum rilis. Simpan signing key di luar repository publik.
