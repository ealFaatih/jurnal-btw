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

### Phase 5.2 — Profil lokal tersimpan (selesai)

Pemilik proyek mengonfirmasi **12/12 pengujian lulus** melalui Expo Go pada Redmi Note 11, termasuk penyimpanan offline serta pemulihan profil setelah Reload dan restart. [Hasil pengujian Android](docs/TASKS.md#uji-profil-tersimpan-di-android)

Aplikasi membaca nama dari SQLite sebelum membuka navigasi. Jika profil kosong, gunakan nama fiktif seperti `Orbit 7` untuk menguji onboarding. Setelah disimpan, nama muncul di Hari ini dan bertahan setelah Reload atau aplikasi dibuka ulang pada instalasi yang sama. Jika profil sudah ada, langsung periksa sapaan dan gunakan **Pengaturan → Profil Lokal → Simpan nama** untuk mengubahnya.

Jika penyimpanan gagal, periksa nama yang masih ada di formulir lalu tekan **Coba lagi**. Jika pemuatan gagal, coba lagi tanpa menghapus data aplikasi. Bahasa dan tema mengikuti perangkat saat sesi baru dimulai. [Checklist Expo Go Android](docs/TASKS.md#uji-profil-tersimpan-di-android)

### Audit dependensi setelah Phase 5.1

Tiga dependensi transitif diperbarui pada lockfile. Audit penuh turun dari sembilan menjadi tujuh paket terdampak, dengan lima sedang dan dua tinggi. Expo SDK 58 tetap digunakan. Pemilik proyek mengonfirmasi regresi Expo Go di Redmi Note 11 berjalan lancar setelah `npm.cmd start -- --clear`. Evaluasi ulang dijadwalkan pada Phase 11 dan sebelum build APK. [Tinjauan risiko dan mitigasi](docs/TASKS.md#verifikasi-keamanan-setelah-phase-51)

### Phase 5.1 — Fondasi SQLite (selesai)

Expo SQLite menyiapkan [delapan tabel lokal](docs/DATABASE.md#skema-v1) di `jurnal-btw.db`. Tabel baru dimulai kosong. Phase 5.2 memakai tabel `profile` untuk nama panggilan.

Pemilik proyek mengonfirmasi pengujian Phase 5.1 melalui Expo Go pada Redmi Note 11 berjalan lancar secara keseluruhan. Pengguna melaporkan hasil secara umum tanpa rincian per langkah.

Untuk menguji ulang, jalankan `npm.cmd start` lalu pindai QR dengan Expo Go untuk Android SDK 58. Gunakan nama fiktif, periksa kelima tab, lakukan Reload dan buka ulang proyek. [Panduan uji SQLite](docs/TASKS.md#uji-sqlite-android) mencakup penanganan error. Jangan menghapus data aplikasi jika inisialisasi gagal.

### Phase 4.5 — Lima layar utama (selesai)

**Phase 4 — UI/UX Development selesai.** Pemilik proyek mengonfirmasi bahwa pengujian Phase 4.5 secara keseluruhan berjalan lancar melalui Expo Go pada Redmi Note 11. Tombol tambah dan penyimpanan data fitur masih dinonaktifkan sesuai lingkup fase ini. [Catatan pengujian perangkat](docs/TASKS.md#uji-layar-utama-android)

Setelah onboarding, Hari ini menampilkan sapaan dan tanggal lokal. Jurnal, Keuangan, dan Statistik dimulai dengan tampilan kosong. Pengaturan tetap mengelola profil lokal, bahasa, dan tampilan. Bagian Tentang aplikasi membaca nama dan versi dari `app.json`.

Di Expo Go dalam mode pengembangan, tekan **Lihat contoh** pada salah satu dari empat tab data. Label **Contoh fiktif** menandai data rekaan pada tab tersebut. Tanggal acuan contoh adalah `2026-02-22`. Tanggal di bawah sapaan tetap mengikuti HP. Tekan **Tutup contoh** untuk kembali ke tampilan kosong. Setiap tab memiliki pilihan sendiri.

Gunakan **Kelola rutinitas** untuk melihat rancangan jadwal dan buka detail catatan contoh di Jurnal. Empat filter Keuangan mengubah rentang, total IDR, grafik kategori, dan daftar pengeluaran secara bersamaan. Kalender Statistik memakai daftar tanggal jika ruang sempit atau teks besar.

Checklist contoh hanya bisa dibaca. Kontrol berlabel **Belum tersedia** dinonaktifkan. Penyimpanan permanen bahasa dan tema melalui SQLite dijadwalkan pada Phase 5. [Checklist pengujian Android](docs/TASKS.md#uji-layar-utama-android)

### Phase 4.4 — Onboarding dan Profil Lokal (selesai)

Pemilik proyek mengonfirmasi seluruh pengujian melalui Expo Go pada Redmi Note 11 lulus tanpa kendala. Pengujian mencakup validasi nama, onboarding, bahasa dan tema, sapaan, edit profil, Back, keyboard, scroll, rotasi, safe area, ukuran teks, TalkBack dan Reload. [Hasil uji Android](docs/TASKS.md#uji-profil-android)

Pengguna baru memulai onboarding dengan layar selamat datang. Pilih bahasa dan tampilan, isi nama panggilan, lalu tekan **Mulai** untuk membuka **Hari ini**. Aplikasi memangkas spasi di kedua ujung nama dan menerima 1–40 karakter Unicode. Ubah sapaan melalui **Pengaturan → Profil Lokal → Simpan nama**.

Reload penuh memulihkan nama dari SQLite, membaca ulang bahasa HP dan mengembalikan tema ke **Ikuti Sistem**. Gunakan data fiktif untuk uji perangkat.

### Phase 4.3 — Bahasa aplikasi (selesai)

Buka **Pengaturan → Bahasa Aplikasi** atau **Settings → Application Language**, lalu pilih **Bahasa Indonesia** atau **English**. Judul, deskripsi, navigasi, pengaturan tema, dan label aksesibilitas langsung mengikuti pilihan baru. Tab aktif dan tema tetap terjaga.

Saat sesi dimulai, Jurnal Btw membaca bahasa utama perangkat. Kamus Indonesia (`id`) dan Inggris (`en`) tersedia secara offline. Bahasa Inggris menjadi cadangan jika bahasa perangkat belum didukung atau tidak tersedia. Pilihan manual berlaku selama sesi. Setelah Reload penuh, aplikasi membaca kembali bahasa perangkat. Phase 5 mencakup penyimpanan preferensi bahasa dan tema melalui SQLite.

Nama **Jurnal Btw** dan teks pengguna tetap dalam bentuk asli.

Pemilik proyek mengonfirmasi **12/12 pengujian lulus** melalui Expo Go pada Redmi Note 11. Bahasa berubah langsung di kelima tab, termasuk saat offline setelah aplikasi dimuat. Reload kembali mengikuti bahasa dan tema HP. [Rincian hasil uji](docs/TASKS.md#uji-bahasa-android)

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

Setelah profil dibuat, tab pertama adalah **Hari ini**. Tab aktif memakai penanda hijau dan label tebal.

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

### Uji Phase 4.5 dengan Expo Go Android

Ikuti langkah koneksi Expo Go di bawah. Setelah membuat profil fiktif `Orbit 7`, uji [setiap layar](docs/TASKS.md#uji-layar-utama-android) dalam kondisi kosong dan contoh. Periksa keempat periode Keuangan, buka dan tutup detail Jurnal, lalu periksa kalender dengan ukuran teks besar. Catat hasil, model HP, serta versi Android dan Expo Go jika tersedia.

### Uji Phase 4.4 dengan Expo Go Android

Gunakan Node.js 24 LTS dan npm 11. Pastikan Expo Go di HP mendukung SDK 58. Pilih Android dan SDK 58 di [halaman resmi Expo Go](https://expo.dev/go?device=true&platform=android&sdkVersion=58).

1. Buka terminal PowerShell di root `jurnal-btw`. Setelah clone atau saat menyiapkan ulang dependensi, jalankan `npm.cmd ci`.
2. Hubungkan komputer dan HP ke jaringan Wi-Fi yang sama.
3. Jalankan `npm.cmd start` dan biarkan terminal terbuka.
4. Buka Expo Go di Android, pilih **Scan QR code**, lalu pindai kode QR di terminal.
5. Jika sudah memiliki profil, lanjut ke langkah 6. Untuk profil baru, pastikan onboarding mengikuti bahasa dan tema HP. Coba nama kosong, spasi saja dan 41 huruf. Pastikan validasi tampil. Ketik nama fiktif `  Orbit 7  `. Ganti bahasa dan tampilan sebelum menekan **Mulai / Get Started**. Periksa sapaan **Orbit 7** di Hari ini dan pastikan Back tidak membuka onboarding.
6. Buka Pengaturan → Profil Lokal. Coba simpan spasi saja dan periksa bahwa nama di Hari ini masih sama. Simpan `X-42`, lalu periksa perubahan sapaan. Uji juga tombol selesai di keyboard. [Checklist Android](docs/TASKS.md#uji-profil-android)
7. Kunjungi kelima tab dalam kedua bahasa. Cocokkan judul dengan tabel rute di atas. Periksa deskripsi, indikator aktif dan nama **Jurnal Btw**. Tekan Back Android dari tab lain untuk kembali ke Hari ini / Today.
8. Pilih Mode Gelap lalu ganti bahasa. Cek indikator tema, ikon, ilustrasi dan label pilihan. Ulangi dengan Mode Terang dan Ikuti Sistem. Ubah tema HP untuk memeriksa respons Ikuti Sistem.
9. Perbesar ukuran teks dan putar HP ke posisi mendatar lalu tegak. Periksa label panjang, safe area dan scroll sampai pilihan terakhir. Dengan TalkBack, periksa nama tab, judul grup dan status radio yang dipilih dalam kedua bahasa.
10. Setelah aplikasi terbuka, putuskan jaringan sebentar lalu ganti bahasa. Sambungkan kembali sebelum Reload penuh di Expo Go. Periksa sapaan dengan nama terakhir yang berhasil disimpan. Bahasa awal harus kembali mengikuti perangkat dan tema kembali ke Ikuti Sistem. Jika memungkinkan, pilih bahasa HP selain Indonesia atau Inggris dan lakukan Reload untuk menguji fallback English.
11. Catat model HP, versi Android dan Expo Go jika tersedia, serta hasil setiap langkah. Kembalikan pengaturan HP yang diubah untuk pengujian. Tekan `Ctrl+C` di terminal untuk menghentikan Metro.

Jika QR terbaca tetapi aplikasi gagal terhubung, periksa apakah Wi-Fi mengizinkan komunikasi antarperangkat dan akses Node.js di firewall jaringan privat. Untuk memulai ulang dengan cache Metro baru, jalankan `npm.cmd start -- --clear`.

Periksa fondasi dari root proyek dengan PowerShell.

```powershell
npm.cmd run typecheck
npm.cmd run lint
node --test --test-reporter=spec tests/*.test.mjs
npm.cmd ls --all
npx.cmd expo install --check
npx.cmd --yes expo-doctor@1.21.9
```

## English

Jurnal Btw is an offline-first Android personal life management app combining recurring routine checklists, dated journal entries and an expense-only Financial Tracker with day, week, month and year summaries. It uses an on-device database, local profile, local reminders, Indonesian/English UI, light/dark themes and local backup/restore. The project owner will create the logo in Figma. The GitHub repository is public. Keep private device data out of Git. APK distribution is intended without requiring Play Store publication, with a zero additional cost target.

### Phase 5.2 — Local profile persistence (complete)

The owner confirmed **12/12 tests passed** in Expo Go on a Redmi Note 11, including offline saving and profile recovery after reload and restart. [Android results](CHANGELOG.md#phase-52-android-device-tests)

Startup reads the local profile before showing the tabs. First-time users choose a name during onboarding. Returning users see their saved greeting and can edit the name in **Settings → Local Profile**. SQLite keeps the latest successful save across reloads and restarts on the same installation. A failed save keeps the draft available for **Try again**. Language and theme choices apply to the current session.

### Dependency review after Phase 5.1

Three transitive lockfile updates reduced the full audit count from nine to seven affected packages. Both audits report five moderate and two high findings. The project uses Expo SDK 58. The owner confirmed that Expo Go regression testing on a Redmi Note 11 went smoothly after `npm.cmd start -- --clear`. Security reviews are scheduled for Phase 11 and again before the APK build. [Risk assessment and mitigations in Indonesian](docs/TASKS.md#verifikasi-keamanan-setelah-phase-51)

### Phase 5.1 — SQLite Database Foundation (complete)

Expo SQLite opens `jurnal-btw.db` and validates the eight-table schema before onboarding. New databases start empty. Phase 5.2 stores the display name in the profile table. Run `npm start`, scan the QR code in Expo Go, use a fictional name, check the tabs, reload and reopen the project. Keep app data intact if startup fails.

Run `node --test --test-reporter=spec tests/*.test.mjs` on Node.js 24. The database tests run the migration against real SQLite through a Node adapter in memory and in a temporary file. The project owner reported that Phase 5.1 testing went smoothly overall in Expo Go on a Redmi Note 11. The report covers the test session as a whole.

### Phase 4.5 — Main Application Screens (complete)

**Phase 4 — UI/UX Development is complete.** The project owner reported that Phase 4.5 testing went smoothly overall in Expo Go on a Redmi Note 11. Add controls and persistent record storage remain unavailable by design. [Android test summary](CHANGELOG.md#phase-45-android-device-tests)

Today shows the personal greeting and local date. All four data tabs start empty. In an Expo Go development session, tap **Show sample** on each tab to inspect labeled **Fictional sample** cards anchored to `2026-02-22`. Tap **Hide sample** to return to the empty view. The switch is local to each tab and hidden in production.

Explore the read-only routine schedule, expand journal entries, change the four expense periods, and inspect the activity chart and calendar. Actions labeled **Unavailable** are disabled. Settings keeps profile, language and appearance controls active and shows the app version. Language and theme persistence is scheduled for a later step in Phase 5. [Android checklist](docs/TASKS.md#uji-layar-utama-android)

### Phase 4.4 — Onboarding and Local Profile (complete)

The project owner confirmed that all checks passed in Expo Go on a Redmi Note 11 and reported no issues. Tests covered name validation, onboarding, language and theme selection, greetings, profile edits, Android Back, keyboard, scrolling, rotation, safe areas, text sizing, TalkBack and Reload. [Device test results](CHANGELOG.md#phase-44-android-device-tests)

Create a profile by choosing your language and appearance and entering a display name. **Get Started** opens Today with a personal greeting. Names accept 1–40 Unicode code points after trimming. Edit the name in **Settings → Local Profile → Save name**. Use fictional data for testing.

A full reload reads the saved name from SQLite and restores the device language and system theme.

### Phase 4.3 — Bilingual localization (complete)

Open **Settings → Application Language** and select **Bahasa Indonesia** or **English**. Tab titles, accessibility labels, descriptions and appearance options update immediately. The active tab and theme stay selected. Both dictionaries ship with the app. Each session starts in the device's primary language, with English as the fallback. A full reload starts a new session. Phase 5 will persist language and theme preferences through SQLite. The name **Jurnal Btw** and user content keep their original wording.

The project owner confirmed **12/12 checks passed** in Expo Go on a Redmi Note 11. All five tabs switched languages immediately, including offline after loading. Reload restored the device language and system theme. [Device test results](CHANGELOG.md#phase-43-android-device-tests)

### Phase 4.2 complete — Light & Dark Mode

Open **Settings → Appearance**. **System Default** follows the device theme. **Light Mode** and **Dark Mode** override it across all five tabs, the navigation bar, illustrations and status bar. The choice lasts for the current session. A full reload or restart restores **System Default**. Phase 5 will add persistent theme preferences through SQLite.

The project owner confirmed **10/10 tests passed** in Expo Go on a Redmi Note 11 and reported no bugs. The tests covered the three modes, consistency across five tabs, icons and illustrations, status bar, Android Back, text sizing, rotation and safe areas, access to all choices, and the reset after Reload. [Device test results](CHANGELOG.md#phase-42-android-device-tests)

### Phase 4.1 complete — Design System & Navigation

Today opens after onboarding. A green indicator and bold label mark the selected tab.

The project owner confirmed that all eight checks passed in Expo Go on a Redmi Note 11. The tests covered navigation across all five tabs, the active tab indicator, Android Back, Reload, Light Mode, Dark Mode, text size and screen rotation.

### Phase 3 complete — Project Initialization

The project owner confirmed that both the Android First Launch Test and the Reload Test passed in Expo Go on a Redmi Note 11. **Jurnal Btw** appeared on first launch and after Reload. The owner reported no errors. The Android and Expo Go versions are unknown.

### Android quick start

Use Node.js 24 LTS, npm 11 and Expo Go for SDK 58. From the project root, run `npm ci` after cloning, then `npm start`. Connect both devices to the same Wi-Fi network and scan the QR code in Expo Go. For a new profile, complete onboarding with a fictional name, edit it in Settings, then check all five tabs in both languages, TalkBack labels, Android Back, large text, rotation and all three appearance modes. Change the language offline after launch, reconnect, then reload to check the saved greeting and device defaults. The app icon is a temporary Expo asset.

## Technology stack

The Android foundation uses React Native, Expo, TypeScript and Expo Router. Expo System UI supports Android appearance changes, Expo Localization reads the device locale, and React Native SVG renders local illustrations and icons. i18next and react-i18next use bundled [Indonesian](src/i18n/id.ts) and [English](src/i18n/en.ts) translations.

Use `useTranslation()` for system copy and `useFormatters()` from `src/i18n` for dates and integer IDR amounts. A calendar date (`YYYY-MM-DD`) keeps its day across time zones. A JavaScript `Date` represents an instant displayed in the device time zone. Run `node --test tests/localization.test.mjs` with Node.js 24 to check fallback, dictionary keys and formatting.

Expo SQLite provides local storage. The planned feature stack includes Expo Notifications, Expo File System, Expo Document Picker and Expo Sharing. Development uses Git, GitHub, Codex, VS Code, Markdown and Expo Go. Use a development build where needed. EAS Build depends on free quota availability, with local Android builds as the fallback.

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
