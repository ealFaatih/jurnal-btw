# Jurnal Btw

**Project Planning — Revision 3 | Target release v1.0.0**

## Bahasa Indonesia

Jurnal Btw adalah aplikasi manajemen kehidupan pribadi Android yang menggabungkan checklist kegiatan rutin, jurnal pribadi, dan pencatatan pengeluaran. Aplikasi dirancang untuk berjalan offline; data masing-masing pengguna tersimpan di perangkatnya sendiri.

- Nama aplikasi: **Jurnal Btw**
- Folder / repository: `jurnal-btw` (GitHub Public)
- Distribusi: `jurnal-btw.apk`, tanpa kewajiban publikasi Play Store
- Target biaya tambahan: Rp0
- Bahasa: Indonesia dan English; tema Light dan Dark
- Warna merek: #1B6B93 (primary), #A2FF86 (accent)
- Logo: dibuat sendiri oleh pemilik proyek menggunakan Figma

### Fitur yang direncanakan
- Daily Routine: checklist, CRUD template, jadwal harian/hari tertentu, kalender, progress, daily dan activity streak.
- Personal Journal: pengalaman, kejadian dan ide; tanggal kejadian, tanggal/jam pencatatan, riwayat.
- Financial Tracker: khusus pengeluaran, dengan kategori yang dapat dikelola, grafik distribusi kategori, serta rekap harian, pekanan (Senin–Minggu), bulanan, dan tahunan. Nominal tersimpan sebagai bilangan bulat rupiah positif.
- Profil lokal, pengingat lokal, pengaturan bahasa/tema, ekspor/impor backup lokal.

### Status dan mulai mengerjakan
Phase 3 dimulai dengan menyiapkan baseline dokumentasi di Git lokal pada branch `main`. Target repository adalah `ealFaatih/jurnal-btw` dengan visibilitas Public. Commit awal, pembuatan repository GitHub, dan push menunggu persetujuan pengguna. Inisialisasi Expo menyusul setelah baseline dan dilakukan secara terkontrol agar dokumentasi tetap utuh. Perintah setup dan build akan ditambahkan setelah konfigurasi diverifikasi.

## English

Jurnal Btw is an offline-first Android personal life management app combining recurring routine checklists, dated journal entries and an expense-only Financial Tracker with day, week, month and year summaries. It uses an on-device database, local profile, local reminders, Indonesian/English UI, light/dark themes and local backup/restore. The project owner will create the logo in Figma. The planned GitHub repository is public. Keep private device data out of Git. APK distribution is intended without requiring Play Store publication, with a zero additional cost target.

## Technology stack (unchanged)

React Native, Expo, TypeScript, Expo Router, Expo SQLite, Expo Notifications, Expo Localization, i18next, Expo File System, Expo Document Picker, Expo Sharing, EAS Build, Git, GitHub, Codex, VS Code, Markdown. Verify compatible versions during initialization; Expo Go is for initial testing, with a development build where needed. EAS free availability is not guaranteed; local Android build is the fallback.

## Documentation / Dokumentasi

- [AGENTS.md](AGENTS.md) — Codex workflow and guardrails
- [PRD.md](docs/PRD.md) — kebutuhan dan acceptance criteria
- [ROADMAP.md](docs/ROADMAP.md) — fase pengembangan
- [DESIGN.md](docs/DESIGN.md) — rancangan UI/UX
- [DATABASE.md](docs/DATABASE.md) — rancangan data dan business logic
- [TASKS.md](docs/TASKS.md) — checklist dan status
- [CHANGELOG.md](CHANGELOG.md) — revision history

## Privacy and licensing
No mandatory cloud account, backend, domain or hosting. Public source visibility does not grant access to local records. A name profile is not authentication. Backups may contain sensitive plaintext data. A source license has not been selected; do not add one without approval.
