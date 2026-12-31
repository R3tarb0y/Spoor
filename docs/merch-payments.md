# Merch SPOOR / rancangan pembayaran — belum aktif

## Sekarang
`#/merch` adalah pengumuman saja. Tidak ada transaksi, reservasi, nomor rekening, pengambilan alamat, atau checkout. `MerchPreview.jsx` menggantikan `Shop.jsx` dan `Cart.jsx` di React. Aset sumber tetap di `encore-src/media/`. Tiga mockup dikecualikan dari build Vite; build bukan kontrol akses atas repositori atau HTML lama. Harga dan SKU konsep dalam catalog.js bukan data penjualan. Jangan pakai ulang keranjang lama sebagai pesanan.

## Pilihan awal untuk Indonesia
Gunakan hosted checkout satu penyedia (kandidat: Midtrans Snap atau Xendit). Utamakan QRIS dan virtual account; e-wallet bila disetujui merchant. Pilih setelah verifikasi onboarding, biaya transaksi/refund, pencairan, kedaluwarsa, dukungan webhook dan sandbox. Jangan memproses kartu, PIN, atau OTP sendiri.

## Kontrak yang perlu diimplementasikan sebelum membuka toko
1. Backend punya sakelar penjualan default OFF. UI membaca ketersediaan dari server. Saat OFF tolak order baru, tetapi webhook dan refund order lama tetap berjalan.
2. Katalog server berisi varian, harga integer IDR, berat, stok atau kuota pre-order, estimasi pengiriman dan status rilis. Pisahkan stok siap kirim dari pre-order. Tampilkan kebijakan pembatalan/refund, ongkir dan total sebelum konfirmasi.
3. POST /api/orders menerima ID varian, kuantitas, pilihan kirim dan data pengiriman minimum. Wajib idempotency key per percobaan. Hitung harga, diskon dan ongkir di server. Simpan snapshot, reservasi stok dan tenggat dalam transaksi PostgreSQL. Jangan percaya harga dari browser.
4. Server membuat sesi hosted checkout dengan referensi pesanan unik. Simpan ID provider, waktu kedaluwarsa dan total. Hanya alihkan ke domain provider yang diizinkan. Jika timeout, cek status sebelum membuat sesi lagi. Halaman kembali bukan bukti lunas.
5. Verifikasi webhook via SDK resmi sesuai provider, cek ulang status via API, cocokkan merchant, order, mata uang dan jumlah. Deduplikasi ID event dan pembayaran secara atomik. Event lama tidak boleh menurunkan status. Jika hasil meragukan, tahan pemenuhan untuk rekonsiliasi.
6. Pembayaran: pending → paid / expired / cancelled / failed. Refund dari paid → refund_pending → refunded atau tinjau manual. Pemenuhan terpisah: held → confirmed → shipped → delivered. Lepas reservasi sekali saat kedaluwarsa dikonfirmasi; pembayaran terlambat masuk antrean manual. Konfirmasi email dan pengiriman hanya sekali setelah paid terverifikasi. Sediakan rekonsiliasi berkala jika webhook terlewat.
7. Status pesanan hanya untuk pemilik terautentikasi atau tautan rahasia terbatas waktu. Data alamat dan kontak di server, bukan localStorage atau log. Kredensial sandbox dan produksi terpisah di secret manager. Admin ber-MFA, otorisasi per peran, audit refund. Terapkan HTTPS, batas request dan kebijakan retensi.

## Gerbang rilis
Tes sandbox: stok terakhir diperebutkan, klik ganda, manipulasi harga, callback palsu, webhook berulang/tidak urut, timeout, pembayaran terlambat, kegagalan email, refund, serta penutupan kembali toko. Pastikan kecocokan laporan settlement dan notifikasi sebelum transaksi nyata. Peluncuran butuh persetujuan pemilik, katalog final, akun merchant terverifikasi, kebijakan privasi dan prosedur dukungan. Jangan aktifkan lewat perubahan tampilan saja.
