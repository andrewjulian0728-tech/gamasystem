# Rules
1. Sebelum masuk, agent harus memasukkan akun
2. Hanya Owner yang dapat membuat akun dan harus menginput Kode Rahasia
3. Terdapat akun Admin dan Packing

# Akun Admin
Terdapat kolom Customer List, Leads, Pengiriman Lainnya dan AI Agent
## Customer List
1. Agent bisa membaca data ini secara otomatis
#Contoh
Penerima : Ferdian mega
No Hp : 085822551346
Alamat :Perumahan pondok karya agung blok BAA 46 Jl. Marsma R Iswahyudi kelurahan Sungai Nangka
Provinsi : Balikpapan selatan
Kota/Kab :Balikpapan
Kecamatan :Kalimantan Timur
Kode Pos :76114
2. Didalam customer list, terdapat sesuai semua nama tersebut. Lalu Agent otomatis memasukkan semua list tersebut.
3. Terdapat tambahan kolom, yaitu Kategori dan Detail
4. Saat mengklik detail, terdapat orderan detailnya. Seperti Hewan, Item, QTY, Ongkir (Masih Kosong) dan Resi (Masih Kosong)
5. Terdapat tombol Save agar data tersimpan secara otomatis
6. User hanya bisa mengganti status Packing dan Success. Ketika status sudah berubah jadi Transit, user hanya bisa mengubahnya Success
7. Ketika sudah Success, masuk ke Success List
8. Terdapat List (Packing, Transit, dan Success)
9. Terdapat kolom pencarian, bisa nama customer, no hp, alamat, no resi, dll.
10. Terdapat tombol upload file untuk Ongkir dari setiap Resi tersebut. 
11. Terdapat Recap harian, mingguan, bulanan, dan YTD

## Leads
Terdapat :
1. Nama (Bisa dikosongkan)
2. No HP
3. Status (Warm/Cold)
4. Next (Follow Up, Negotiation, Waiting Payment, Closed Lost Ghosted, Closed Lost Price, Closed Lost Stock)
5. Deskripsi (Bisa Dikosongkan)

User menginput Leads secara manual.

## Pengiriman Lainnya
Terdapat :
1. Penerima
2. No Hp
3. Alamat
4. Provinsi
5. Kota/Kab
6. Kecamatan
7. Kode Pos
8. Detail

Di Dalam Detail, terdapat Nama Barang yang diorder, QTY, Deskripsi

# Akun Packing
1. Ketika Admin sudah menginput ke Customer List, Akun Packing menerima detail pesanan sesuai dengan Customer List di akun Admin
2. Akun Packing WAJIB menginput resi ketika paket sudah dikirim
3. User bisa mengubah status dari Packing ke Transit saja. Tidak bisa diganti ke yang lain
4. Terdapat List (Packing, Transit, dan Success)
5. Ketika akun Admin sudah mengubah ke Success, orderan otomatis Hilang

# Akun Owner
1. Gunakan file Financial Statement.html lalu copy file dan buat baru agar 1 link bisa digunakan oleh 3 akun sekaligus
2. Customer List hanya menampilkan Packing, Transit, dan Success
3. Hapus kolom Leads

# Catatan Penting
Di Setiap Agent, User bisa mengklik tombol Shift+Enter untuk membuat baris baru.
Kode Rahasia untuk mendaftar akun, menggunakan file Txt di dalam folder

# Goals
1. Membuat sistem otomatis yang saling terhubung
2. Menghubungkan Admin, Owner, dan Packing dalam 1 dasboard
3. Mempermudah alur kerja agar tidak ada miss com

---

# Catatan Implementasi (dibuat 2026-07-13)

## File hasil
- **`Gama Reptile System.html`** — dashboard utama (login + 3 peran). Dibuat dengan menyalin `Financial Statement.html` lalu ditambah sistem login & peran, sehingga **1 link dipakai 3 akun** (Owner/Admin/Packing).
- **`Kode Rahasia.txt`** — berisi Kode Rahasia untuk mendaftar akun. Jaga kerahasiaannya.
- File `Financial Statement.html` yang lama tidak diubah (tetap sebagai cadangan).

