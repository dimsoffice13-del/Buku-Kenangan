# Panduan Mengedit Buku Kenangan Interaktif

Semua tulisan, foto, lagu, dan PIN buku diatur di **satu file saja**: `config.js`.

## 1. Cara Mengganti Foto
1. Siapkan foto-foto Anda (format `.jpg`, `.jpeg`, `.png`, atau `.webp`).
2. Masukkan semua foto ke dalam folder:
   `assets/images/`
3. Buka file `config.js` menggunakan Notepad, VS Code, atau editor teks apa saja.
4. Ganti path gambar sesuai nama file foto Anda, misalnya:
   ```js
   photo: "assets/images/foto-sampul.jpg",
   ```

## 2. Cara Mengedit Tulisan & Cerita
Di dalam `config.js`, setiap bagian sudah diberi label yang jelas:
- `lockScreen`: Mengubah kode **PIN / Tanggal Spesial** (default: `"1402"`), pesan petunjuk, atau menonaktifkan kunci (`enabled: false`).
- `frontCover` & `backCover`: Judul kaligrafi sampul depan & belakang serta inisial segel lilin.
- `heartPage`: 12 foto mini yang membentuk simbol hati (`♥`) dan teks di tengahnya.
- `polaroidPage`: 2 kartu Polaroid beserta tanggal, lokasi, dan cerita saat diklik.
- `storyPage`: Halaman "Hari saat kutemukan dirimu..." beserta potongan foto mata & cerita 2 kolom.
- `cutoutPage` & `portraitPage`: Halaman foto estetik dan potret utama + 3 filmstrip mini.
- `poemPage`: Daftar "Hal-Hal Kecil yang Kusuka Darimu".
- `placesPage`: Pin lokasi kenangan (Anda bisa mengatur posisi `top` dan `left` dalam persen).
- `vinylPage`: Judul lagu dan daftar 5 lagu pada piringan hitam.
- `envelopePage` & `finalLetterPage`: Isi surat di dalam amplop bersegel hati dan surat penutup.

## 3. Cara Memasang Lagu MP3 Sendiri
1. Masukkan file `.mp3` Anda ke dalam folder `assets/audio/` (contoh: `assets/audio/about-you.mp3`).
2. Di `config.js` pada bagian `vinylPage.tracks`, isi `audioSrc`:
   ```js
   audioSrc: "assets/audio/about-you.mp3",
   ```
3. Jika `audioSrc` dibiarkan kosong `""`, pemutar vinyl akan otomatis memainkan melodi kotak musik lembut bawaan.

## 4. Cara Membuka & Membagikan ke Pasangan
- **Langsung di laptop/PC:** Klik ganda file `index.html` untuk membukanya di browser.
- **Dibagikan sebagai link (HP & Laptop):** Upload seluruh folder `flipbook-kenangan` ini ke layanan gratis seperti **Vercel**, **Netlify Drop** (tinggal drag & drop folder), atau **GitHub Pages**, lalu kirimkan link-nya!
