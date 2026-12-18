// ============================================================
//  KONFIGURASI BIO LINK
//  Cukup edit file ini saja — tidak perlu sentuh index.html!
// ============================================================

// ---------- PROFIL ----------
//  name      → nama besar di kartu
//  handle    → username kecil di bawah nama (kosongkan '' untuk sembunyi)
//  bio       → kalimat singkat tentang kamu
//  avatar    → foto profil (file di folder public, atau link https://...)
//  verified  → true / false (centang biru)
//  status    → badge kecil, contoh 'Open for collab' ('' = sembunyi)
//  shareUrl  → link yang dibagikan & dijadikan QR code
//  search    → kolom cari link. Otomatis muncul kalau link ≥ 10.
//              Isi true (selalu muncul) atau false (tidak pernah muncul)
const profile = {
  name: 'Himang',
  handle: '@himang_dg',
  bio: 'Hi. Greetings and greetings friends!',
  avatar: './public/avatar.webp',
  avatarFallback: 'https://raw.githubusercontent.com/himang-dg/mypicture/main/me.webp',
  verified: true,
  status: '',
  shareUrl: 'https://s.id/himang',
  // search: true,
};

// ---------- LINK ----------
//  FORMAT:
//    { type: 'platform', label: 'Nama Tampilan', url: 'https://...' }
//
//  OPSI TAMBAHAN (boleh dipakai, boleh tidak):
//    featured: true    → jadi kartu besar paling atas (link unggulan)
//    desc: '...'       → teks kecil di bawah label (default: alamat link)
//    group: 'Gaming'   → bikin bagian baru dengan judul itu.
//                        Semua link dengan group yang sama dikumpulkan jadi satu.
//    group: 'support'  → masuk bagian "Support my work"
//                        (coffee, paypal, saweria, trakteer, kofi otomatis ke sana)
//
//  LINK GANDA (BISA UNLIMITED):
//    Platform yang sama boleh dipakai berkali-kali. Bedakan lewat label:
//    { type: 'instagram', label: 'Instagram',          url: 'https://instagram.com/akun1' },
//    { type: 'instagram', label: 'Instagram (Gaming)', url: 'https://instagram.com/akun2' },
//    { type: 'instagram', label: 'Instagram (Toko)',   url: 'https://instagram.com/akun3' },
//
//  ATURAN:
//  - url "/" atau kosong → link disembunyikan
//  - type tidak dikenali → otomatis pakai icon link 🔗
//  - urutan tampil = urutan di daftar ini
//
//  PLATFORM YANG TERSEDIA:
//  website, facebook, instagram, twitter (atau x), youtube, github,
//  tiktok, telegram, pinterest, linkedin, spotify, discord,
//  dribbble, medium, paypal, twitch, whatsapp, threads,
//  roblox, steam, snapchat, kick, line, shopee, tokopedia,
//  saweria, trakteer, kofi, email, marketplace, coffee, link
// ============================================================

const links = [
  { type: 'website', label: 'Portfolio', url: 'https://s.id/portfolio-himang', featured: true, desc: 'Projects and recent work' },
  { type: 'instagram', label: 'Instagram', url: 'https://instagram.com/himang_dg' },
  { type: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UCX8aSUkYR0tAW3md1JFmhnQ?sub_confirmation=1', desc: 'Subscribe to the channel' },
  { type: 'tiktok', label: 'TikTok', url: 'https://tiktok.com/@himang_dg' },
  { type: 'github', label: 'GitHub', url: 'https://github.com/himang-dg' },
  { type: 'linkedin', label: 'LinkedIn', url: 'https://s.id/linkedin-himang' },
  { type: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/himangbd181021/' },
  { type: 'coffee', label: 'MyCoffee', url: 'https://tako.id/himang' },
  { type: 'paypal', label: 'PayPal', url: 'https://paypal.me/DogGhozt' },
  // ---- Tambah link baru di bawah sini! ----
  // { type: 'instagram', label: 'Instagram ke-2', url: 'https://instagram.com/...' },
  // { type: 'whatsapp',  label: 'WhatsApp',       url: 'https://wa.me/62...' },
  // { type: 'telegram',  label: 'Telegram',       url: 'https://t.me/...' },
  // { type: 'discord',   label: 'Discord',        url: 'https://discord.gg/...', group: 'Gaming' },
  // { type: 'roblox',    label: 'Roblox',         url: 'https://www.roblox.com/users/...', group: 'Gaming' },
  // { type: 'steam',     label: 'Steam',          url: 'https://steamcommunity.com/id/...', group: 'Gaming' },
  // { type: 'shopee',    label: 'Shopee',         url: 'https://shopee.co.id/...', group: 'Shop' },
  // { type: 'tokopedia', label: 'Tokopedia',      url: 'https://tokopedia.com/...', group: 'Shop' },
  // { type: 'saweria',   label: 'Saweria',        url: 'https://saweria.co/...' },
  // { type: 'trakteer',  label: 'Trakteer',       url: 'https://trakteer.id/...' },
  // { type: 'email',     label: 'Email',          url: 'mailto:you@email.com' },
];