## Cara pakai
1. Buka `Gama Reptile System.html` di browser (HP/laptop).
2. Login dengan akun default **Owner** → username: `owner`, password: `gama123`.
3. Owner klik **👥 Akun** untuk membuat akun Admin & Packing (atau lewat "Daftar akun baru" di layar login memakai Kode Rahasia).
4. **Kode Rahasia default: `GAMA-OWNER-2026`** (bisa diganti oleh Owner lewat menu Akun; perbarui juga isinya di `Kode Rahasia.txt`).
5. **Segera ganti password owner** setelah login pertama.

## Customer List = 3 List (Packing / Transit / Success)
Customer List memakai **sub-tab List: Packing · Transit · Success** (dengan jumlah pesanan). Tampilannya **berbeda sesuai peran**:
- **Admin** (mengikuti `## Customer List`): input customer (otomatis masuk **Packing**), kolom **Kategori** + **Detail**, tombol **👁 Detail** (isi Hewan/Item/QTY/Ongkir/Resi + **Save**), tombol **✓ Success**, Edit info, Hapus. Ada pencarian (nama/no hp/alamat/resi) & **Recap Harian/Mingguan/Bulanan/YTD** + Upload Resi.
- **Packing** (mengikuti `# Akun Packing`): menerima pesanan yang sama dari Admin. Di list **Packing** tiap baris ada kotak **Resi** + tombol **🚚 Kirim → Transit** (wajib isi Resi dulu). List Transit/Success hanya bisa dilihat. Tidak ada form input & tab lain.
- **Owner** (mengikuti `# Akun Owner`): **hanya menampilkan** list Packing/Transit/Success (tanpa tombol ubah status/hapus). Leads dihapus.

## Ringkasan hak akses per peran
- **Owner**: semua tab keuangan (Dashboard, Cashflow, Sales, Bonus, Marketplace, Barang) + Customer List (tampilan-saja) + AI Agent. **Leads dihapus.** Punya tombol PDF, Akun, dan Restore.
- **Admin**: Customer List, Leads, Pengiriman Lainnya, AI Agent.
- **Packing**: hanya Customer List (versi packing).

## Alur status pesanan
`Packing` (pesanan baru dari Admin) → `Transit` (Packing, **wajib Resi**) → `Success` (Admin).
- Admin: pesanan baru otomatis **Packing**, bisa dituntaskan ke **Success**; setelah **Transit** hanya bisa **Success** (sesuai aturan no.6).
- Packing: **hanya** Packing → Transit (wajib Resi lebih dulu).
- Ketika **Success**, pesanan pindah ke **List Success** dan otomatis hilang dari list aktif Packing/Transit.
- Detail order (**Item, QTY**, Ongkir, Resi) diisi lewat tombol **👁 Detail** → **Save**. Perubahan status lewat tombol di Daftar Order.

## Fitur tambahan yang dibuat
- Login + sesi per-tab; pendaftaran akun butuh Kode Rahasia.
- Tab **Pengiriman Lainnya** (Penerima, No Hp, Alamat, Provinsi, Kota/Kab, Kecamatan, Kode Pos, + Detail: Nama Barang/QTY/Deskripsi).
- **AI Agent (Admin)** bisa membaca blok data customer yang ditempel (format `Penerima:`, `No Hp:`, `Alamat:`, dst.) dan otomatis memasukkannya ke Customer List.
- Kolom chat Agent kini **textarea**: `Enter` = kirim, `Shift+Enter` = baris baru.
- **Sinkron antar-tab** di browser yang sama otomatis (perubahan langsung tampil di tab lain tanpa reload).

## Keputusan & asumsi
- "Hanya Owner yang bisa membuat akun" diterapkan lewat **Kode Rahasia**: hanya yang tahu kode (Owner) yang bisa mendaftar akun. Owner juga punya panel **Akun** untuk menamb/menghapus akun.
- Data (customer, leads, pengiriman) disimpan di browser (localStorage). Data akun/Kode Rahasia disimpan terpisah (tidak ikut ter-backup/sync) agar tidak mudah tertimpa.

