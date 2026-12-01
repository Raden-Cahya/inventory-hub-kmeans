# Inventory Hub: Analitik Persediaan UMKM dengan K-Means

Aplikasi web untuk memantau dan mengklasifikasikan perputaran stok barang UMKM Kartika Water secara otomatis. Proyek skripsi S1 Sistem Informasi, Universitas Gunadarma (2026).

## Masalah
Pencatatan stok manual menyebabkan penumpukan barang yang kurang laku (*dead stock*) dan kekosongan stok pada produk yang laris (*fast moving*).

## Yang Saya Kerjakan
- Mengolah **1.428 baris** data transaksi penjualan (Januari–Juni 2026, **15 produk**) dari 4 sheet Excel: *Master Produk*, *Laporan Stok Gudang*, *Data Pembelian*, dan *Data Penjualan*.
- Membersihkan data (ETL): cek nilai kosong (*missing values*), hapus duplikat, normalisasi format kode barang (*uppercase* & *trimming*), serta kalkulasi stok akhir otomatis.
- Mengelompokkan produk menjadi **Fast Moving**, **Slow Moving**, dan **Dead Stock** menggunakan **K-Means Clustering** ($K = 3$, divalidasi dengan *Elbow Method*), mengikuti metodologi **CRISP-DM**.
- Evaluasi model: **Silhouette Coefficient 0,9289** (*Strong Structure*). Catatan: model menggunakan satu fitur utama (kuantitas penjualan) pada 15 produk.
- Membangun dashboard interaktif (*bar chart* dan *donut chart*), fitur unggah laporan Excel/CSV otomatis, daftar inventori dengan filter kategori, serta ekspor laporan PDF.
- Pengujian sistem: **Black-Box Testing** (100% valid pada 12 skenario operasional & superadmin) dan **User Acceptance Test (UAT)** bersama pemilik UMKM.

## Hasil
Dari **15 produk** yang dianalisis, sistem memetakan distribusi stok sebagai berikut:
- **Fast Moving (6 produk / 40%):** Vit Refill Galon, Aqua Botol 600ml (Dus), Aqua Refill Galon, Aqua Botol 1500ml (Dus), Vit Botol 600ml (Dus), dan Pristine Refill Galon.
- **Slow Moving (6 produk / 40%):** Aqua Galon + Isi, Vit Botol 1500ml (Dus), Pristine Botol 600ml (Dus), Vit Galon + Isi, Pristine Botol 1500ml (Dus), dan Pristine Galon + Isi.
- **Dead Stock (3 produk / 20%):** Vit Botol 400ml (Dus), Aqua Botol 330ml (Dus), dan Pristine Botol 400ml (Dus).
- **Rekomendasi pengadaan:** Memprioritaskan anggaran pembelian untuk menjaga ketersediaan stok pada 6 produk *Fast Moving* agar terhindar dari kekosongan (*out of stock*), menahan kuantitas pembelian pada produk *Slow Moving*, serta menghentikan sementara pengadaan 3 produk *Dead Stock* guna mencegah penumpukan modal di gudang.

## Teknologi
Python, Django, Pandas, NumPy, Scikit-Learn, SQLite, Chart.js, Microsoft Excel.

## Tampilan
> *Catatan: Situs demo (`inventoryhub.site`) sudah tidak aktif. Dataset asli pelanggan tidak disertakan di repositori ini demi menjaga privasi data UMKM.*

## Cara Menjalankan
```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
