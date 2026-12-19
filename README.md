<!-- portfolio-website: this file is rewritten by the skill until you remove this line. -->
# Portofolio Ihza Maherdi

Situs ini dibuat dengan React, Vite dan Tailwind CSS. Template: **Cetak** (`cetak`). Palet: `studio-night`.

## Menjalankan

```sh
npm install      # pasang paket (sekali saja)
npm run dev      # buka di browser sambil mengedit
npm run build    # buat versi siap unggah di folder dist/
```

## Peta proyek

```
src/
  content.js            semua isi: nama, profil, proyek, keahlian, pengalaman, kontak
  site.config.js        template dan palet yang dipakai
  main.jsx              titik masuk aplikasi
  kit/                  potongan bersama: menu, dialog proyek, tombol salin email, formulir, animasi
  palettes/             warna dan huruf
  styles/               gaya dasar dan pintu masuk CSS
  templates/
    registry.js         mencari template yang ada (tidak perlu diubah)
    cetak/
      Template.jsx      menyusun halaman dari bagian-bagian di sections/
      sections/         satu file per bagian halaman: Nav, Hero, Work, About, Skills, Experience, Contact, Footer
      parts.jsx         potongan kecil yang dipakai beberapa bagian
      labels.js         kata-kata template, Indonesia dan Inggris
      motion.js         semua animasi
      template.css      semua gaya khusus template ini
      meta.js           nama template (dibuat otomatis)
public/assets/
  img/ihza.png          foto kamu
  img/favicon.svg       ikon tab
  projects/             gambar proyek
portfolio.plugin.js     bantuan halaman pemilihan template saat `npm run dev`
```

## Mau mengubah apa?

| Yang diubah | Di mana |
| --- | --- |
| Teks, proyek, tautan, email | `src/content.js` (tiap proyek punya `tech`, `demo` untuk Live Demo, dan `repo` untuk Source Code; kosongkan `""` jika belum ada) |
| Foto | ganti `public/assets/img/ihza.png` dengan foto kamu (nama file sama), atau ubah `photo` di `src/content.js` |
| Gambar proyek | taruh di `public/assets/projects/`, lalu tulis path-nya di `src/content.js` |
| Warna dan huruf | `src/palettes/studio-night.css` |
| Urutan bagian, atau hapus satu bagian | `src/templates/cetak/Template.jsx`: pindahkan atau hapus satu baris |
| Tampilan satu bagian | `src/templates/cetak/sections/<Bagian>.jsx` dan `template.css` |
| Kata seperti "Karya" atau "Tentang" | `src/templates/cetak/labels.js` |
| Animasi | `src/templates/cetak/motion.js`. Pengunjung yang mematikan animasi tetap melihat halaman lengkap. |
| Ganti template | `node <folder skill>/scripts/scaffold.mjs . --update`, lalu buka `/?pick` saat `npm run dev` |