## Yang masih perlu diperhatikan (belum lengkap / opsional)
1. **Recap Customer**: kini tersedia **Harian, Mingguan, Bulanan, dan YTD** (otomatis dari tanggal hari ini) + kartu YTD terpisah. ✔ sesuai poin no.11.
2. **Leads**: memakai struktur bawaan yang lebih lengkap (ada sumber chat, follow-up, dll.) dan sudah berisi data contoh. Opsi "Next" sudah dilengkapi (Follow Up, Negotiation, Waiting Payment, Closed Lost Ghosted/Price/Stock). Field **Status Warm/Cold** terpisah belum ditambahkan (pipeline saat ini berbasis tahap) — bisa ditambahkan bila mau persis seperti spec.
3. **Berbagi data antar perangkat berbeda (HP ↔ laptop)**: gunakan fitur **☁ Sync** (Owner) yang sudah ada. Tanpa Sync, data hanya sinkron antar-tab di 1 browser/perangkat yang sama.
4. **Keamanan**: username & password disimpan lokal apa adanya (belum dienkripsi) — cocok untuk pemakaian internal tim, bukan publik. Gunakan password unik dan jangan sebar Kode Rahasia.
5. Untuk Packing, pesanan berstatus **Success** tetap bisa dilihat di **List Success** tetapi tidak bisa diubah lagi; dari list aktif (Packing/Transit) otomatis hilang.
6. Status pesanan kini **Packing → Transit → Success** (tanpa Deposit) agar sesuai `## Customer List` & `# Akun Packing`.

---

# Pembaruan (2026-07-13 sore)

## 1. Customer duplikat & tombol "Pindahkan ke Lainnya"
- **Nama + No HP yang sama kini TETAP ditambahkan** oleh AI Agent (dianggap order baru dari pelanggan lama). Ada catatan info bila terdeteksi sama dengan data lama. Bisa banyak entri sekaligus (tiap "Penerima:"/"Nama:" = 1 order).
- Di kolom **Status / Aksi** (peran Admin) ada tombol **↪ Lainnya** = **Pindahkan ke Pengiriman Lainnya** tanpa ketik ulang. Data (nama, no hp, alamat, kota, detail item→barang) otomatis dipindah ke tab Pengiriman Lainnya, dan hilang dari Customer List.

## 2. AI Agent Admin — Cashflow & Undo
- Admin **bisa mencatat cashflow** lewat AI Agent (mis. "beli jangkrik 50rb gecko stock pakan"), tapi **tidak bisa melihat** rekap Cashflow (tab Cashflow disembunyikan; hanya **Owner** yang melihatnya secara lifetime).
- Bila salah input, klik tombol **↩ Undo** (di sebelah tombol Kirim) atau ketik `undo` → input terakhir (cashflow **maupun** customer dari agent) otomatis dibatalkan.

## 3. Detail order — kolom Hewan dihapus
- Di **Detail**, "+ Baris" kini hanya **Item** dan **QTY** (kolom **Hewan dihilangkan**).

## 4. Data lifetime antar akun — Server IP (fase percobaan)
- Ditambah **`server.js`** + **`CARA JALANKAN SERVER.txt`**. Jalankan `node server.js` di 1 komputer, lalu buka **`http://<IP>:3000/`** di HP/laptop lain (1 WiFi sama).
- Dengan cara ini, saat **Admin** menginput ke Customer List, **Packing & Owner otomatis ter-update** (tersinkron tiap ±3 detik). Muncul badge **🟢 Server aktif** di pojok kanan atas.
- Data tersimpan di **`gama-data.json`** (backup file itu = backup semua data). Ini **last-write-wins**, cocok untuk tim kecil / percobaan.
- Jika file `.html` dibuka langsung (bukan lewat IP), aplikasi tetap jalan tetapi data hanya di perangkat itu (mode lokal).
- Sudah diuji otomatis: server (serve app + simpan/bagikan data) & klien (seed, kirim, tarik perubahan antar-perangkat) **lulus semua**.

> Catatan: `server.js` butuh **Node.js** terpasang di komputer server. Untuk akses dari luar jaringan (bukan 1 WiFi), nanti bisa di-hosting online — tahap berikutnya.

---

# Pembaruan lanjutan (2026-07-13 malam)

