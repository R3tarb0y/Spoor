# Spoorter Club / Signal / Control Room

## Batas operasi

Gunakan domain HTTPS dan PostgreSQL baru untuk klub; jangan memakai database proyek lain. Tidak ada password default. Situs publik tetap berjalan tanpa database, tetapi endpoint klub menolak permintaan (503). Toko tetap Coming Soon: desain, mockup dan rencana pembayaran dipertahankan, tanpa transaksi atau API checkout. Jangan aktifkan penjualan dengan mengubah UI saja.

## Menjalankan

Ikuti build React dan virtualenv di RUNBOOK.md. Pasang `server/requirements.txt`. Masukkan `DATABASE_URL` dalam format `postgresql+psycopg://` melalui secret manager, dengan `sslmode=verify-full` dan CA untuk database jaringan. Gunakan akun terpisah berhak minimum. Skema dibuat saat aplikasi pertama kali terhubung; buat backup dan gunakan migrasi yang ditinjau untuk perubahan skema berikutnya. `SECRET_KEY` harus acak, minimal 32 byte, sama di semua proses. `SITE_ORIGIN` adalah origin HTTPS persis tanpa slash akhir. Jangan pakai `CLUB_TESTING` atau `SPOOR_LOCAL_INBOX` di produksi. Validasi Host dan TLS di reverse proxy. Jangan aktifkan `TRUST_ONE_PROXY` jika tidak tepat satu proxy tepercaya.

Jalankan `gunicorn --workers 2 --threads 3 --bind 127.0.0.1:8794 'server.app:create_app()'` dan `python -m server.worker` dari root, dengan interpreter venv yang sama dan supervisor untuk masing-masing. Atau `docker compose --profile club up --build -d` dengan PostgreSQL eksternal. Periksa `/healthz`, `/api/feed` dan pastikan antrean diproses; HTTP 200 health saja bukan bukti pengiriman. Pekerja memakai antrean PostgreSQL dengan penguncian SKIP LOCKED, tanpa kebutuhan Redis. SMTP TLS port 465: `MAIL_FROM`, `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, `BOOKING_TO` untuk booking dan `TEST_RECIPIENT` untuk email uji internal saja. Kredensial tidak boleh disimpan di file publik, Git, atau VITE_*.

## Operasional

- `/club`: akses anggota. `/privacy`: keterangan pengolahan data. `/control`: login staf. `STAFF_JSON` hanya pada proses web, bukan worker. Kelola akses di luar aplikasi dengan peran owner, editor atau moderator. Gunakan akun individual, ubah password dan rahasia MFA bila akses berganti. Jangan membagikan screenshot kode atau tautan login.
- Publikasi berita, rilisan, jadwal gig, tautan foto dan konten anggota memakai jam lokal browser yang dikirim sebagai UTC. Untuk setlist, satu pilihan per baris. Menarik konten tidak berarti menghapus arsip. Tautan tujuan bukan penyimpanan privat: gunakan tautan berjangka waktu untuk materi sensitif.
- Signal: tentukan topik dan kota opsional, periksa jumlah audiens, kirim uji internal dan cek isi serta tautan, baru owner menjadwalkan email. Kota dipilih dengan pencocokan persis tanpa beda huruf besar-kecil. Persetujuan diperiksa ulang saat mengirim. Pembatalan hanya menghentikan sisa antrean. Pesan yang diterima SMTP belum tentu masuk inbox. Kesalahan jaringan dapat mengakibatkan pengiriman ganda bila konfirmasi gagal setelah SMTP menerima pesan; monitor dan rekonsiliasi.
- Sebelum rilis: audit konten, tinjau kebijakan PDP/retensi dan dukungan penghapusan, atur SPF/DKIM/DMARC, pencatatan bounce dan complaint serta suppression di layanan pengirim, uji pemulihan backup, rate limit di proxy dan monitor status antrean. Jangan log data formulir, isi email, atau token. Jangan kirim broadcast sungguhan saat pengujian.
