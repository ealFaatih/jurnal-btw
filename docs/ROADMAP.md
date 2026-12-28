# Development Roadmap — Jurnal Btw
Revision 3

| Phase | Pekerjaan | Syarat selesai |
|---|---|---|
| 1 | Environment Setup | VS Code/Codex, Node/NPM, Git/GitHub, Expo Go, EAS tersedia (dilaporkan selesai). |
| 2 | Project Planning | Delapan dokumen konsisten dan usulan teknis Revision 3 disetujui. |
| 3 | Project Initialization **(selesai)** | Baseline perencanaan tersedia di Git lokal dan GitHub Public. Fondasi Expo, TypeScript dan Expo Router mempertahankan dokumentasi. Pemeriksaan paket dan kedua uji Expo Go Android lulus. |
| 4 | UI/UX Development | Navigasi, local profile UI, theme tokens, localization, layar Today/Journal/Finance/Statistics/Settings; mock data fiktif terisolasi. |
| 5 | Database Implementation | SQLite services, migration, profile/settings persistence, constraints dan test. |
| 6 | Daily Routine Management | CRUD, recurring harian/hari tertentu, checklist/history, rollover dan idempotence. |
| 7 | Journal & Idea Notes | CRUD catatan, tanggal kejadian dan timestamp pencatatan. |
| 8 | Streak & Statistics | Daily/activity streak, progress, longest/current, calendar history. |
| 9 | Financial Tracker | CRUD expense/categories, laporan empat periode, grafik dan tes boundary/totals. |
| 10 | Privacy, Notifications & Backup | Local reminders, permission handling, backup/restore seluruh modul; App Lock opsional jika disetujui. |
| 11 | Testing & Debugging | Regression, offline/restart, migration, tanggal, money, dua bahasa/tema, restore, native reminder dan device testing. |
| 12 | Build APK | EAS preview APK bila kuota gratis tersedia atau Android local build; install dan uji upgrade di HP; rilis file hanya setelah verifikasi. |

## Workflow setiap milestone
Diskusi kebutuhan → persetujuan → implementasi kecil oleh Codex → test → review diff & rahasia → update TASKS/CHANGELOG → commit deskriptif → push setelah persetujuan. Jangan lanjut fase tanpa verifikasi. Jangan force push.

Gunakan Expo Go untuk iterasi awal; native feature tertentu harus diuji melalui development build/standalone APK. Pastikan versi paket kompatibel saat setup. Target biaya tambahan Rp0; cek kuota EAS dan konfigurasi saat build, jangan beralih paket berbayar tanpa izin. Local Android build adalah fallback yang tetap menggunakan stack yang sama.

Baseline perencanaan tersedia di branch `main` pada repository Public `ealFaatih/jurnal-btw`. Pengguna mengonfirmasi bahwa teks **Jurnal Btw** tampil saat pertama dibuka dan setelah Reload di Expo Go pada Redmi Note 11. Phase 4 siap dimulai setelah persetujuan pengguna.

Pemilik proyek akan membuat logo sendiri menggunakan Figma. Package ID, signing key, dan strategi update perlu ditetapkan sebelum rilis. Simpan signing key di luar repository publik.