## 1. Success tidak muncul di list Packing (Admin)
- Tombol **✓ Success** dihapus dari list **Packing**. Success **hanya** bisa dilakukan dari list **Transit**. (Alur: Packing → Transit → Success.)

## 2. Edit lewat Detail + button Item (banyak item)
- **Tombol pensil (edit) dihapus** dari Daftar Order — tabel tidak bisa teredit langsung.
- **Detail kini bisa mengedit SEMUA** (Penerima, No Hp, Alamat, Kategori, Tanggal, Domisili, Price, Ongkir, Resi, dan Item) lalu **Save**.
- Form **Input Customer**: kolom **Order dihapus** & kolom Item tunggal diganti tombol **+ Item** (bisa banyak Item + QTY per order).
- **Pengiriman Lainnya** juga: tombol **+ Item** (Nama Barang, QTY, Deskripsi) langsung di form; Detail-nya juga bisa diedit semua + Save.

## 3. Pengiriman Lainnya ada di akun Packing
- Akun **Packing** kini punya tab **Pengiriman Lainnya**. Tabelnya dibuat **mirip tabel Customer List** (kolom + tombol 👁 Detail). Packing bisa lihat & buka Detail (input/hapus khusus Admin).

## 4. Akun Packing = hanya Daftar Order
- Di akun **Packing**, **Recap Customer**, **Recap YTD**, **Upload Resi**, dan **Input Customer disembunyikan** — hanya menampilkan **Daftar Order** (+ tab Pengiriman Lainnya).

## 5. Recap: YTD khusus Owner + dropdown bulan
- **Recap Customer — YTD** hanya tampil di akun **Owner** (disembunyikan di Admin).
- Ditambah **dropdown bulan Januari–Desember** pada Recap Customer (akun Admin & Owner): memilih bulan otomatis menampilkan Recap **Bulanan** untuk bulan itu.

> Semua perubahan di atas sudah diuji otomatis (41 pengujian UI + server + sinkron) — **lulus semua**.

---

# Pembaruan (2026-07-13 — revisi alur & perbaikan sinkron)

## Perubahan fitur
1. **Admin — list Packing tanpa tombol Success.** Success hanya bisa dari list **Transit**.
2. **Edit lewat Detail saja** (tombol pensil dihapus). **Detail bisa edit semua** field + **Save**. Form Input Customer & Pengiriman pakai tombol **+ Item** (banyak item); kolom **Order** dihapus.
3. **Detail kolom Hewan dihapus** — hanya **Item** & **QTY**.
4. **Akun Packing (customer): tanpa input Resi.** Tugasnya lihat orderan, jika sudah dipacking klik **Kirim → Transit** (langsung, tanpa resi). List **Success juga tidak ditampilkan** untuk Packing.
5. **Input Customer: kolom Resi dihapus.** Resi diisi saat pesanan di **Transit** (lewat Detail). **Admin WAJIB isi No Resi sebelum Success** — jika kosong, tombol Success ditolak.
6. **Owner tidak bisa mengedit Detail** (hanya lihat; tombol Save disembunyikan). Packing juga hanya lihat Detail customer.
7. **Data Customer List contoh dipulihkan** — bila daftar kosong, data contoh terisi ulang otomatis saat dibuka (backup demo).
8. **Pengiriman Lainnya kini punya alur Packing / Transit / Success** (persis Customer List):
   - **Packing** bisa **isi resi (opsional) atau skip**, lalu **Kirim → Transit** (Success tidak ditampilkan untuk Packing).
   - **Admin WAJIB isi No Resi** (lewat Detail) sebelum **Success** — jika kosong, ditolak.

## Perbaikan masalah sinkron (server IP)
- **BUG live update (harus refresh) — FIXED.** Penyebab: (a) data dari server yang tak lengkap (mis. tanpa `marketplace`) membuat tampilan error saat auto-refresh, sehingga update tidak muncul; (b) polling terlalu "hati-hati" saat kursor di kolom input. Sekarang **struktur data selalu dilengkapi** sebelum ditampilkan, polling **tiap 2 detik**, dan update langsung tampil **tanpa refresh**.
- **BUG Pengiriman Lainnya tidak masuk ke Packing — FIXED.** Akar masalahnya sama (data server tak lengkap → error). Kini pengiriman ikut tersinkron & langsung muncul di akun Packing.
- **Anti kehilangan data:** perangkat dengan data **tidak akan tertimpa** oleh server yang kosong (mencegah "data hilang semua").
- Diuji dengan **2 klien nyata + server sungguhan**: input di Admin langsung tampil di Packing tanpa refresh — **lulus**.

