# Undangan Online Tiga Bulanan Bali

Tema dibuat mengikuti referensi yang diberikan:
- Elegant dan cinematic
- Dominan dark maroon / cokelat gelap
- Aksen gold
- Typography serif elegan
- Cover dengan tombol "Buka Undangan"
- Countdown
- Detail acara
- Galeri foto
- RSVP
- Amplop digital
- Tombol Google Maps
- Musik background opsional
- Responsive untuk HP dan desktop

## Struktur folder

undangan_3_bulanan_bali/
├── index.html
├── style.css
├── script.js
└── assets/
    ├── cover.jpg
    ├── baby.jpg
    ├── gallery-1.jpg
    ├── gallery-2.jpg
    ├── gallery-3.jpg
    └── gallery-4.jpg

## Cara menggunakan

1. Buka `script.js`.
2. Cari bagian `CONFIG`.
3. Ganti:
   - nama bayi
   - tanggal lahir
   - tanggal acara
   - waktu
   - alamat
   - link Google Maps
   - bank
   - nomor rekening
   - nama pemilik rekening
4. Masukkan foto Anda ke folder `assets/` dengan nama file sesuai struktur.
5. Jika ingin musik, masukkan `music.mp3` ke folder utama dan ubah:
   `musicFile: "music.mp3"`
6. Buka `index.html` di browser.

Catatan:
- Untuk publikasi online, folder ini bisa diunggah ke GitHub Pages, Netlify, Vercel, atau hosting biasa.
- RSVP saat ini hanya menampilkan konfirmasi di halaman. Jika ingin data RSVP masuk ke WhatsApp/Google Sheets/database, bagian ini dapat dikembangkan.
