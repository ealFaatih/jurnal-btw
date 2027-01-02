# Database Design — Jurnal Btw
Phase 5.1 selesai. Skema SQLite v1 lulus pengujian lokal. Pemilik proyek mengonfirmasi pengujian Phase 5.1 melalui Expo Go pada Redmi Note 11 berjalan lancar secara keseluruhan. Pengguna melaporkan hasil secara umum tanpa rincian per langkah.

## Prinsip
Gunakan Expo SQLite; foreign keys aktif, parameterized queries, transaksi, migrations berversi. Pisahkan UI, business logic dan data access. Tanggal kalender lokal disimpan sebagai TEXT ISO YYYY-MM-DD; timestamp sebagai UTC ISO 8601. Jangan membentuk tanggal lokal dengan memotong timestamp UTC. Seluruh data disimpan di perangkat pengguna.

## Skema v1
PK = primary key, FK = foreign key. Delapan tabel `STRICT` dibuat kosong oleh [migrasi](../src/database/migrations.ts). Phase 5.2 memakai tabel profile yang sudah tersedia. Bahasa dan tema berada di memori sesi. Contoh tampilan tetap terisolasi dari database.

| Table | Fields (conceptual) | Constraint / fungsi |
|---|---|---|
| profile | id INTEGER PK, name TEXT | Maksimal satu profil dengan id = 1. Nama wajib berisi karakter bermakna, maksimal 40 code point. |
| settings | key TEXT PK, value TEXT | Key wajib unik. Nilai language dibatasi ke id/en dan theme ke light/dark/system. Key lain tersedia untuk preferensi dan metadata. |
| routines | id INTEGER PK, created_at TEXT, archived_at TEXT nullable | Identitas tetap dari template. |
| routine_versions | id INTEGER PK, routine_id FK, title TEXT, description TEXT nullable, effective_from TEXT, effective_until TEXT nullable, weekdays_mask INTEGER, reminder_time TEXT nullable | Interval efektif [from, until); tidak overlap per routine; mask 1–127, Senin bit 0. Reminder HH:mm lokal. |
| daily_tasks | id INTEGER PK, routine_id FK, version_id FK, local_date TEXT, title_snapshot TEXT, completed_at TEXT nullable | UNIQUE(routine_id, local_date); version harus milik routine terkait; null berarti belum selesai. |
| journal_entries | id INTEGER PK, local_date TEXT, title TEXT, content TEXT, category TEXT, created_at TEXT, updated_at TEXT | local_date adalah tanggal kejadian (entry date); waktu pencatatan terpisah. |
| expense_categories | id INTEGER PK, name TEXT, archived_at TEXT nullable | Arsip tidak menghapus pengeluaran historis; nama non-kosong. |
| expenses | id INTEGER PK, category_id FK, amount_idr INTEGER, expense_date TEXT, note TEXT nullable, created_at TEXT, updated_at TEXT | CHECK amount_idr > 0; validasi integer aman; category_id wajib. |

Lima index eksplisit mencakup daily_tasks(local_date), routine_versions(routine_id,effective_from), journal_entries(local_date), expenses(expense_date), dan expenses(category_id,expense_date). FK memakai `ON DELETE RESTRICT` agar riwayat tidak ikut terhapus. Jangan simpan total periode atau streak redundan.

## Inisialisasi dan migrasi

1. [Service](../src/database/service.ts) membuka `jurnal-btw.db` di direktori default Expo SQLite. Pemanggilan bersamaan menunggu satu koneksi khusus. UI menunggu inisialisasi sebelum menampilkan onboarding.
2. Aktifkan dan baca kembali `PRAGMA foreign_keys` pada koneksi tersebut sebelum transaksi. Setiap koneksi tambahan di masa depan juga harus mengaktifkannya sendiri.
3. Ambil kunci tulis dengan `BEGIN IMMEDIATE`, lalu baca `PRAGMA user_version`. Versi 0 harus kosong. Versi 1 harus cocok dengan definisi objek di `sqlite_schema`. Tolak versi lain, skema asing dan skema parsial. Jangan menghapus file atau menurunkan versi.
4. Jalankan langkah yang belum diterapkan. Periksa definisi hasil dan tulis versi di transaksi yang sama. Periksa `PRAGMA foreign_key_check` sebelum commit. Jika terjadi kegagalan, batalkan transaksi, tutup koneksi yang gagal dan tampilkan pesan lokal tanpa rincian SQL atau data.
5. Pertahankan SQL migrasi yang telah dirilis, termasuk formatnya karena validasi membandingkan teks definisi. Perubahan skema perlu langkah baru beserta definisi hasil dan uji upgrade dari file versi sebelumnya. Gunakan binding untuk nilai runtime. Hanya SQL internal dan nomor langkah migrasi yang membentuk perintah DDL dan PRAGMA.

