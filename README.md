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

### Phase 3 selesai — Project Initialization

Fondasi Android menggunakan Expo SDK 58, React Native, TypeScript, dan Expo Router. Pemeriksaan dependensi, TypeScript, lint, dan 20 pemeriksaan Expo Doctor lulus. Ikon template Expo dipakai sementara hingga pemilik proyek menyiapkan logo di Figma.

Pemilik proyek mengonfirmasi kedua pengujian melalui Expo Go di Redmi Note 11 dan melaporkan bahwa keduanya berjalan tanpa error. Versi Android dan Expo Go belum diketahui.

| Pengujian | Hasil | Pengamatan |
|---|---|---|
| Android First Launch Test | Lulus | Teks **Jurnal Btw** muncul saat aplikasi pertama dibuka. |
| Reload Test | Lulus | Teks **Jurnal Btw** tetap tampil setelah memilih **Reload**. |

### Uji awal dengan Expo Go Android

Gunakan Node.js 24 LTS dan npm 11. Pastikan Expo Go di HP mendukung SDK 58. Pilih Android dan SDK 58 di [halaman resmi Expo Go](https://expo.dev/go?device=true&platform=android&sdkVersion=58).

1. Buka terminal PowerShell di root `jurnal-btw`. Setelah clone atau saat menyiapkan ulang dependensi, jalankan `npm.cmd ci`.
2. Hubungkan komputer dan HP ke jaringan Wi-Fi yang sama.
3. Jalankan `npm.cmd start` dan biarkan terminal terbuka.
4. Buka Expo Go di Android, pilih **Scan QR code**, lalu pindai kode QR di terminal.
5. Pastikan teks **Jurnal Btw** tampil di tengah layar. Pilih **Reload** di menu pengembang Expo Go dan pastikan teks muncul kembali. Catat versi Android, versi Expo Go, serta hasil uji.
6. Tekan `Ctrl+C` di terminal untuk menghentikan Metro.

Jika QR terbaca tetapi aplikasi gagal terhubung, periksa apakah Wi-Fi mengizinkan komunikasi antarperangkat dan akses Node.js di firewall jaringan privat. Untuk memulai ulang dengan cache Metro baru, jalankan `npm.cmd start -- --clear`.

Periksa fondasi dari root proyek dengan PowerShell.

```powershell
npm.cmd run typecheck
npm.cmd run lint
npx.cmd expo install --check
npx.cmd expo-doctor
```

## English

Jurnal Btw is an offline-first Android personal life management app combining recurring routine checklists, dated journal entries and an expense-only Financial Tracker with day, week, month and year summaries. It uses an on-device database, local profile, local reminders, Indonesian/English UI, light/dark themes and local backup/restore. The project owner will create the logo in Figma. The GitHub repository is public. Keep private device data out of Git. APK distribution is intended without requiring Play Store publication, with a zero additional cost target.

### Phase 3 complete — Project Initialization

The project owner confirmed that both the Android First Launch Test and the Reload Test passed in Expo Go on a Redmi Note 11. **Jurnal Btw** appeared on first launch and after Reload. The owner reported no errors. The Android and Expo Go versions are unknown.

### Android quick start

Use Node.js 24 LTS, npm 11 and Expo Go for SDK 58. From the project root, run `npm ci` after cloning, then `npm start`. Connect both devices to the same Wi-Fi network, scan the QR code in Expo Go, and verify that **Jurnal Btw** appears on launch and after a reload. The app icon is a temporary Expo asset.

## Technology stack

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
