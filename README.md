# CV. Paramitha Wijaya Sejahtera: situs katering

Situs https://paramithaklaten.company/ untuk katering pabrik, kantor, instansi, dan acara di Klaten dan Soloraya. Statis, tanpa framework, dihosting di GitHub Pages dari cabang `main`.

## Isi

- `index.html`: beranda. CSS dan JavaScript ada di dalam file (inline), termasuk kalkulator gramasi nasi box dan data klien.
- Halaman layanan dan wilayah di akar repo (`nasi-box.html`, `katering-pabrik.html`, `katering-klaten.html`, dan lainnya), `blog/` untuk artikel, `peta-situs.html` untuk peta situs bagi pengunjung.
- `sitemap.xml`, `robots.txt`, `llms.txt`: untuk mesin pencari. Berkas `google...html` dan `*.txt` bernama 32 karakter adalah berkas verifikasi kepemilikan situs. Jangan dihapus.
- `images/`: foto dan logo yang dipakai halaman (WebP, sebagian JPG). `icons/`, `og-image.jpg`, `favicon.ico`: ikon dan gambar berbagi.
- `font-*.woff2`: font lokal (Inter, Playfair Display, JetBrains Mono, Plus Jakarta Sans). Tidak ada font dari CDN.
- `sw.js` dan `manifest.webmanifest`: service worker dan PWA (cache offline).
- `404.html`, `CNAME`: halaman galat dan domain.

## Mengubah situs

1. Edit berkas, commit ke `main`. Pages memperbarui situs dalam sekitar satu menit.
2. Jika daftar berkas atau isi halaman berubah, naikkan `VERSION` di `sw.js` (contoh `v25-2026-12-09`), supaya pengunjung mendapat cache baru.
3. Cek di layar HP 360 px dan desktop, tanpa error di konsol.

## Aturan isi

- Tidak ada klaim harga, rating, atau sertifikat yang tidak ditunjukkan dokumennya.
- Jangan menampilkan nomor NIB, NPWP, KTP, atau dokumen legal di situs tanpa persetujuan pemilik.
- Hanya foto asli milik usaha. Tidak ada testimoni karangan.
- Repo tetap publik (Pages bergantung padanya).