## Akses profil lokal pada Phase 5.2

[Service](../src/database/service.ts) menyediakan `DatabaseAccess` dengan operasi baca satu baris dan eksekusi berparameter pada koneksi yang telah diinisialisasi. [ProfileRepository](../src/database/profileRepository.ts) mengelola satu baris `id = 1`. Skema tetap v1.

- `read()` membaca nama dan memvalidasinya. Hasil kosong membuka onboarding. Kegagalan baca atau nama tersimpan yang rusak menghentikan pemuatan agar data tetap terlindungi.
- `create()` memakai INSERT. Primary key dan CHECK id mencegah profil kedua serta melindungi nama yang sudah tersimpan. `rename()` memakai UPDATE untuk id yang sama. Setiap penulisan merupakan satu statement atomik dan harus memengaruhi satu baris.
- Nilai nama dan id diikat dengan parameter. Validator memangkas spasi tepi, menerima 1–40 code point Unicode dan menolak nama kosong, NUL serta surrogate yang tidak berpasangan.
- `ProfileProvider` mencegah pengiriman bersamaan dan memperbarui profil di memori sesudah operasi berhasil. Saat terjadi kesalahan, formulir mempertahankan draf. Pesan kepada pengguna memakai kamus id/en.

## Risiko dan keputusan teknis Phase 5.1

- Dua FK terpisah masih mengizinkan versi milik rutinitas lain. Pasangan `(routine_id, version_id)` merujuk ke `UNIQUE(routine_id, id)` pada routine_versions. Keunikan per rutinitas dan tanggal mencegah duplikat.
- Index tanggal mulai tidak mencegah interval tumpang tindih. Dua trigger memeriksa INSERT dan UPDATE, termasuk interval tanpa akhir. Batas akhir eksklusif boleh sama dengan awal versi berikutnya. Trigger ketiga menjaga created_at jurnal saat edit.
- SQLite dapat menerima tanggal semu atau menghasilkan NULL untuk tanggal invalid. CHECK membandingkan normalisasi kalender memakai `IS`. Format lokal `YYYY-MM-DD`, pengingat `HH:mm`, timestamp UTC kanonis `YYYY-MM-DDTHH:mm:ss.sssZ` sesuai `Date.toISOString()`.
- INTEGER SQLite lebih luas dari bilangan bulat aman JavaScript. Batas per transaksi adalah 1–9007199254740991 rupiah. Saat CRUD dibuat, validasi input sebelum binding karena SQLite bisa mengonversi teks numerik. Periksa juga rentang hasil agregasi.
- `PRAGMA integrity_check` dijalankan dalam tes SQLite lokal. Hasil uji integritas berasal dari SQLite melalui Node.js. Gunakan data fiktif hanya pada database uji terisolasi.

Bagian berikut memandu fase fitur selanjutnya. Pembuatan occurrence, perhitungan streak, CRUD dan backup belum diimplementasikan.

