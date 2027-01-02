# Development Tasks — Jurnal Btw

Status di sini mencatat keputusan pengguna dan progres yang telah diverifikasi. Catat hasil pengujian kode setelah pengujian dijalankan.

## Phase 1–2
- [x] Environment setup (konfirmasi pengguna/screenshot; belum diuji ulang di mesin ini).
- [x] Tetapkan nama Jurnal Btw, Android APK, public repo, offline-first, target Rp0.
- [x] Tetapkan bilingual, Light/Dark, Minimalist & Modern, profil lokal, recurring, dua streak, notifikasi lokal, backup.
- [x] Revisi 8 Markdown, tambah Financial Tracker, tanggal jurnal dan brand colors.
- [x] Tinjau rencana Jurnal Btw dan catat persetujuan atas seluruh usulan teknis.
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

## Phase 4.1 — Design System & Navigation (selesai)

- [x] Verifikasi `Initialize Expo project` (`4aee8dc`) di `main`, `origin/main` dan branch `main` GitHub.
- [x] Gunakan identitas Jurnal Btw pada dokumentasi dan pertahankan target v1.0.0.
- [x] Pusatkan token Light/Dark, spacing, radius, dan tipografi. Hubungkan tema dengan tampilan Android.
- [x] Buat lima tab Expo Router dengan ikon, label id/en dan penanda tab aktif.
- [x] Buat kerangka layar Today, Journal, Finance, Statistics dan Settings dengan safe area dan scroll.
- [x] Periksa TypeScript, lint, dependensi, Expo Doctor, dan bundle Android di Metro.
- [x] Uji komposisi komponen menggunakan simulasi tema, bahasa dan ukuran layar. Periksa rasio kontras teks dan aturan `.gitignore`.
- [x] Jalankan ulang typecheck, lint, pemeriksaan pohon dependensi npm dan kompatibilitas SDK. Expo Doctor lulus 20/20 pemeriksaan.
- [x] Periksa dokumentasi dan source code aktif untuk konsistensi nama Jurnal Btw dan target v1.0.0.
- [x] Catat persetujuan pengguna untuk commit `Add design system and navigation` dan push ke `origin/main`.

### Uji perangkat

Pengguna mengonfirmasi **8/8 pengujian lulus** melalui Expo Go pada Redmi Note 11.

- [x] Navigasi kelima tab berfungsi.
- [x] Indikator aktif sesuai dengan tab yang dipilih.
- [x] Tombol Back Android lulus uji.
- [x] Reload lulus uji.
- [x] Light Mode lulus uji.
- [x] Dark Mode lulus uji.
- [x] Perubahan ukuran teks lulus uji.
- [x] Rotasi layar lulus uji.

## Phase 4.2 — Light & Dark Mode (selesai)

- [x] Verifikasi baseline `441fb9b` di `main` dan `origin/main`.
- [x] Pusatkan tema di `AppThemeProvider` dan gunakan token Phase 4.1 pada layar, navigasi, ikon, ilustrasi dan status bar.
- [x] Buat grup radio Tampilan dengan label id/en untuk Mode Terang, Mode Gelap dan Ikuti Sistem (pilihan awal).
- [x] Pisahkan preferensi sesi dari tema efektif melalui interface `ThemePreferenceStore`.
- [x] Jalankan `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd --yes expo-doctor@1.21.9`. Semua lulus, termasuk 20/20 pemeriksaan Expo Doctor.
- [x] Uji regresi lokal melalui `node -` dengan React dan simulasi komponen native. Sebanyak 132 kondisi tema mencakup 660 komposisi tab. Rasio kontras minimum pasangan teks yang diuji adalah 5,15:1 untuk Light dan 8,50:1 untuk Dark.
- [x] Periksa manifest Expo Go dan bundle pengembangan Android melalui Metro lokal. Keduanya mengembalikan HTTP 200. Bundle memuat provider dan label navigasi serta tema id/en.
- [x] Jalankan ulang kelima pemeriksaan lokal sebelum penutupan. Semuanya lulus, termasuk 20/20 pemeriksaan Expo Doctor. Simulasi regresi React juga lulus untuk 132 kondisi tema pada lima tab.
- [x] Catat hasil uji perangkat dan persetujuan pengguna untuk commit `Implement light and dark themes` serta push ke `origin/main`.

### Uji tema Android

Pengguna mengonfirmasi **10/10 pengujian lulus** melalui Expo Go pada Redmi Note 11 dan tidak melaporkan bug.

