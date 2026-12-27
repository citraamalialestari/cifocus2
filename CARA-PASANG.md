# IELTS Cifocus: cara memasang

© 2026 CAL. Semua hak dilindungi. Ketentuannya ada di file `LICENSE`.

Aplikasi latihan IELTS Academic untuk pemakaian pribadi. Semua soal buatan sendiri, bukan soal resmi. Tidak berafiliasi dengan IELTS, British Council, IDP, atau Cambridge.

## 1. Ekstrak ZIP
GitHub tidak membuka ZIP, jadi ekstrak dulu.
- iPhone: buka aplikasi File, ketuk file ZIP. Folder `ielts` akan muncul.
- Komputer: klik kanan, lalu Ekstrak.

Semua file sengaja ditaruh dalam satu folder tanpa subfolder, supaya bisa diunggah dari iPhone juga.

## 2. Unggah ke GitHub
**Cara A, paling mudah: repository baru**
1. Di github.com, buat repository baru bernama `ielts`. Pilih Public (GitHub Pages gratis membutuhkan repository publik).
2. Buka Add file > Upload files.
3. Pilih SEMUA isi folder `ielts` (bukan foldernya), lalu Commit changes.
4. Buka Settings > Pages. Pada Branch pilih `main` dan `/ (root)`, lalu Save.
5. Tunggu 1-3 menit. Alamatnya: `https://NAMA-ANDA.github.io/ielts/`

**Cara B: subfolder di repository yang sudah ada**
1. Add file > Create new file. Ketik nama `ielts/catatan.txt`, isi satu huruf, lalu Commit. Folder `ielts` terbentuk.
2. Masuk ke folder `ielts`, lalu Add file > Upload files dan pilih semua isi folder.
3. Alamatnya: `https://NAMA-ANDA.github.io/NAMA-REPO/ielts/`

File `.nojekyll` bisa saja tersembunyi di iPhone. Tidak apa-apa bila tidak ikut terunggah.

## 3. Pasang di iPhone
1. Buka alamat tadi di **Safari** dan tunggu berandanya muncul.
2. Ketuk Bagikan > Tambah ke Layar Utama > Tambah.
3. Buka dari ikon baru **sekali saat online**, tunggu sekitar 10 detik. Setelah itu bisa offline.
4. Suara lebih bagus: Pengaturan > Aksesibilitas > Konten Lisan > Suara > Inggris. Unduh Daniel atau Kate (UK) dan Samantha (US), lalu tutup dan buka lagi aplikasinya.

## Yang perlu diketahui
- Skor, draf, dan catatan hanya tersimpan di iPhone Anda. Data di Safari dan di ikon layar utama terpisah. Buat cadangan rutin di Progres > Unduh cadangan.
- Situsnya publik bagi yang tahu alamatnya, tetapi tulisan dan skor Anda tidak ikut terunggah.
- Nama penyimpanan memakai awalan `ielts2_` dan cache `ielts2-v1`, jadi tidak bentrok dengan aplikasi lain.
- Memperbarui aplikasi: unggah ulang file yang berubah, lalu buka aplikasinya dua kali saat online.

## Kalau Anda sudah memasang versi sebelumnya
Unggah ulang semua file (GitHub akan menimpa yang lama). Skor dan draf Anda tetap aman. Buka aplikasinya saat online, tunggu 10 detik, tutup sepenuhnya, lalu buka lagi.

### Mengganti ikon lama menjadi ikon burung
iPhone tidak memperbarui ikon yang sudah terpasang. Menghapus ikon juga menghapus progres di dalamnya, jadi ikuti urutan ini:
1. Buka aplikasi dari ikon lama: Progres > Unduh cadangan. Pastikan filenya tersimpan di aplikasi File.
2. Hapus ikon lama, buka alamatnya di Safari, lalu Tambah ke Layar Utama lagi.
3. Buka dari ikon baru: Progres > Pulihkan, pilih file cadangan tadi.

## Memperbarui ke v10 (dari v7, v8, atau v9)
Unggah isi `ielts-v10-unggah.zip` ke repository yang sama (Add file > Upload files), dalam SATU kali commit. File lama tidak perlu dihapus.
Isi: data-dunia.js arena.js bahasa.js boot.js core.js data-en.js data-pro.js hutan.css hutan.js pages.js profil.js sim.js sw.js
Tunggu 2-3 menit, buka aplikasinya saat online, tunggu 10 detik, tutup sepenuhnya, lalu buka lagi.
