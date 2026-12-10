# Integrasi Preview Analisa Rapor PBJ dengan Monitoring–ORBITA

Perubahan ini **tidak mengganti hasil Rapor yang sudah disimpan** dan tidak mengubah perhitungan skor ITKP. Rapor November tetap menggunakan angka historis November. Temuan Monitoring–ORBITA diberi label **hasil pemeriksaan terbaru**, bukan otomatis dianggap data historis bulan Rapor.

## Yang sudah tersedia di SIPPBJ

- `assets/rapor-orbita-preview-core.js`: menyusun ringkasan, memisahkan paket bertransaksi, paket sedang proses ORBITA, dan paket yang belum ditemukan transaksi/proses ORBITA.
- `app.js`: pembacaan Monitoring Realisasi memakai **mesin yang sama** dengan menu Monitoring; status ORBITA diambil dari bridge ORBITA existing dan hanya dilekatkan pada paket tanpa realisasi.
- Pertukaran data melalui `postMessage` **hanya** dari iframe Form Rapor di Panel Internal, dengan validasi `event.source`, origin Google Apps Script, dan sesi internal yang aktif. Tidak ada API publik baru untuk data ORBITA.
- `assets/rapor-orbita-preview-client.js`: tambahan skrip untuk Form Rapor, mengamati tombol Preview Analisa tanpa mengganti fungsi analisa bawaan.

## Satu pemasangan yang masih wajib di Google Apps Script

Sumber form **Rapor PBJ V.2 (Input Internal)** dipublikasikan dari Google Apps Script, bukan dari folder GitHub DASH-SIPPBJ. Kode Apps Script tersebut **tidak berubah hanya karena PR ini di-merge**.

Setelah meninjau PR ini dan menggabungkannya ke `main`:

1. Buka editor Google Apps Script **yang memang digunakan oleh form Input Rapor V.2**.
2. Pada halaman HTML tempat tombol `Preview Analisa` berada, sisipkan isi berkas `assets/rapor-orbita-preview-client.js` setelah fungsi Preview existing, di dalam tag `<script>` (hapus wrapper kalau kode HTML sudah menyertakannya). Lebih aman menyimpan salinan lokal di proyek Apps Script daripada merujuk JavaScript produksi dari URL eksternal.
3. Untuk uji sementara, alternatif satu baris sebelum `</body>` adalah:
   
   ```html
   <script src="https://pbjkotabogor.github.io/DASH-SIPPBJ/assets/rapor-orbita-preview-client.js"></script>
   ```

4. Deploy versi baru Google Apps Script setelah peninjauan. Jangan mengubah URL web app tanpa menyesuaikan route Panel Internal di DASH-SIPPBJ.
5. Buka **Panel Internal → Input Rapor PBJ**, pilih tahun, bulan dan Nama OPD. Tekan `Preview Analisa`. Hasil analisa bawaan tetap berfungsi; panel **Pemeriksaan Monitoring Realisasi & ORBITA** otomatis muncul di bawah tombol. Klik **Tambahkan Temuan ke Kesimpulan** hanya jika isinya sudah sesuai.

## Yang harus dicek sebelum aktif

- RUP yang sudah `ORBITA - Kaji Ulang Pokja` tetapi belum punya transaksi **tidak** disebut belum diproses; pemilihan berjalan, realisasi masih belum tercatat.
- RUP dengan kontrak/realisasi tetap dianggap bertransaksi, walaupun ORBITA sempat memiliki status aktif.
- Perubahan Kode RUP berstatus `Perlu Verifikasi`/`Perlu Penyesuaian` diberi catatan, **nilai tidak digabung otomatis**.
- Paket e-Purchasing di atas Rp200 juta yang belum ditemukan transaksi dan **belum ada status aktif ORBITA** masuk daftar pemeriksaan, tidak otomatis wajib mengajukan permohonan.
- Jika status ORBITA gagal dibaca, preview **tidak boleh menyimpulkan paket pasti belum diproses**.
- Jika tahun/OPD tidak cocok, tampilkan gagal cocok data, bukan angka nol seolah-olah tidak ada paket.
- Rapor bulan sebelumnya dan hasil QC tidak berubah tanpa tindakan pengguna.

## Batasan

Data Monitoring Realisasi dan status ORBITA yang ditarik saat Preview merupakan kondisi **saat pemeriksaan**, bukan potret historis pada akhir periode Rapor. Modul ini tidak menjanjikan status real-time detik per detik; tetap mengikuti pembaruan sumber dan jeda cache.

Pengujian otomatis menutup logika pengelompokan dan validitas JavaScript. Kinerja nyata serta tampilan akhir Form Rapor Apps Script harus diuji setelah sumber form Apps Script terbaru terpasang; file Form Rapor yang tersedia sebagai referensi lama tidak sama dengan versi V.2 sekarang.
