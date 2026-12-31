# SPOOR — React + Flask

Landing page baru: `web/src` (React, Vite), `server/app.py` (Flask), foto yang dipakai dari `assets/live` dan `encore-src/media`. Tidak perlu membuat encore.html. Vite menyalin aset publik saat build; gunakan hasil build lewat Gunicorn, bukan server direktori. Kode situs lama tidak dilayani. Entri `web/src/main.jsx` memakai komponen `web/src/encore/` dan modul interaksi dari versi Encore. Panggung multistem, Chaos 3D, stiker geser, galeri `#/galeri`, toko `#/merch`, dan profil kembali tersedia. Wall dan pass menggunakan PostgreSQL melalui `/club`; lihat [panduan klub](docs/club-launch.md) untuk aktivasi, pengiriman dan moderasi. Perbandingan opsional dengan berkas HTML lama dari checkout: `python tests/parity_assets.py file:///lokasi/encore.html http://127.0.0.1:8794/`. Tes panggung: `python tests/parity_stage.py http://127.0.0.1:8794/`. Merch hanya Coming Soon. Aset sumber tetap ada; tidak ada keranjang aktif. Lihat docs/merch-payments.md.

## Build dan jalankan (Linux, Node 24, Python 3.13+)

```sh
(cd web && npm ci --ignore-scripts && npm test && npm run build)
python3 -m venv .venv
.venv/bin/python -m pip install -r server/requirements.txt
.venv/bin/gunicorn --workers 2 --threads 3 --bind 127.0.0.1:8794 'server.app:create_app()'
```

Buka http://127.0.0.1:8794/. `GET /healthz` mengukur respons proses saja, bukan kesiapan email. Jangan jadikan server dev Vite sebagai server publik. Alternatif satu host: `docker compose config -q` lalu `docker compose up --build -d` setelah menghentikan layanan lokal di port yang sama. Image tidak perlu memuat sumber React atau kredensial. State SQLite di volume /state, filesystem lain read-only kecuali tmpfs. Gunakan runtime non-root di host juga.

## Konfigurasi rilis

- Pasang reverse proxy TLS. Arahkan domain resmi ke loopback port 8794. Terapkan HSTS hanya setelah domain dan sertifikat benar. Batasi body dan laju di proxy. Pertahankan header CSP. Jangan melayani direktori repo, .env, atau berkas Python.
- Atur `SITE_ORIGIN` persis seperti origin HTTPS tanpa slash akhir, `BOOKING_TO`, `MAIL_FROM`, `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD` di pengelola rahasia hosting. Gunakan SMTP TLS implisit port 465 dengan pengirim terverifikasi. Jangan simpan password di Git, JS, gambar container, atau variabel VITE_*.
- `TRUST_ONE_PROXY=1` hanya jika satu proxy menimpa X-Forwarded-For dengan IP klien dan port aplikasi tak bisa diakses langsung. Tanpanya seluruh pengunjung di belakang proxy berbagi kuota. `BOOKING_STATE` menunjuk direktori privat yang dapat ditulis. Kuota SQLite: 3 per IP, 40 total per 10 menit. IP lama dibersihkan saat permintaan berikutnya. Gunakan limiter bersama untuk multi-host. Periksa kebijakan privasi dan retensi sebelum publikasi.
- SMTP belum disetel: HTTP 503 dan alternatif DM. HTTP 202 hanya berarti SMTP menerima pesan. Uji balasan dan inbox asli, SPF/DKIM/DMARC, kegagalan SMTP, pemantauan dan rollback sebelum mengalihkan trafik. Jangan merekam isi formulir dalam log. Spotify baru dimuat saat diklik. Integrasi iframe bergantung pada pesan pemutar, uji ulang jika Spotify berubah.

## Verifikasi

```sh
(cd web && npm test && npm audit)
.venv/bin/python -m pip install playwright aiosmtpd
.venv/bin/python -m unittest server.test_app
.venv/bin/python -m tests.mail_flow
.venv/bin/python tests/browser.py
.venv/bin/python tests/chaos_ui.py
.venv/bin/python tests/parity_stage.py http://127.0.0.1:8794/
.venv/bin/python tests/parity_assets.py "file://$PWD/encore.html" http://127.0.0.1:8794/
.venv/bin/python tests/spotify.py
```

Tes browser memakai Chrome. SMTP tes di loopback 18726, bukan alamat nyata. Tes di folder `tests/` selain `mail_flow` memakai server lokal aktif di 8794; Spotify butuh internet. Untuk produksi jalankan pemeriksaan ulang dependensi dan image sesudah perubahan, gunakan image terverifikasi dan kunci versi dependensi transitif sesuai platform.