| Pengujian | Hasil |
|---|---|
| Ikuti Sistem (System Default) mengikuti perubahan tema HP | Lulus |
| Mode Terang (Light Mode) tetap terang saat tema HP berubah | Lulus |
| Mode Gelap (Dark Mode) tetap gelap saat tema HP berubah | Lulus |
| Tema konsisten di kelima tab | Lulus |
| Ikon, ilustrasi dan status bar sesuai tema | Lulus |
| Tombol Back Android | Lulus |
| Ukuran teks | Lulus |
| Rotasi layar dan safe area | Lulus |
| Semua pilihan tema dapat diakses | Lulus |
| Reload mengembalikan pilihan ke Ikuti Sistem | Lulus |

## Phase 4.3 — Bilingual Localization (selesai)

- [x] Verifikasi baseline `c0f4290` (`Implement light and dark themes`) pada `main` dan `origin/main` dengan workspace awal bersih.
- [x] Bundel kamus `id` dan `en` untuk i18next dan react-i18next. Gunakan bahasa utama dari expo-localization pada awal sesi dengan fallback en.
- [x] Tambahkan Pengaturan → Bahasa Aplikasi. Hubungkan preferensi sesi ke `LanguagePreferenceStore`, judul, deskripsi, label navigasi, label aksesibilitas dan pilihan tema.
- [x] Pertahankan nama Jurnal Btw dan teks pengguna. Sediakan `useFormatters()` untuk tanggal kalender, timestamp dan nominal IDR bulat.
- [x] Jalankan `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd --yes expo-doctor@1.21.9`. Semua lulus, termasuk 20/20 pemeriksaan Expo Doctor.
- [x] Jalankan `node --test --test-reporter=spec tests/localization.test.mjs` di Asia/Jakarta, America/Los_Angeles dan Pacific/Kiritimati. Empat uji per zona lulus untuk fallback, kesetaraan key, tanggal dan IDR.
- [x] Jalankan simulasi React melalui `node -` memakai i18next asli dan komponen native simulasi. Sebanyak 175 kondisi render, 45 pergantian bahasa dan 700 aksi `GO_BACK` TabRouter lulus. Simulasi mencakup lima tab, pilihan tema, label aksesibilitas, skala font hingga 1,8, inset dan orientasi.
- [x] Uji manifest Expo Go dan bundle pengembangan Android melalui Metro lokal. Keduanya mengembalikan HTTP 200. Bundle memuat 22 teks navigasi, bahasa dan tema id/en.

### Uji bahasa Android

