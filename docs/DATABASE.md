# Database Design — Jurnal Btw
Revision 3 | Rancangan SQLite (belum migration yang dijalankan)

## Prinsip
Gunakan Expo SQLite; foreign keys aktif, parameterized queries, transaksi, migrations berversi. Pisahkan UI, business logic dan data access. Tanggal kalender lokal disimpan sebagai TEXT ISO YYYY-MM-DD; timestamp sebagai UTC ISO 8601. Jangan membentuk tanggal lokal dengan memotong timestamp UTC. Seluruh data disimpan di perangkat pengguna.

## Logical schema
PK = primary key, FK = foreign key. Nama dan tipe berikut adalah rancangan yang akan diwujudkan dan diuji sebelum implementasi.

| Table | Fields (conceptual) | Constraint / fungsi |
|---|---|---|
| profile | id INTEGER PK, name TEXT | Satu profil lokal; bukan login. |
| settings | key TEXT PK, value TEXT | Language, theme, preferences, metadata generation. |
| routines | id INTEGER PK, created_at TEXT, archived_at TEXT nullable | Identitas tetap dari template. |
| routine_versions | id INTEGER PK, routine_id FK, title TEXT, description TEXT nullable, effective_from TEXT, effective_until TEXT nullable, weekdays_mask INTEGER, reminder_time TEXT nullable | Interval efektif [from, until); tidak overlap per routine; mask 1–127, Senin bit 0. Reminder HH:mm lokal. |
| daily_tasks | id INTEGER PK, routine_id FK, version_id FK, local_date TEXT, title_snapshot TEXT, completed_at TEXT nullable | UNIQUE(routine_id, local_date); version harus milik routine terkait; null berarti belum selesai. |
| journal_entries | id INTEGER PK, local_date TEXT, title TEXT, content TEXT, category TEXT, created_at TEXT, updated_at TEXT | local_date adalah tanggal kejadian (entry date); waktu pencatatan terpisah. |
| expense_categories | id INTEGER PK, name TEXT, archived_at TEXT nullable | Arsip tidak menghapus pengeluaran historis; nama non-kosong. |
| expenses | id INTEGER PK, category_id FK, amount_idr INTEGER, expense_date TEXT, note TEXT nullable, created_at TEXT, updated_at TEXT | CHECK amount_idr > 0; validasi integer aman; category_id wajib. |

Rancangan index mencakup daily_tasks(local_date), routine_versions(routine_id,effective_from), journal_entries(local_date), expenses(expense_date), dan expenses(category_id,expense_date). FK menggunakan pembatasan deletion agar riwayat tidak ikut terhapus. Jangan simpan total periode atau streak redundan.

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