> Total pengujian otomatis putaran ini: **30 UI + 10 server + 7 sinkron-mock + 5 sinkron-nyata = semua lulus.**

---

# Pembaruan (2026-07-13 — Copy data, kategori/ongkir & upload resi pengiriman)

## 1. Tombol Copy di akun Packing (Customer List)
- Setiap baris (akun **Packing**) ada tombol **📋 Copy** untuk menyalin data customer dengan format WAJIB:

```
{Nama} / {No Hp}

Penerima : {Nama}
No Hp : {No Hp}
Alamat : {Alamat}
Provinsi : {Provinsi}
Kota/Kab : {Kota/Kab}
Kecamatan : {Kecamatan}
Kode Pos : {Kode Pos}

({Kategori}) / REG
```

- Agar terisi lengkap, data alamat kini disimpan **terpisah**: **Provinsi, Kota/Kab, Kecamatan, Kode Pos** (bukan digabung). AI Agent otomatis mengisi field-field ini saat menempel blok data customer; Admin juga bisa mengedit lewat **Detail** atau form Input Customer (kolom Domisili diganti Provinsi/Kota/Kecamatan/Kode Pos).
- Tombol Copy bekerja walau dibuka lewat IP `http://…` (pakai fallback bila clipboard browser diblokir).

## 2. Pengiriman Lainnya — Kategori (wajib) & Ongkir (opsional)
- Form & Detail Pengiriman Lainnya kini punya **Kategori** (pilih: Gecko/Dormice/Terrarium/Aksesoris/Lainnya — wajib) dan **Ongkir** (opsional). Kolom Kategori & Ongkir juga tampil di tabelnya.

## 3. Pengiriman Lainnya — Upload Resi
- Ditambah kartu **Upload Resi (xlsx/csv/pdf)** persis seperti Customer List. Kolom **Resi/AWB** & **Ongkir/Biaya Kirim** dibaca otomatis lalu ongkir tiap pengiriman diisi sesuai nomor Resi yang cocok (khusus Admin).

> Putaran ini diuji: **23 UI + 10 server + 7 sinkron-mock + 5 sinkron-nyata = semua lulus.**

---

# Pembaruan (2026-07-13 — Salin pengiriman, ongkir Success, format Salin, Owner List)

## 1. Tombol Salin di Pengiriman Lainnya
- Akun **Packing** kini punya tombol **📋 Salin** di Pengiriman Lainnya (sama seperti Customer List) untuk menyalin data dengan format yang sama.

## 2. Kolom Ongkir di Customer List (Success)
- Di list **Success** pada Customer List ditambah **kolom Ongkir**.

## 3. Perbaikan format tombol Salin/Copy
- Format Salin/Copy diperbaiki menjadi **template kosong** (label alamat dibiarkan kosong untuk diisi), baris pertama & kategori tetap terisi:

```
{Nama} / {No Hp}

Penerima :
No Hp :
Alamat :
Provinsi :
Kota/Kab :
Kecamatan :
Kode Pos :

({Kategori}) / REG
```

## 4. Pengiriman Lainnya di akun Owner (menu "List")
- Untuk **Owner**, menu **Customer List** diganti judul menjadi **List**. Di dalamnya ada pilihan (toggle) **Customer List** atau **Pengiriman Lainnya**.
- Owner **hanya bisa melihat** (tanpa tombol ubah/hapus/salin, Detail read-only, form & upload disembunyikan).

> Putaran ini diuji: **26 UI + 10 server + 7 sinkron-mock + 5 sinkron-nyata = semua lulus.**

---

# Pembaruan (2026-07-13 — format Salin final, UI HP, akun online/offline)

