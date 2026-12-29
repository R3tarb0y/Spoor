# SPOOR — Encore

Buka `encore.html` langsung atau jalankan `python -m http.server 8793 --bind 127.0.0.1` lalu buka http://127.0.0.1:8793/encore.html. Spotify butuh internet. Foto tidak perlu diunduh terpisah.

## Sumber
Edit `encore-src/index.html` (templat, bukan halaman jadi), `site.css` dan `app.js`. `live.js` memuat daftar konser, urutan foto, dan pita merah; `live.css` mengatur tampilannya. `archive.js` untuk arsip; `record.*` untuk Spotify; `swipe.*` untuk navigasi sentuh. `base.css` dan `three.min.js` adalah dependensi siap pakai.

Jalankan `python encore.py` dari folder proyek setelah perubahan. Python 3, tanpa npm. Output `encore.html` akan ditimpa. Folder `assets/live` berisi salinan web tanpa metadata pribadi. Foto resolusi asli tidak disertakan. Bila perlu, `python prepare-photos.py PATH_ZIP_ASLI` dengan Pillow memproses ulang 12 foto ZIP ini dengan urutan nama tetap.

## Uji
Jalankan server seperti di atas. Perlu Playwright Python dan Chrome. Buat direktori dogfood-output/screenshots jika belum ada. Jalankan `python live-test.py`, `python gallery-check.py`, `python encore-test.py`, `python record-test.py encore.html` dan `python record-mobile.py encore.html`. Dua terakhir perlu akses Spotify.
