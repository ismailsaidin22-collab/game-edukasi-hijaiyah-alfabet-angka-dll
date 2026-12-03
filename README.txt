GAME EDUKASI (PWA) - IZUHA COMPANY TEAM ©2026

Isi:
  index.html            aplikasi (satu file)
  manifest.webmanifest  data aplikasi untuk dipasang di layar utama
  sw.js                 service worker (mode offline)
  icons/                ikon 192, 512, dan maskable

Cara memasang:
1. Unggah SEMUA isi folder ini ke hosting/domain (harus HTTPS), misalnya
   https://domain-anda.com/game-edukasi/
   (service worker tidak jalan jika file dibuka langsung dari penyimpanan HP/komputer).
2. Buka alamat itu di Chrome HP, lalu pilih menu titik tiga > "Pasang aplikasi"
   atau "Tambahkan ke layar utama".
3. Buka sekali saat online agar semua file dan font tersimpan; setelah itu bisa dipakai offline.

Catatan:
- Kata sandi masuk ada di index.html pada baris: var PASS="izuha2026";
  Ganti sesuai kebutuhan. Ini pengaman sederhana, bukan keamanan penuh.
- Setelah mengubah index.html, naikkan nomor VERSI di sw.js (misal game-edukasi-v2)
  agar pengguna mendapat versi terbaru.
- Suara nama huruf memakai suara bawaan perangkat (Text-to-Speech); suara Arab
  tergantung perangkat.
