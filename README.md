# Jurnal Btw

**Target release v1.0.0**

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

### Phase 4.2 selesai — Light & Dark Mode

Buka **Pengaturan → Tampilan**. Pilihan langsung berlaku di semua tab, termasuk teks, latar, ikon, ilustrasi, navigasi, dan status bar.

| Pilihan | Perilaku |
|---|---|
| Mode Terang | Aplikasi selalu memakai tema terang selama pilihan ini aktif. |
| Mode Gelap | Aplikasi selalu memakai tema gelap selama pilihan ini aktif. |
| Ikuti Sistem | Pilihan awal. Tema mengikuti perubahan tampilan perangkat. |

Pilihan berlaku selama sesi berjalan, termasuk saat berpindah tab dan memutar layar. Setelah Reload penuh atau aplikasi dimulai ulang, tema kembali ke **Ikuti Sistem**. Penyimpanan permanen preferensi tema melalui SQLite dijadwalkan pada Phase 5.

Pemilik proyek mengonfirmasi **10/10 pengujian lulus** melalui Expo Go pada Redmi Note 11. Pengujian mencakup ketiga pilihan tema, konsistensi di lima tab, ikon, ilustrasi dan status bar, Back Android, ukuran teks, rotasi dan safe area, akses ke seluruh pilihan, serta reset setelah Reload. Pengguna tidak melaporkan bug. [Rincian hasil uji](docs/TASKS.md#uji-tema-android)

### Phase 4.1 selesai — Design System & Navigation

Jurnal Btw membuka tab **Hari ini** saat dijalankan dari root proyek. Tab aktif memakai penanda hijau dan label tebal. Bahasa utama perangkat menentukan label Indonesia atau Inggris, dengan bahasa Inggris sebagai cadangan.

| Indonesia | English | Rute |
|---|---|---|
| Hari ini | Today | `/` |
| Jurnal | Journal | `/journal` |
| Keuangan | Finance | `/finance` |
| Statistik | Statistics | `/insights` |
| Pengaturan | Settings | `/settings` |

Pemilik proyek mengonfirmasi **8 dari 8 pengujian lulus** melalui Expo Go pada Redmi Note 11.

| Pengujian | Hasil |
|---|---|
| Navigasi kelima tab | Lulus |
| Indikator tab aktif | Lulus |
| Tombol Back Android | Lulus |
| Reload | Lulus |
| Light Mode | Lulus |
| Dark Mode | Lulus |
| Ukuran teks | Lulus |
| Rotasi layar | Lulus |

### Phase 3 selesai — Project Initialization

Fondasi Android menggunakan Expo SDK 58, React Native, TypeScript, dan Expo Router. Pemeriksaan dependensi, TypeScript, lint, dan 20 pemeriksaan Expo Doctor lulus. Ikon template Expo dipakai sementara hingga pemilik proyek menyiapkan logo di Figma.

Pemilik proyek mengonfirmasi kedua pengujian melalui Expo Go di Redmi Note 11 dan melaporkan bahwa keduanya berjalan tanpa error. Versi Android dan Expo Go belum diketahui.

| Pengujian | Hasil | Pengamatan |
|---|---|---|
| Android First Launch Test | Lulus | Teks **Jurnal Btw** muncul saat aplikasi pertama dibuka. |
| Reload Test | Lulus | Teks **Jurnal Btw** tetap tampil setelah memilih **Reload**. |

### Cara mengulang uji tema di Expo Go Android

Gunakan Node.js 24 LTS dan npm 11. Pastikan Expo Go di HP mendukung SDK 58. Pilih Android dan SDK 58 di [halaman resmi Expo Go](https://expo.dev/go?device=true&platform=android&sdkVersion=58).

1. Buka terminal PowerShell di root `jurnal-btw`. Setelah clone atau saat menyiapkan ulang dependensi, jalankan `npm.cmd ci`.
2. Hubungkan komputer dan HP ke jaringan Wi-Fi yang sama.
3. Jalankan `npm.cmd start` dan biarkan terminal terbuka.
4. Buka Expo Go di Android, pilih **Scan QR code**, lalu pindai kode QR di terminal.
5. Buka **Pengaturan → Tampilan**. Pastikan **Ikuti Sistem** terpilih. Ubah tema Android dari terang ke gelap dan kembali ke terang. Periksa perubahan tampilan aplikasi setelah kembali dari pengaturan Android.
6. Pilih **Mode Gelap** saat HP bertema terang. Periksa kelima tab, tombol Back, indikator aktif, teks, latar, ikon, ilustrasi, dan keterbacaan jam serta ikon status bar. Ubah tema HP ke gelap lalu terang. Aplikasi harus tetap gelap.
7. Pilih **Mode Terang**. Ubah tema HP ke gelap. Pastikan aplikasi tetap terang saat berpindah tab, memutar layar, dan memperbesar teks. Pastikan ketiga pilihan bisa dijangkau dengan scroll dan hanya satu yang terpilih.
8. Pilih **Ikuti Sistem**. Aplikasi harus langsung mengikuti tema gelap HP. Ganti Android ke terang dan pastikan aplikasi ikut berubah.
9. Pilih **Mode Gelap** saat Android terang. Jalankan **Reload** penuh dari Expo Go. Buka Pengaturan dan pastikan **Ikuti Sistem** aktif kembali dengan tampilan terang.
10. Catat model HP, versi Android dan Expo Go jika tersedia, serta hasil tiap langkah. Tekan `Ctrl+C` di terminal untuk menghentikan Metro.

Jika QR terbaca tetapi aplikasi gagal terhubung, periksa apakah Wi-Fi mengizinkan komunikasi antarperangkat dan akses Node.js di firewall jaringan privat. Untuk memulai ulang dengan cache Metro baru, jalankan `npm.cmd start -- --clear`.

Periksa fondasi dari root proyek dengan PowerShell.

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd ls --all
npx.cmd expo install --check
npx.cmd --yes expo-doctor@1.21.9
```

## English

Jurnal Btw is an offline-first Android personal life management app combining recurring routine checklists, dated journal entries and an expense-only Financial Tracker with day, week, month and year summaries. It uses an on-device database, local profile, local reminders, Indonesian/English UI, light/dark themes and local backup/restore. The project owner will create the logo in Figma. The GitHub repository is public. Keep private device data out of Git. APK distribution is intended without requiring Play Store publication, with a zero additional cost target.

### Phase 4.2 complete — Light & Dark Mode

Open **Settings → Appearance**. **System Default** follows the device theme. **Light Mode** and **Dark Mode** override it across all five tabs, the navigation bar, illustrations and status bar. The choice lasts for the current session. A full reload or restart restores **System Default**. Phase 5 will add persistent theme preferences through SQLite.

The project owner confirmed **10/10 tests passed** in Expo Go on a Redmi Note 11 and reported no bugs. The tests covered the three modes, consistency across five tabs, icons and illustrations, status bar, Android Back, text sizing, rotation and safe areas, access to all choices, and the reset after Reload. [Device test results](CHANGELOG.md#phase-42-android-device-tests)

### Phase 4.1 complete — Design System & Navigation

Today is the initial screen. A green indicator and bold label mark the selected tab. The device's primary language selects Indonesian or English, with English as the fallback.

The project owner confirmed that all eight checks passed in Expo Go on a Redmi Note 11. The tests covered navigation across all five tabs, the active tab indicator, Android Back, Reload, Light Mode, Dark Mode, text size and screen rotation.

### Phase 3 complete — Project Initialization

The project owner confirmed that both the Android First Launch Test and the Reload Test passed in Expo Go on a Redmi Note 11. **Jurnal Btw** appeared on first launch and after Reload. The owner reported no errors. The Android and Expo Go versions are unknown.

### Android quick start

Use Node.js 24 LTS, npm 11 and Expo Go for SDK 58. From the project root, run `npm ci` after cloning, then `npm start`. Connect both devices to the same Wi-Fi network and scan the QR code in Expo Go. Test all three appearance options against Android theme changes, check all five tabs, Android Back, large text and rotation, then reload to verify the session reset. The app icon is a temporary Expo asset.

## Technology stack

The Android foundation uses React Native, Expo, TypeScript and Expo Router. Expo System UI supports Android appearance changes, Expo Localization reads the device locale, and React Native SVG renders local illustrations and icons.

The planned feature stack includes Expo SQLite, Expo Notifications, i18next, Expo File System, Expo Document Picker and Expo Sharing. Development uses Git, GitHub, Codex, VS Code, Markdown and Expo Go. Use a development build where needed. EAS Build depends on free quota availability, with local Android builds as the fallback.

## Documentation / Dokumentasi

- [AGENTS.md](AGENTS.md) — Codex workflow and guardrails
- [PRD.md](docs/PRD.md) — kebutuhan dan acceptance criteria
- [ROADMAP.md](docs/ROADMAP.md) — fase pengembangan
- [DESIGN.md](docs/DESIGN.md) — rancangan UI/UX
- [DATABASE.md](docs/DATABASE.md) — rancangan data dan business logic
- [TASKS.md](docs/TASKS.md) — checklist dan status
- [CHANGELOG.md](CHANGELOG.md) — project history

## Privacy and licensing
No mandatory cloud account, backend, domain or hosting. Public source visibility does not grant access to local records. A name profile is not authentication. Backups may contain sensitive plaintext data. A source license has not been selected; do not add one without approval.