## 1. Format tombol Salin/Copy (final & benar)
- **Baris 1 = PENGIRIM tetap: `Andrew / 085163608850`** (tidak boleh diubah — nama & no hp pengirim).
- **Penerima s/d Kode Pos diisi otomatis dari detail Customer** (Penerima=nama, No Hp, Alamat, Provinsi, Kota/Kab, Kecamatan, Kode Pos).
- Baris terakhir `(Kategori) / REG` mengikuti kategori orderan. Contoh:

```
Andrew / 085163608850

Penerima : Budi
No Hp : 0812345
Alamat : Jl Test 5
Provinsi : Jabar
Kota/Kab : Bandung
Kecamatan : Coblong
Kode Pos : 40132

(Gecko) / REG
```
- (Untuk mengganti nama/no hp pengirim, ubah `GAMA_SENDER` di dalam file .html.)

## 2. Ramah HP + hapus Backup/Restore
- Tombol **Backup** & **Restore** dihapus dari header (data sudah aman lewat server sinkron).
- **UI diperbaiki untuk HP**: mencegah bisa di-zoom-out (halaman tidak melebar), mengecilkan padding/space kosong, dan mengompak kolom tabel & tombol di layar kecil (≤640px). Tabel yang panjang tetap bisa digeser ke samping di dalam kartunya.

## 3. Data akun tidak hilang + status Online/Offline
- **Akun tidak lagi hilang**: saat sinkron, daftar akun kini **digabung (union)** antar perangkat — akun tidak pernah tertimpa/terhapus oleh perangkat lain. (Menghapus akun: karena union, akun yang dihapus bisa muncul lagi dari perangkat lain — untuk fase percobaan diprioritaskan agar akun tidak hilang.)
- **Status Online/Offline**: di **Daftar Akun** (Owner), tiap akun menampilkan **🟢 Online** (aktif <70 detik) atau **⚪ Offline**. Tiap perangkat mengirim "denyut" (heartbeat) ke server tiap 30 detik. (Perlu mode server/IP; kalau dibuka lokal, hanya akun yang sedang dipakai yang Online.)

> Putaran ini diuji: **19 UI + 10 server + 7 sinkron-mock + 8 sinkron-nyata (termasuk cek akun-gabung & presence) = semua lulus.**

---

# Pembaruan (2026-07-13 — Pemasukan/Free Cashflow & perbaikan status Online)

## 1. Pemasukan & Free Cashflow di Dashboard Owner
- Dashboard Owner kini punya 2 kartu baru:
  - **Pemasukan** = total pemasukan dari Cashflow pada periode terpilih.
  - **Free Cashflow** = Pemasukan − Pengeluaran (kas bersih pada periode itu).
- Mengikuti filter periode (Harian/Bulanan/Kuartal/YTD) & kategori dashboard.

## 2. Perbaikan status Online/Offline (akun online tapi terbaca offline)
- **Akar masalah:** status dihitung dari selisih waktu, padahal **jam tiap HP bisa beda-beda** (skew). Kalau jam pengecek lebih cepat, semua akun jadi terbaca *offline* padahal online.
- **Perbaikan:** status kini dihitung **di server** (server yang menentukan "sudah berapa detik sejak aktif"), jadi **tidak terpengaruh jam HP** siapa pun. Diuji dengan owner ber-jam ngaco (+10 menit) → admin & packing tetap terbaca **🟢 Online**.
- Heartbeat dipercepat jadi **tiap 20 detik**, ambang online **90 detik**, dan **langsung mengirim status saat HP kembali dibuka** (visibility) — supaya lebih akurat di HP.
- Catatan: butuh **server versi baru** — jalankan ulang `node server.js` agar endpoint status yang diperbarui aktif.

> Putaran ini diuji: **22 UI + 10 server + 7 sinkron-mock + 10 sinkron-nyata (termasuk uji jam-ngaco) = semua lulus.**

---

# Pembaruan (2026-07-13 — Marketplace Packing & Pengiriman Marketplace)

