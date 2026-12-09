CARA MEMASANG LAGU ROMANTIS MP3 PILIHANMU SENDIRI (5 HALAMAN):

1. Taruh sampai 5 file lagu MP3 ke folder `public/music/` ini, misalnya:
   - halaman-1.mp3  (untuk halaman Hari-H & Dulu-Kini)
   - halaman-2.mp3  (untuk halaman Slide 24 Foto)
   - halaman-3.mp3  (untuk halaman Surat & Kartu Gosok)
   - halaman-4.mp3  (untuk halaman Kue & Harapan)
   - halaman-5.mp3  (untuk halaman Kupon Honey Bee)

2. Buka `src/config/birthday.js`, cari bagian `soundtrack.tracks`, lalu isi `mp3Src` masing-masing halaman:
   contoh: `mp3Src: '/music/halaman-1.mp3'`
   dan ganti `title` dengan judul lagu aslinya.

3. Jika `mp3Src` masih dikosongkan (`''`), website otomatis memutar 5 melodi kotak musik romantis bawaan yang berbeda di setiap halaman tanpa error!
