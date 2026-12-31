# SPOOR — Organized Chaos

Website interaktif band alternative rock SPOOR dari Jakarta. Dengarkan **Smoking Kills** dengan vinyl yang mengikuti pemutar Spotify, buat poster, atau buka panggung **Crawling Back Home** untuk bermain dengan pedal dan stem audio.

![Tampilan desktop SPOOR dengan Chaos Mode aktif](docs/chaos-mode.jpg)

## Mulai cepat

Gunakan Node.js 24, Python 3.13+, dan Chrome untuk pengujian browser. Dari direktori utama di Linux:

```sh
(cd web && npm ci --ignore-scripts && npm test && npm run build)
python3 -m venv .venv
.venv/bin/python -m pip install -r server/requirements.txt
.venv/bin/gunicorn --bind 127.0.0.1:8794 --workers 2 --threads 3 'server.app:create_app()'
```

Buka **http://127.0.0.1:8794/**. Aktifkan **Chaos** lewat tombol di header atau tekan **C**. Pilihan tersimpan di browser. Efek 3D dimuat saat diperlukan dan menghormati preferensi pengurangan gerakan.

## Isi repositori

| Lokasi | Fungsi |
| --- | --- |
| `web/src/encore/` | Komponen React, tampilan zine, panggung audio, dan efek Three.js |
| `server/` | Flask, penyajian aset, dan API booking |
| `assets/live/` dan `encore-src/media/` | Foto konser, potret, font, logo, dan audio |
| `web/tests/` dan `tests/` | Uji komponen, interaksi browser, serta perbandingan dengan Encore asli |
| `encore.html` dan `encore.py` | Versi HTML mandiri untuk referensi dan pengujian, bukan aplikasi utama |

## Sebelum rilis

- Spotify perlu koneksi internet dan mungkin hanya menyediakan pratinjau. File audio panggung diproses di browser.
- [Spoorter Club, Signal dan Control Room](docs/club-launch.md) memakai PostgreSQL dan worker. Tanpa konfigurasi database dan email, keanggotaan tidak aktif dan booking menyediakan alternatif DM. Panel admin tidak memiliki akun bawaan.
- Merch masih **Coming Soon**, tanpa pemesanan atau pembayaran. Lihat [rancangan pembayaran](docs/merch-payments.md).
- Gunakan server Python untuk aplikasi lengkap. GitHub Pages sendiri tidak menjalankan API booking. Jangan memasukkan kredensial dalam Git atau variabel `VITE_*`.

Lihat **[panduan operasi dan pengujian](RUNBOOK.md)** untuk Docker Compose, HTTPS, konfigurasi email, dan pemeriksaan sebelum rilis.
