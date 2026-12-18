# 🔗 Bio Link v2 — Holo Creator Card
<div align="center">
<h3>Support Me</h3>
<table>
  <tr>
    <td align="center">
      <a href="https://paypal.me/DogGhozt" target="_blank" rel="noopener noreferrer">
        <img src="https://raw.githubusercontent.com/maurodesouza/profile-readme-generator/master/src/assets/icons/social/paypal/default.svg" width="52" height="40" alt="PayPal" />
      </a>
    </td>
    <td align="center">
      <a href="https://tako.id/himang" target="_blank" rel="noopener noreferrer">
        <img src="https://img.icons8.com/?size=100&id=13013&format=png&color=000000" width="52" height="40" alt="Tako" />
      </a>
    </td>
  </tr>
</table>
</div>

Versi baru bio link Himang. Profil kamu tampil sebagai **kartu kreator holografis** yang bisa dimiringkan (geser jari / mouse di atas kartu), dan semua link disusun agar gampang ditekan jempol di HP apa pun.

Tetap **HTML, CSS & JavaScript murni**: tanpa framework, tanpa build. Buka `index.html` dan selesai.

## ✨ Yang baru

- 🪪 **Kartu holo interaktif**: foil pelangi + kilau mengikuti jari/mouse, avatar dengan bingkai holo
- ⭐ **Link unggulan**: satu link (mis. Portfolio) tampil besar dengan bingkai pelangi
- 📋 **Daftar link rapi**: logo resmi tiap platform (dari Simple Icons, sudah tertanam di kode, tanpa download), alamat link tampil di bawah label
- 🔁 **Link ganda tanpa batas**: Instagram ke-2, ke-10, YouTube kedua, dst. Cukup tambah baris baru
- 🗂️ **Kelompok link**: `group: 'Gaming'` atau `group: 'Shop'` otomatis jadi bagian sendiri dengan judulnya
- 🔎 **Kolom cari otomatis**: muncul sendiri kalau link ≥ 10, menyaring nama, alamat, dan platform
- ☕ **Bagian "Support my work"**: coffee, PayPal, Saweria, Trakteer, Ko-fi otomatis jadi tile terpisah
- 📤 **Tombol Share**: bottom sheet dengan QR code, salin link, dan share ke aplikasi (WhatsApp, IG, dll)
- 🌗 **Mode terang / gelap**: ikut setelan HP, bisa diganti, dan tersimpan
- 📱 **Ramah semua HP**: dari layar 320px (iPhone SE / HP lipat) sampai tablet & desktop, aman untuk notch & home bar iPhone, target sentuh ≥ 44px, landscape didukung
- ⚡ **Ringan**: background tanpa blur berat, cocok untuk HP lama
- ♿ **Aksesibel**: fokus keyboard terlihat, `prefers-reduced-motion` dihormati, kontras teks aman
- 🔒 Label link ditulis sebagai teks (bukan HTML), jadi lebih aman

## 📦 Struktur

```
Bio-link-himang-v2/
├── index.html          # Halaman baru
├── public/
│   ├── link.js         # Profil + daftar link (edit di sini)
│   └── avatar.webp     # Foto profil
├── original/           # Versi lama untuk perbandingan
│   ├── index.html
│   └── public/link.js
└── readme.md
```

## ⚙️ Cara edit

Semua diatur di `public/link.js`.

**Profil**

```javascript
const profile = {
  name: 'Himang',
  handle: '@himang_dg',
  bio: 'Hi. Greetings and greetings friends!',
  avatar: './public/avatar.webp',
  verified: true,
  status: '',                      // contoh: 'Open for collab'
  shareUrl: 'https://s.id/himang', // link yang dibagikan + QR
};
```

**Link** (format lama tetap jalan)

```javascript
const links = [
  { type: 'website', label: 'Portfolio', url: 'https://...', featured: true, desc: 'Projects and recent work' },
  { type: 'instagram', label: 'Instagram', url: 'https://instagram.com/...' },
  { type: 'coffee', label: 'MyCoffee', url: 'https://tako.id/...' }, // otomatis masuk "Support my work"
];
```

| Opsi | Fungsi |
|---|---|
| `featured: true` | Jadi kartu besar di atas |
| `desc: '...'` | Teks kecil di bawah label (default: alamat link) |
| `group: 'Gaming'` | Bikin bagian baru berjudul "Gaming" (nama bebas) |
| `group: 'support'` | Paksa masuk bagian support |
| `url: '/'` | Sembunyikan link |

**Link ganda** (platform sama, akun berbeda):

```javascript
{ type: 'instagram', label: 'Instagram',          url: 'https://instagram.com/akun1' },
{ type: 'instagram', label: 'Instagram (Gaming)', url: 'https://instagram.com/akun2' },
```

Platform yang didukung: website, facebook, instagram, twitter, youtube, github, tiktok, telegram, pinterest, linkedin, spotify, discord, dribbble, medium, paypal, twitch, whatsapp, threads, roblox, steam, snapchat, kick, line, shopee, tokopedia, saweria, trakteer, kofi, email, marketplace, coffee, link.

Logo resmi tersedia untuk semua platform di atas kecuali LinkedIn (digambar ulang karena dihapus dari Simple Icons), Tokopedia, Saweria, Trakteer, MyCoffee/coffee, email, marketplace, website dan link, yang memakai ikon garis.

## 🚀 Deploy

Sama seperti sebelumnya: upload seluruh folder ke Netlify / GitHub Pages / Vercel.

## 📄 License

MIT
<p align="right">
  <a href="#top">
    <img src="https://img.icons8.com/?size=100&id=114041&format=png" alt="Back to top" width="70" height="70">
  </a>
</p>

<p align="center">
  Dibuat dengan ❤️ oleh <strong>HIMANG</strong>
</p>