## Alur baru
1. **Owner** upload **Order Marketplace** (seperti biasa) → orderan otomatis masuk ke papan **Marketplace** di akun **Packing** (status awal *Packing*).
2. **Akun Packing — tab "Marketplace"** berisi 3 sub-kolom:
   - **Packing**: menampilkan orderan **satu per satu**. Ada tombol **👁 Detail** (lihat resi + daftar produk & QTY), **🚚 Transit** (sudah dipacking → orderan berikutnya muncul otomatis), dan **⏸ Pending** (stok belum ada → masuk Pending, lanjut ke orderan berikutnya).
   - **Transit**: menampilkan **semua** orderan yang sudah dipacking/dikirim.
   - **Pending**: menampilkan orderan Pending **satu per satu** (bisa **↩ Kembali ke Packing**).
   - Tombol **🗑 Hapus Semua**: bila hari itu semua sudah dipacking, hapus papan. **Data keuangan Marketplace di akun Owner TETAP aman** (yang dihapus hanya penanda packing).
3. **Akun Owner — tab "Pengiriman"** berisi 3 sub-kolom **Packing / Transit / Success** untuk memantau status. Owner bisa menuntaskan Transit → **Success**.

## Penting (sesuai catatan)
- Orderan dengan **resi (No. Pesanan) yang sama digabung jadi 1** di akun Packing. Contoh: resi **JY1102740** berisi *Kalsium D3 20g ×1* dan *Gutload Premium 20g ×2* — di Owner tercatat 2 baris, tapi di **Packing tampil 1 orderan** dengan 2 produk & 1 resi (lihat lewat **Detail**). Produk **fix** sesuai List Order (tidak bisa ditambah).
- Orderan **tidak disimpan permanen** di akun Packing — hilang setelah **Hapus Semua** (papan kerja harian).

> Contoh alur teruji otomatis (resi JY1102740 dengan 2 produk) — **30 UI + 10 server + 7 sinkron-mock + 10 sinkron-nyata = semua lulus.**

---

# Pembaruan (2026-07-13 — Tracking ID, Pending→Transit, & UI Marketplace Owner)

## 1. Packing pakai Tracking ID, Owner pakai Order ID
- Saat upload Order Marketplace, **Tracking ID / No. Resi** ikut terbaca dari file.
- **Akun Packing**: orderan **digabung per Tracking ID (resi)** — beberapa Order ID yang **satu resi** menjadi **1 orderan** (mis. 2 order Owner berbagi resi JY1102740 → di Packing jadi 1). Kolom & Detail menampilkan **Tracking ID**.
- **Akun Owner** (Marketplace & Pengiriman): tetap pakai **Order ID / No. Pesanan** dan **tidak menampilkan Tracking ID**. (Saat Owner menuntaskan 1 order yang sepaket, seluruh order dengan resi sama ikut selesai.)

## 2. Pending langsung ke Transit
- Di akun Packing, orderan **Pending** kini tombolnya **🚚 Transit** (langsung ke Transit), bukan dikembalikan ke Packing.

## 3. Akun Owner — Marketplace lebih ringkas
- **Barang Marketplace** kini **bisa disembunyikan/ditampilkan** (tombol ▸/▾) — default disembunyikan agar tidak terlalu panjang.
- **Riwayat Marketplace** kini **berhalaman**: pilih **10 / 20 / 50 baris** per halaman (default 20) + tombol **‹ Sebelumnya / Berikutnya ›**. Jadi tidak menampilkan ratusan baris sekaligus (lebih ringan); tabel lebar tetap bisa digeser ke samping.

> Diuji otomatis (2 Order ID berbagi 1 Tracking ID JY1102740 + pagination) — **25 UI + 10 server + 7 sinkron-mock + 10 sinkron-nyata = semua lulus.**

## 4. Tombol "Copy Semua Resi" (akun Packing)
- Di sebelah **Hapus Semua** ada tombol **📋 Copy Semua Resi**. Menyalin **semua Tracking ID/Resi**, **1 per baris**, urut dari orderan **pertama ke terakhir** — siap di-print & digunting. Contoh hasil salin:

```
JY0279190249
JY0271902421
JY9082718942
JY0127129073
```

> Diuji: **27 UI + 10 server + 7 sinkron-mock + 10 sinkron-nyata = semua lulus.**