Pemilik proyek mengonfirmasi **12/12 hasil lulus** melalui Expo Go pada Redmi Note 11 tanpa laporan bug. Dua baris terakhir mencatat hasil bahasa dan tema dari satu pengujian Reload. [Langkah pengujian](../README.md#uji-phase-43-dengan-expo-go-android)

| No. | Hasil pengamatan | Status |
| --- | --- | --- |
| 1 | Bahasa awal mengikuti bahasa HP. | Lulus |
| 2 | Peralihan antara Bahasa Indonesia dan English berhasil. | Lulus |
| 3 | Kelima tab langsung berubah bahasa tanpa Reload. | Lulus |
| 4 | Nama Jurnal Btw tetap sama. | Lulus |
| 5 | Mode Terang dan Mode Gelap tetap berfungsi. | Lulus |
| 6 | Tombol Kembali Android berfungsi. | Lulus |
| 7 | Teks besar dapat dibaca dan halaman dapat digulir. | Lulus |
| 8 | Rotasi layar dan area aman berfungsi. | Lulus |
| 9 | TalkBack membaca label dengan benar. | Lulus |
| 10 | Bahasa dapat diganti tanpa internet setelah aplikasi dimuat. | Lulus |
| 11 | Setelah Reload, bahasa kembali mengikuti HP. | Lulus |
| 12 | Setelah Reload, tema kembali mengikuti sistem. | Lulus |

- [x] Ulangi typecheck, lint, pemeriksaan dependency, Expo Doctor dan tes lokalisasi sebelum commit. Semua lulus.
- [x] Terima persetujuan pengguna untuk commit `Add bilingual localization` dan push ke `origin/main`.

## Phase 4.4 — Onboarding & Local Profile UI (selesai)

- [x] Verifikasi commit `5d27e82` di `main`, `origin/main` dan GitHub dengan workspace awal bersih.
- [x] Gunakan `ProfileProvider` dan interface `ProfileStore` untuk satu nama selama sesi. Validasi input saat membuat dan mengedit profil.
- [x] Gunakan pilihan bahasa dan tampilan yang sama pada onboarding dan Pengaturan. Batasi akses rute berdasarkan keberadaan profil dengan `Tabs.Protected`.
- [x] Tambahkan sapaan Hari ini dan penyuntingan Profil Lokal dalam dua bahasa.
- [x] Jalankan typecheck, lint, pemeriksaan dependency dan kompatibilitas Expo. Expo Doctor lulus 20/20. Tujuh tes Node lulus untuk profil dan lokalisasi.
- [x] Jalankan simulasi React melalui `node -` dengan komponen native simulasi dan TabRouter lokal. Sebanyak 12 skenario mencakup 360 render dan 72 aksi Back. Uji pembuatan, validasi, edit, sapaan, bahasa, tema, lima tab dan reset sesi.
- [x] Periksa manifest Expo Go dan bundle Android di Metro lokal. Keduanya mengembalikan HTTP 200. Bundle memuat onboarding serta teks profil id/en.

### Uji profil Android

Pemilik proyek mengonfirmasi seluruh pengujian melalui Expo Go pada Redmi Note 11 lulus tanpa kendala. [Langkah pengujian](../README.md#uji-phase-44-dengan-expo-go-android)

- [x] Onboarding muncul pada awal sesi.
- [x] Validasi nama kosong, spasi, Unicode dan batas panjang nama berfungsi.
- [x] Pilihan bahasa dan tema berfungsi saat onboarding.
- [x] Hari ini menampilkan sapaan personal setelah profil dibuat.
- [x] Pengguna dapat mengedit nama di Profil Lokal dan melihat sapaan baru.
- [x] Navigasi Back berfungsi dan onboarding tetap tertutup setelah profil dibuat dalam sesi yang sama.
- [x] Keyboard Android dan scroll berfungsi pada formulir.
- [x] Rotasi, safe area dan perubahan ukuran teks berfungsi.
- [x] Pengujian TalkBack lulus.
- [x] Reload penuh memulai kembali onboarding dengan profil kosong, bahasa perangkat dan tema sistem.

### Verifikasi akhir Phase 4.4

- [x] Jalankan ulang `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd --yes expo-doctor@1.21.9`. Semua lulus, termasuk 20/20 pemeriksaan Expo Doctor.
- [x] Jalankan `node --test --test-reporter=spec tests/localization.test.mjs tests/profile.test.mjs`. Empat tes lokalisasi dan tiga tes profil lulus. Node memberi peringatan `MODULE_TYPELESS_PACKAGE_JSON` saat membaca modul TypeScript.
- [x] Catat persetujuan pengguna untuk commit `Add onboarding and profile interface` dan push ke `origin/main`.

## Phase 4.5 — Main Application Screens (selesai)

- [x] Verifikasi baseline `6be9fc1` di `main`, `origin/main` dan GitHub dengan workspace awal bersih.
- [x] Lengkapi lima tab, keadaan kosong, kontrol nonaktif, pratinjau fiktif per tab dan komponen bersama. Gunakan kamus id/en dan token Light/Dark.
- [x] Pisahkan contoh dari profil sesi. Jadwal, catatan, laporan pengeluaran dan statistik memakai contoh baca-saja. Filter dan detail hanya mengubah tampilan.
- [x] Jalankan `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd --yes expo-doctor@1.21.9`. Semua lulus, termasuk 20/20 pemeriksaan Expo Doctor.
- [x] Jalankan `node --test --test-reporter=spec tests/localization.test.mjs tests/profile.test.mjs tests/screens.test.mjs` di Asia/Jakarta, America/Los_Angeles dan Pacific/Kiritimati. Sebanyak 13/13 tes lulus per zona. Enam tes layar mencakup tanggal, format lokal, kalender, data pengeluaran, progres dan jurnal.
- [x] Jalankan simulasi React dan Expo TabRouter melalui `node -` dengan input serta komponen native simulasi. Lulus 12 skenario, 684 render dan 84 aksi Back. Cakupan meliputi onboarding, edit nama, bahasa, tema, lima tab, keadaan kosong, buka/tutup contoh, jadwal, detail, empat periode serta visibilitas tombol contoh saat `__DEV__` bernilai false.
- [x] Hitung kontras 10 pasangan warna teks per tema melalui `node -`. Minimum 4,81:1 untuk kedua tema.
- [x] Jalankan Metro lokal melalui `npx.cmd expo start --go --localhost --port 8095`. Manifest Expo Go dan bundle Android HTTP 200. Bundle memuat kelima layar, label contoh, onboarding dan provider profil.

### Uji layar utama Android

Pemilik proyek mengonfirmasi bahwa pengujian Phase 4.5 melalui Expo Go pada Redmi Note 11 berjalan lancar secara keseluruhan. Pengguna juga mengonfirmasi tombol tambah dan penyimpanan data fitur masih dinonaktifkan sesuai lingkup fase ini. Hasil individual tiap langkah belum dilaporkan.

### Verifikasi akhir Phase 4

- [x] Jalankan kembali `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd --yes expo-doctor@1.21.9`. Semua lulus, termasuk 20/20 pemeriksaan Expo Doctor.
- [x] Jalankan `node --test --test-reporter=spec tests/*.test.mjs` dengan `TZ` Asia/Jakarta, America/Los_Angeles dan Pacific/Kiritimati. Semua 13 tes lulus di setiap zona. Node menampilkan peringatan `MODULE_TYPELESS_PACKAGE_JSON` saat memuat TypeScript.
- [x] Periksa ulang isolasi melalui `node -` dengan React dan komponen native simulasi. Sebanyak 32 skenario mencakup empat tab data, dua bahasa, dua tema dan dua nilai `__DEV__`. Tampilan awal kosong, contoh berlabel saat dibuka di mode pengembangan dan tampilan kembali kosong saat ditutup. Mode produksi simulasi menyembunyikan tombol contoh.
- [x] Catat persetujuan pengguna untuk menyelesaikan Phase 4.5 dan Phase 4 — UI/UX Development, commit `Build main application screens` serta push ke `origin/main`.

### Panduan uji ulang layar utama

Gunakan [Expo Go](../README.md#uji-phase-45-dengan-expo-go-android) dan nama fiktif untuk pengujian ulang. Daftar berikut berisi langkah dan hasil yang diharapkan.

- Uji onboarding dan validasi. Periksa nama serta tanggal lokal di Hari ini. Empat tab data mulai kosong. Progres dan streak tanpa riwayat tidak menunjukkan keberhasilan.
- Tekan **Lihat contoh** di Hari ini. Periksa label fiktif, progres 2/3 (67%), checklist baca-saja, streak dan **Kelola rutinitas**. Buka dan tutup jadwal.
- Buka tab Jurnal. Pastikan contoh harus diaktifkan tersendiri. Periksa dua entri pada satu tanggal, judul, kategori, jam pencatatan serta buka/tutup isi catatan.
- Periksa Keuangan kosong dengan total Rp0. Aktifkan contoh dan pilih Hari, Pekan, Bulan, Tahun. Harapkan Rp40.000, Rp80.000, Rp100.000 dan Rp160.000. Cocokkan tanggal, grafik dan riwayat.
- Di Statistik, periksa streak harian dan kegiatan, nilai saat ini dan terpanjang, grafik Senin–Minggu, status kalender dan legenda. Bandingkan hari terakhir dengan progres 67%.
- Tutup contoh di tiap tab. Pastikan data fiktif hilang dan tampilan kosong kembali. Periksa juga setelah Reload penuh dengan nama yang sudah tersimpan.
- Di Pengaturan, edit nama, ganti bahasa dan tema, lalu periksa sapaan, tab aktif dan informasi versi. Uji Bahasa Indonesia dan English, Mode Terang, Mode Gelap serta Ikuti Sistem.
- Pastikan kontrol **Belum tersedia** untuk penambahan data, pengingat, cadangan dan pemulihan tetap nonaktif. Periksa bahwa aplikasi tidak meminta izin atau membuka pemilih file.
- Uji Back Android, gulir, rotasi, safe area, keyboard dan teks besar. Periksa perubahan kalender menjadi daftar jika ruang terbatas.
- Uji TalkBack untuk judul, status centang, kontrol nonaktif, detail, periode terpilih dan status tiap tanggal. Coba ganti bahasa tanpa internet setelah aplikasi dimuat.

## Phase 5.1 — SQLite Database Foundation (selesai)

- [x] Verifikasi baseline `959aa30` di main, origin/main dan GitHub. Workspace awal bersih.
- [x] Tinjau [risiko skema](DATABASE.md#risiko-dan-keputusan-teknis-phase-51). Jalankan `npx.cmd expo install expo-sqlite` untuk SDK 58. Paket terpasang 58.0.20.
- [x] Buat skema v1 kosong, delapan tabel, lima index eksplisit, tiga trigger, constraints, koneksi terpusat, akses metadata bertipe, transaksi, pemeriksaan versi dan penanganan error id/en.
- [x] Jalankan `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd --yes expo-doctor@1.21.9`. Semua lulus, termasuk 20/20 pemeriksaan Expo Doctor.
- [x] Jalankan `node --test --test-reporter=spec tests/*.test.mjs` di Asia/Jakarta, America/Los_Angeles dan Pacific/Kiritimati. Lulus 24/24 per zona, termasuk 13 tes regresi Phase 4. Node memberi peringatan `MODULE_TYPELESS_PACKAGE_JSON`.
- [x] Jalankan 11 tes database dengan SQLite aktual 3.53.3 dari Node.js 24.19.0. Adaptor meniru API asinkron Expo. Cakupan termasuk tabel dan index, migrasi berulang, kunci tulis, kegagalan terkontrol, rollback DDL dan versi, penolakan versi/skema asing, constraints, FK, integritas, serta pembukaan ulang file sementara. Urutan pembersihan file uji Windows diperbaiki sebelum pengujian ulang.
- [x] Simulasikan 12 skenario melalui `node -` dengan komponen native, hook dan pembukaan koneksi Expo simulasi. Uji pemuatan, sukses, gagal lalu coba lagi, versi tak didukung, bahasa id/en dan dua tema. Metro lokal melalui `node node_modules/expo/bin/cli start --go --localhost --port 8096` menyajikan manifest Expo Go serta bundle Android HTTP 200.
- [x] Periksa `npm.cmd audit --json`. Ada 6 temuan sedang dan 3 tinggi pada paket yang sudah ada di baseline. Lockfile hanya menambahkan expo-sqlite dan await-lock tanpa mengubah versi paket lama. Lihat [tinjauan dependensi](#tinjauan-dependensi-phase-51).
- [x] Catat persetujuan pengguna untuk menyelesaikan Phase 5.1, commit `Initialize SQLite database` dan push ke origin/main.

### Uji SQLite Android

Pemilik proyek mengonfirmasi pengujian Phase 5.1 melalui Expo Go pada Redmi Note 11 berjalan lancar secara keseluruhan. Pengguna melaporkan hasil secara umum tanpa rincian per langkah.

### Panduan uji ulang SQLite

Gunakan Expo Go untuk SDK 58 dan data fiktif. Jalankan `npm.cmd start` di root proyek dan pindai QR. Jika menyiapkan ulang dependensi setelah clone, jalankan `npm.cmd ci` dahulu.

- Buka proyek. Tunggu onboarding tanpa error. Pesan pemuatan bisa sangat singkat.
- Buat profil fiktif `Orbit 7`. Uji lima tab, Back, perubahan nama, bahasa dan tema. Periksa label contoh dan kontrol tambah yang masih nonaktif.
- Setelah bundle dimuat, coba navigasi tanpa internet. Sambungkan kembali ke Metro sebelum Reload.
- Lakukan Reload penuh dua kali, lalu tutup dan buka ulang proyek. Harapkan pemulihan profil yang sudah disimpan, bahasa dan tema perangkat, tanpa kegagalan migrasi atau contoh yang berubah menjadi riwayat pengguna.
- Catat hasil aktual. Bila gagal, jangan hapus data atau ubah file SQLite. Coba **Coba lagi** jika tersedia. Laporkan pesan dan langkah pemicu tanpa data pribadi.

### Tinjauan dependensi Phase 5.1

Catatan historis berikut menggambarkan kondisi sebelum perbaikan. [Hasil verifikasi terbaru](#verifikasi-keamanan-setelah-phase-51) mencakup paparan pada Android.

Pemeriksaan akhir memakai `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check`, `npx.cmd --yes expo-doctor@1.21.9` (20/20) dan `node --test --test-reporter=spec tests/*.test.mjs` (24/24). Semua lulus.

Audit penuh menghitung sembilan paket terdampak termasuk paket induk. `npm.cmd audit --omit=dev --json` menghitung 5 sedang dan 3 tinggi. Paket produksi npm juga mencakup alat Expo yang berjalan di komputer pengembang.

| Jalur dan tingkat | Paparan pada Phase 5.1 | Opsi setelah persetujuan |
|---|---|---|
| expo (sedang) melalui @expo/cli dan node-forge 1.4.5 (tinggi pada node-forge) | Alat CLI dan sertifikat pengembangan. Risiko validasi sertifikat, TLS dan beban CPU saat memproses masukan eksternal. | Prioritaskan node-forge 1.5.0 atau versi perbaikan kompatibel yang lebih baru. Uji Expo Go dan penandatanganan. |
| react-native-svg (sedang) → css-select (tinggi) → domutils (tinggi) dan css-what (sedang) | Dokumen kompleks dapat menghabiskan CPU atau stack. Aplikasi memakai elemen SVG lokal dengan properti terkontrol. Pemrosesan CSS eksternal perlu ditinjau sebelum menerima SVG dari luar. | Cari versi react-native-svg yang sesuai SDK dengan rantai parser yang mendukung domutils 4.1.0+ dan css-what 8.1.0+. Uji kompatibilitas API. |
| expo → @expo/fingerprint → minimatch 10.2.6 (semua sedang) | Pencocokan pola jalur proyek saat build berisiko menghabiskan sumber daya atau menghasilkan kecocokan keliru. | Tinjau pembaruan Expo dan fingerprint yang mendukung versi minimatch yang diperbaiki. |
| minimatch 11.0.22 (sedang) dan @isaacs/nonrecursive-glob-match 1.1.10 (sedang) | Jalur lint TypeScript. Paket @isaacs hanya muncul pada audit penuh. | Periksa pembaruan lockfile yang kompatibel untuk kedua paket, lalu ulangi audit dan lint. |

Tiga paket tinggi berasal dari dua jalur. Tinjauan source dan dependency tree menemukan penggunaan SVG lokal serta alat Expo di komputer pengembang. Risiko tersisa perlu ditinjau sebelum memproses dokumen, sertifikat atau pola dari sumber luar. Saran npm untuk menurunkan Expo ke 52.0.49 dan react-native-svg ke 10.0.0 melintasi versi mayor. Tindak lanjut memerlukan persetujuan pemilik proyek.

## Verifikasi keamanan setelah Phase 5.1

**Status selesai.** Pengguna menyetujui penutupan Security Audit & Dependency Remediation. Tujuh paket terdampak tetap dalam pemantauan.

Baseline `3870921` (`Initialize SQLite database`). Setelah pengguna menjalankan `npm.cmd audit fix`, perubahan awal terbatas pada `package-lock.json`. Perbandingan seluruh entri dengan Git dan versi yang terpasang mengonfirmasi tiga pembaruan transitif.

| Paket | Sebelum | Sesudah | Jalur |
|---|---|---|---|
| node-forge | 1.4.5 | 1.7.0 | Expo CLI dan @expo/code-signing-certificates |
| minimatch | 11.0.22 | 11.0.33 | @typescript-eslint/typescript-estree |
| @isaacs/nonrecursive-glob-match | 1.1.10 | 1.1.15 | minimatch pada jalur lint |

Versi dependensi langsung tetap sesuai baseline, termasuk Expo 58.1.5, React Native 0.88.2, React 19.3.0, TypeScript 6.0.3, Expo Router 58.1.2 dan Expo SQLite 58.0.20.

| Perintah | Hasil verifikasi |
|---|---|
| `npm.cmd audit` | 9 → 7 paket, sedang 6 → 5, tinggi 3 → 2, kritis 0. Exit 1. |
| `npm.cmd audit --omit=dev` | 8 → 7 paket, sedang 5, tinggi 3 → 2, kritis 0. Exit 1. |
| `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all` | Lulus |
| `npx.cmd expo install --check`, `npx.cmd expo-doctor` | Kompatibel, 20/20 lulus |
| `node --test tests/*.test.mjs` | 24/24 lulus, termasuk 11 tes SQLite melalui Node.js |

### Risiko tersisa

Jumlah audit mencakup paket induk. Kedua laporan mencantumkan tujuh paket yang sama. Tingkat pada paket induk mengikuti risiko dependensinya.

| Jalur terpasang | Tingkat menurut npm | Paparan dan mitigasi |
|---|---|---|
| react-native-svg 15.16.0 → css-select 5.2.2 → domutils 3.2.2 dan css-what 6.2.2 | Tinggi pada css-select dan domutils, sedang pada react-native-svg dan css-what | Dokumen lebar atau dalam dapat menghabiskan CPU atau stack. Selector CSS berbahaya bisa memicu kegagalan parser atau injeksi pada konsumen tertentu. Kode aplikasi menggambar ikon dan ilustrasi dengan elemen SVG lokal. Pertahankan sumber lokal dan tinjau ulang sebelum menerima XML, SVG atau CSS eksternal. |
| expo 58.1.5 → @expo/fingerprint 0.22.0 → minimatch 10.2.6 | Sedang pada ketiganya | Fingerprinting memakai pola file proyek saat pengembangan dan build. Pola berbahaya dapat memperberat pemrosesan atau mencocokkan jalur keliru. Opsi bawaan fingerprint memakai level optimasi 1. Jalur amplifikasi memerlukan level minimal 2. Tinjau perubahan pola ignore dan gunakan sumber proyek tepercaya. |

Ekspor JavaScript Android lokal melalui `npx.cmd expo export --platform android --no-bytecode --no-minify --source-maps` dengan direktori sementara di `.expo` berhasil. Pemeriksaan 1.341 sumber pada source map menemukan react-native-svg serta expo-sqlite. Jumlah sumber untuk css-select, domutils, css-what, @expo/fingerprint dan minimatch masing-masing nol. Cakupan pemeriksaan ini terbatas pada bundle JavaScript hasil ekspor. Pengujian perangkat dicatat terpisah.

**Opsi perbaikan setelah persetujuan.** Pada saat pemeriksaan, react-native-svg 15.16.2 masih meminta css-select ^5.1.0. Jalur ini membatasi domutils ke 3.x dan css-what ke 6.x. Pantau rilis SVG yang sesuai Expo SDK dan mendukung parser yang sudah diperbaiki. css-select 7 menerima domutils 4.1.0 dan css-what 8.1.0. Periksa versi aktual pada lockfile sebelum menguji ulang. [Advisory domutils](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) dan [css-what](https://github.com/advisories/GHSA-2xp8-p559-r942).

@expo/fingerprint 0.22.0 meminta minimatch ^10.2.6. Pantau rilis Expo yang mendukung minimatch 11.0.8 atau lebih baru untuk kedua temuan. Ulangi audit, pemeriksaan Expo dan uji Android setelah pembaruan. npm mengusulkan downgrade mayor ke Expo 52.0.49 dan react-native-svg 10.0.0 melalui opsi paksa. Proyek mempertahankan SDK 58 dan versi SVG yang ditentukan SDK. [Advisory amplifikasi](https://github.com/advisories/GHSA-g3hv-75wg-m249) dan [pencocokan pola](https://github.com/advisories/GHSA-c859-jr93-m5j4).

### Regresi Android setelah audit

Pengguna mengonfirmasi pengujian regresi dengan lockfile baru melalui Expo Go di Redmi Note 11 setelah menjalankan `npm.cmd start -- --clear`. Pengujian secara keseluruhan berjalan lancar tanpa kendala yang dilaporkan. Konfirmasi mencakup sesi secara umum.

#### Panduan pengujian ulang

Gunakan data fiktif di Expo Go yang mendukung SDK 58. Daftar ini memuat langkah uji untuk pengulangan berikutnya.

- [ ] Jalankan `npm.cmd start -- --clear` dari root proyek, pindai QR dan periksa onboarding serta pembukaan SQLite.
- [ ] Buat profil fiktif `Orbit 7`, cek sapaan, edit profil lalu periksa sapaan baru.
- [ ] Kunjungi kelima tab. Periksa ikon SVG, ilustrasi, tab aktif dan tombol Back.
- [ ] Ganti bahasa Indonesia dan English. Uji Mode Terang, Mode Gelap dan Ikuti Sistem.
- [ ] Buka dan tutup contoh pada empat tab data. Periksa grafik dan pastikan data contoh tetap berlabel.
- [ ] Setelah aplikasi dimuat, uji navigasi saat offline. Sambungkan kembali ke Metro sebelum Reload.
- [ ] Reload penuh dua kali lalu tutup dan buka ulang proyek. Harapkan pemulihan nama terakhir dan inisialisasi SQLite lancar. Catat pesan kegagalan jika muncul dan pertahankan data aplikasi.

### Evaluasi keamanan terjadwal

- [ ] Phase 11 — Jalankan audit penuh dan `npm.cmd audit --omit=dev`. Bandingkan hasil dengan tujuh paket di atas. Tinjau jalur SVG, pola file Expo, perubahan sumber masukan dan ketersediaan pembaruan kompatibel. Ulangi pemeriksaan Expo, tes otomatis dan regresi Android setelah perbaikan.
- [ ] Sebelum build APK Phase 12 — Ulangi kedua audit pada lockfile kandidat rilis. Periksa bundle Android dan catat versi, tingkat risiko, mitigasi serta keputusan kelayakan build berdasarkan paparan aktual.

## Phase 5.2 — Database Access Layer & Local Profile Persistence (selesai)

- [x] Verifikasi baseline `1a7f587` (`Update vulnerable dependencies`) pada main, origin/main dan GitHub. Workspace awal bersih.
- [x] Gunakan `DatabaseAccess` dan `ProfileRepository` dengan query berparameter pada skema v1. Baca profil sebelum navigasi. Buat satu profil saat onboarding dan edit melalui Pengaturan. Perbarui sapaan setelah penulisan berhasil.
- [x] Pertahankan validasi 1–40 code point Unicode setelah trim. Tolak nama kosong, NUL dan surrogate tunggal. Tangani pengiriman ganda, kegagalan baca dan tulis, draf saat gagal, serta percobaan ulang dalam dua bahasa.
- [x] Jalankan `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd ls --all`, `npx.cmd expo install --check` dan `npx.cmd expo-doctor`. Semua lulus termasuk 20/20 pemeriksaan Expo Doctor. Opsi TypeScript `allowImportingTsExtensions` mendukung impor validator yang sama oleh Node dan Expo.
- [x] Jalankan `node --test --test-reporter=spec tests/*.test.mjs`. Lulus 29/29, termasuk lima tes repository baru dengan SQLite aktual melalui adaptor Node. Cakupan meliputi pembuatan, pembacaan, pengeditan, Unicode, nama invalid, duplikat, pembukaan ulang file, kegagalan baca dan tulis serta retry. Node memberi peringatan `MODULE_TYPELESS_PACKAGE_JSON`.
- [x] Uji tambahan melalui `node -` memakai tiga proses Node terpisah dengan satu file SQLite sementara. Proses pertama membuat profil fiktif, kedua membaca dan mengganti nama, ketiga memulihkan nama baru dan memeriksa integritas serta tabel settings kosong.
- [x] Simulasikan komponen melalui `node -` dengan hook, kontrol native dan koneksi Expo simulasi serta SQLite lokal. Empat kombinasi id/en dan terang/gelap lulus untuk loading, percobaan ulang, penolakan nama kosong, penyimpanan, ketukan ganda, sapaan dan pemulihan setelah komponen dimuat ulang.
- [x] Jalankan `node node_modules/expo/bin/cli start --go --localhost --port 8096`. Manifest Expo Go SDK 58 dan bundle Android HTTP 200. Bundle memuat query profil dan pesan penyimpanan kedua bahasa.
- [x] Ulangi pemeriksaan akhir TypeScript, lint, pohon dependensi, kompatibilitas Expo, Expo Doctor (20/20) dan tes Node (29/29). Semua lulus.
- [x] Jalankan `npm.cmd audit --json` dan `npm.cmd audit --omit=dev --json`. Keduanya menghasilkan exit 1 dengan tujuh paket yang sama, lima sedang dan dua tinggi. [Risiko dan mitigasi](#risiko-tersisa)
- [x] Catat persetujuan pengguna untuk menyelesaikan Phase 5.2, commit `Implement database access and profile persistence` dan push ke `origin/main`.

### Uji profil tersimpan di Android

Pemilik proyek mengonfirmasi **12/12 pengujian lulus** melalui Expo Go pada Redmi Note 11.

| No. | Pengujian | Hasil |
|---|---|---|
| 1 | Validasi nama | Lulus |
| 2 | Unicode dan pemangkasan spasi tepi | Lulus |
| 3 | Onboarding | Lulus |
| 4 | Ketukan ganda (Double Tap) | Lulus |
| 5 | Tombol Kembali Android | Lulus |
| 6 | Persistensi profil setelah Reload | Lulus |
| 7 | Edit profil | Lulus |
| 8 | Pembaruan sapaan Today | Lulus |
| 9 | Penyimpanan offline | Lulus |
| 10 | Persistensi profil setelah restart | Lulus |
| 11 | Regresi UI | Lulus |
| 12 | Aksesibilitas | Lulus |

#### Panduan uji ulang profil tersimpan

Gunakan data fiktif dan Expo Go SDK 58 di perangkat yang sama. Jalankan `npm.cmd start -- --clear` dari root proyek dan pindai QR. Pertahankan data aplikasi. Bila profil sudah tersedia, mulai dari pemeriksaan sapaan. Gunakan lingkungan uji lain yang masih kosong jika perlu mengulang onboarding.

- [ ] Saat profil kosong, periksa onboarding. Uji spasi saja, 41 karakter dan nama 40 karakter. Pastikan kesalahan validasi muncul sesuai bahasa.
- [ ] Simpan nama fiktif `  Orbit 7 🌙  ` melalui **Mulai**. Coba tekan cepat dua kali. Periksa sapaan yang sudah dipangkas di Hari ini dan uji Back.
- [ ] Reload penuh. Periksa aplikasi langsung masuk ke tab dengan nama yang sama tanpa kilasan onboarding.
- [ ] Buka Pengaturan → Profil Lokal. Coba nama kosong lalu periksa sapaan lama. Ubah ke `X-42 星` dan periksa konfirmasi, sapaan serta kolom nama.
- [ ] Setelah bundle termuat, putuskan jaringan. Simpan nama fiktif lain dan periksa sapaan. Hubungkan kembali ke Metro sebelum Reload.
- [ ] Coba lima tab, bahasa Indonesia dan English, ketiga pilihan tema, rotasi, keyboard, ukuran teks dan TalkBack. Periksa label data contoh dan kontrol fitur yang belum tersedia.
- [ ] Lakukan Reload penuh lalu tutup Expo Go dari daftar aplikasi terkini. Buka kembali proyek yang sama. Periksa nama terakhir pada sapaan dan Pengaturan. Bahasa dan tema kembali mengikuti perangkat sesuai aturan sesi.
- [ ] Catat hasil aktual. Jika muncul kesalahan penyimpanan, periksa draf, tekan **Coba lagi** dan laporkan pesan tanpa data pribadi. Hindari mengubah atau menghapus database untuk memicu kegagalan.

### Phase 5 berikutnya (belum dimulai)

- [ ] Simpan bahasa (`id` atau `en`) dan tema (`light`, `dark` atau `system`) melalui SQLite. Uji pemulihan preferensi bersama profil setelah restart.

## Phase 6–8
- [ ] CRUD template, recurring hari tertentu/harian, archive dengan history.
- [ ] Generate occurrence tanpa duplikat; uji skipped dates dan date rollover.
- [ ] Simpan checklist, uji restart dan perubahan jadwal.
- [ ] CRUD jurnal, kategori, tanggal kejadian, waktu dibuat/diubah.
- [ ] Daily/activity current & longest streak; progress/calendar.
- [ ] Uji hari kosong, aktivitas mingguan, today-in-progress dan reset streak.

## Phase 9: Financial Tracker
- [x] Konfirmasi Financial Tracker khusus pengeluaran, nominal IDR bulat positif, pekan Senin–Minggu, kategori yang dapat dikelola, grafik, dan navigasi.
- [ ] Implementasikan CRUD pada tabel expenses dan expense_categories yang disiapkan di Phase 5.1.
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