## Recurring dan history
1. Inisialisasi tanggal mulai masing-masing template. Simpan versi jadwal ketika dibuat/diubah.
2. Saat launch, resume, pergantian tanggal lokal atau akses riwayat, hasilkan occurrence yang hilang sampai tanggal hari ini untuk setiap versi efektif dan weekday yang cocok. Jangan membuat occurrence sebelum tanggal mulai.
3. Jalankan secara idempotent di dalam transaksi; konflik unique tidak boleh menggandakan atau menimpa centang yang sudah ada. Simpan checkpoint hanya setelah transaksi berhasil. Perubahan jadwal menginvalidasi tanggal yang terpengaruh.
4. Perubahan jadwal atau pengarsipan efektif esok dan routine baru dapat mulai hari ini. Pertahankan title_snapshot, version_id dan centang historis. Gunakan effective_until untuk mengarsipkan versi.
5. Saat kembali setelah beberapa hari, occurrence yang terlewat tetap dibuat belum selesai. Jangan mengisi sukses fiktif. Uji perubahan zona waktu, tahun kabisat, dan rollback tanggal; jangan menghapus histori otomatis.

## Streak dan progress
- Daily completion = selesai / jumlah terjadwal × 100%; kosong ditampilkan tanpa target, bukan 100%.
- Daily streak: rangkaian hari terjadwal yang semuanya selesai; hari tanpa tugas netral. Activity streak: rangkaian occurrence terjadwal yang selesai untuk routine tertentu. Occurrence lampau belum selesai memutus streak.
- Hari ini yang belum selesai belum memutus current streak; hitung sebagai tambahan bila lengkap. Longest streak diambil dari rangkaian historis termasuk hari ini bila lengkap. Statistik direkomputasi saat data berubah.

## Journal
- local_date: tanggal kejadian yang dipilih (default hari ini); UI menampilkan tanggal ini dan created_at (tanggal/jam pencatatan) dalam format bahasa aplikasi.
- created_at immutable; updated_at berubah saat edit. Mendukung banyak entri per tanggal; urutkan tanggal kemudian waktu pencatatan.

## Financial Tracker
- Lingkup data mencakup transaksi pengeluaran dan kategorinya.
- amount_idr: nilai rupiah bulat positif (misal Rp12.500 disimpan 12500), bukan float. Validasi empty, negatif, nol, pecahan, nilai di luar integer aman dan input format ambigu.
- expense_date: tanggal transaksi lokal; timestamp audit tidak menentukan periode.
- Nama kategori dapat diperbarui dan kategori dapat diarsipkan. Transaksi historis tetap mengacu pada ID kategori yang sama.
- Rekap dari SUM(amount_idr) dengan filter expense_date >= start dan expense_date < endExclusive; gunakan COALESCE untuk total 0. Hitung boundary menggunakan kalender lokal, bukan durasi 24 jam UTC.
- Hari = tanggal sampai hari berikutnya; pekan Senin–Minggu = Senin sampai Senin berikut; bulan = tanggal 1 sampai tanggal 1 berikut; tahun = 1 Januari sampai 1 Januari berikut.
- Agregasi kategori dan daftar transaksi memakai rentang yang persis sama. Pastikan total kategori = total periode. Edit/hapus transaksi memicu refresh. Periode tanpa transaksi menghasilkan Rp0 dan empty state, bukan error.
- Contoh uji: 29 Des 2025 Rp10.000, 31 Des Rp20.000, 1 Jan 2026 Rp30.000, 5 Jan Rp40.000. Pekan 29 Des–4 Jan Rp60.000; Des 2025 Rp30.000; Jan 2026 Rp70.000; tahun 2025 Rp30.000, tahun 2026 Rp70.000.

## Backup & restore
Format backup menggunakan JSON dengan format identifier, schemaVersion, exportedAt serta delapan kumpulan data di atas. Gunakan snapshot konsisten. Validasi bentuk, versi, tipe, tanggal, ID unik, FK, nilai nominal dan aturan jadwal sebelum menawarkan penggantian. Tolak file versi yang tidak didukung. Beri ringkasan jumlah data dan peringatan bahwa restore mengganti data, tawarkan backup kondisi saat ini, minta konfirmasi lalu restore dalam transaksi dan rollback jika gagal. Rekonsiliasi jadwal notifikasi setelah commit tanpa mengimpor ID notifikasi OS sebagai jadwal aktif. Simpan backup dalam bentuk plaintext di perangkat. Jauhkan isi backup dan data asli dari log, Git, dan layanan eksternal.