## 5. Orderan lama (belum dipacking) muncul lagi saat upload ulang
- Saat Owner upload Order Marketplace **lagi**, orderan yang **resinya sudah pernah diinput** (mis. kemarin) **tapi belum dipacking** akan **muncul kembali di akun Packing** — **tanpa** menambah baris baru di **Marketplace akun Owner** (data keuangan tidak ganda).
- Jika resi itu **sudah ada di papan Packing**, **tidak ditambahkan lagi**.
- Orderan yang **sudah dipacking** (pernah sampai Transit/Success) **tidak** dimunculkan lagi meski di-upload ulang.
- (Teknis: orderan yang sudah dipacking ditandai `packed`; papan Packing dedup per **resi**, data keuangan dedup per **Order ID + nama barang**.)

> Diuji otomatis end-to-end via upload CSV (upload → packing → Hapus Semua → upload ulang) — **17 pengujian khusus + 27 UI + 10 server + 7 sinkron-mock + 10 sinkron-nyata = semua lulus.**

---

# Pembaruan (2026-07-13 — Deskripsi per orderan)

- **Customer List** dan **Pengiriman Lainnya** kini punya kolom **Deskripsi** di tiap baris. Klik tombol **📝** pada baris untuk menamb/mengubah catatan (mis. "kirim pagi", "bubble wrap tebal", "titip pesan").
- **Semua akun (Owner, Admin, Packing) bisa mengubah** deskripsi — termasuk Owner & Packing yang biasanya hanya melihat.
- Deskripsi tersinkron antar perangkat & tidak hilang saat mengedit data lain.

> Diuji: **20 UI (3 peran × 2 papan) + 27 UI + 17 reupload + 10 server + 7 sinkron-mock + 10 sinkron-nyata = semua lulus.**

---

# Pembaruan (2026-07-15 — Bisa di-hosting online, semua akun tersambung)

**Tujuan:** aplikasi bisa dipublish online (bukan hanya 1 WiFi/LAN) sehingga semua akun di perangkat mana pun tersambung — **tanpa mengubah cara pakai/alur yang sudah ada**.

- **Akar masalah** kenapa dulu tidak nyambung saat online: sinkronisasi butuh **satu** server Node (`server.js`) yang **jalan terus** dan menyajikan aplikasi + `/api` dari **alamat yang sama**. Kalau diletakkan di *static hosting* (GitHub Pages, Netlify/Vercel static) atau *serverless* (mati-hidup), `/api` tak berjalan → tiap perangkat sendiri-sendiri.
- **`server.js` diperkuat untuk hosting** (alur klien tidak berubah, tetap pakai alamat relatif `/api`):
  - Penyimpanan data bisa diarahkan ke **persistent volume** lewat env **`DATA_DIR`** (atau `DATA_FILE`) → data & akun **tidak hilang** saat redeploy/restart.
  - **Simpan otomatis saat server dimatikan/redeploy** (tangani `SIGTERM`/`SIGINT`) + **tulis atomik** (tmp → rename) agar file data tidak rusak.
  - Endpoint **health check** `/healthz` & `/api/health` untuk platform hosting.
  - **Fallback SPA**: semua GET selain `/api` menyajikan aplikasi (buka domain langsung jalan).
  - Port & host dari env (`PORT`, `HOST`) — sudah cocok untuk Render/Railway/Fly/VPS.
- **File pendukung hosting ditambahkan:** `package.json` (`npm start` → `node server.js`), `Procfile`, `.gitignore`, dan panduan **`CARA HOSTING ONLINE.txt`** (langkah Render/Railway/VPS + tips volume permanen + keamanan).
- **Cara pakai singkat:** deploy folder ini ke host Node persisten → dapat domain (mis. `https://namamu.onrender.com/`) → **semua perangkat buka domain yang sama, login, otomatis tersambung**. Cek cepat: buka `https://DOMAIN/api/health` harus tampil `{"ok":true}`.
- **Catatan keamanan:** domain publik → jaga tetap privat (bagikan hanya ke tim), ganti password `owner` default setelah online.

> Diuji: **15 pengujian hosting baru (health, DATA_DIR, tulis atomik, SPA fallback, flush saat SIGTERM, persist antar-restart) + 10 server + 10 sinkron-nyata + 7 sinkron-mock + 27 UI + 20 deskripsi + 17 reupload = 106 pengujian, semua lulus.**
