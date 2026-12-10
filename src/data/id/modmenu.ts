/** Halaman Mod Menu dalam Bahasa Indonesia. Bentuknya mengikuti ../modmenu.ts. */

export const DOWNLOAD_URL = '/id/download/mod-menu/';

export const page = {
  title: 'Stick War Legacy Mod Menu APK v2026.1.3056 (God Mode, One Hit, Tanpa Key)',
  version: '2026.1.3056',
  size: '108 MB',
  intro:
    'Unduh Stick War Legacy Mod Menu APK dan kendalikan game dari panel di dalam permainan. Nyalakan atau matikan God Mode, One Hit, unit spawner, gems tanpa batas dan belanja gratis kapan saja selama bertempur.',
};

export const facts = [
  { label: 'Versi', value: '2026.1.3056 (terbaru)' },
  { label: 'Ukuran', value: '108 MB' },
  { label: 'Membutuhkan', value: 'Android 7.0+, 32-bit dan 64-bit' },
  { label: 'Perlu key', value: 'Tidak' },
  { label: 'Pilihan menu', value: '15' },
  { label: 'Diperbarui', value: '10 Desember 2026' },
  { label: 'Pemindaian virus', value: '0/65 di VirusTotal' },
];

export const lede = [
  'Stick War Legacy Mod Menu adalah build modifikasi Stick War: Legacy dengan panel kendali melayang di dalam game. Kamu ketuk panelnya, nyalakan cheat yang kamu mau, lalu matikan lagi kapan pun kamu suka. Bisa dipakai offline dan tidak perlu root.',
  'Mod APK biasa menyalakan semua cheat secara permanen. Mod Menu memberimu pilihan, jadi kamu bisa mencoba God Mode di level Missions yang sulit dan tetap bermain adil di Tournament. Di bawah ini ada semua pilihannya, cara membuka menu, versi VIP dan FM, serta solusi untuk masalah yang biasa muncul.',
];

export const infoTable: [string, string][] = [
  ['Nama aplikasi', 'Stick War: Legacy (Mod Menu)'],
  ['Nama paket', 'com.maxgames.stickwarlegacy'],
  ['Pengembang', 'Max Games Studios'],
  ['Versi terbaru', '2026.1.3056'],
  ['Ukuran', '108 MB'],
  ['Membutuhkan', 'Android 7.0+, RAM 2 GB'],
  ['Arsitektur', 'arm64-v8a / armeabi-v7a'],
  ['Key atau kata sandi', 'Tidak perlu'],
  ['Root', 'Tidak perlu'],
  ['Bisa offline', 'Ya'],
  ['Terakhir diperbarui', '10 Desember 2026'],
];

export const featureGroups: {
  name: string;
  items: { term: string; desc: string }[];
}[] = [
  {
    name: 'Pilihan sumber daya',
    items: [
      { term: 'Gems tanpa batas', desc: 'jumlah gems tetap penuh setelah setiap pembelian.' },
      { term: 'Emas tanpa batas', desc: 'emas terisi ulang saat bertempur, jadi kamu tidak menunggu miner.' },
      { term: 'Free Shopping', desc: 'membeli barang toko dan paket gem tanpa biaya.' },
      { term: 'Peti gratis', desc: 'membuka peti apa pun tanpa memakai gems.' },
      { term: 'Poin upgrade tanpa batas', desc: 'menaikkan setiap unit dan spell ke level maksimal.' },
    ],
  },
  {
    name: 'Pilihan pertempuran',
    items: [
      { term: 'God Mode', desc: 'unitmu tidak menerima kerusakan.' },
      { term: 'One Hit', desc: 'setiap serangan langsung membunuh unit musuh yang kena.' },
      { term: 'Damage Multiplier', desc: 'menaikkan kerusakan seranganmu sebesar nilai tertentu.' },
      { term: 'Click Victory', desc: 'memenangkan pertempuran yang sedang berjalan seketika.' },
    ],
  },
  {
    name: 'Pilihan pasukan',
    items: [
      { term: 'Unit Spawner', desc: 'menambah unit ke medan tanpa melatihnya.' },
      { term: 'Unlimited Population', desc: 'menghapus batas pasukan, jadi kamu bisa menurunkan ratusan unit.' },
      { term: 'Fast Build', desc: 'melatih unit dan mengisi ulang spell tanpa menunggu.' },
    ],
  },
  {
    name: 'Pilihan kecepatan',
    items: [
      { term: 'Fast Attack', desc: 'unitmu menyerang lebih cepat.' },
      { term: 'Fast Run', desc: 'unitmu menyeberangi peta lebih cepat.' },
    ],
  },
  {
    name: 'Pilihan pembuka',
    items: [
      { term: 'Semua skin', desc: 'membuka setiap set skin, termasuk Leaf, Ice, Lava dan Vampire.' },
      { term: 'Semua level', desc: 'membuka setiap level Campaign dan Missions.' },
    ],
  },
];

export const menuVersions = {
  head: ['Versi', 'Tambahannya', 'Key'],
  rows: [
    ['VIP Mod Menu', '99.999 emas, 999 pasukan, semua skin VIP, plus menu standar', 'Tidak'],
    ['FM Mod Menu', 'Menu dengan God Mode, One Hit, pilihan kecepatan dan spawn', 'Berbeda-beda'],
    ['Mega Menu', '10 pilihan atau lebih dalam satu panel', 'Tidak'],
    ['Menu MKGamer', 'Free Shopping, skin dan level terbuka, One Hit, HP tanpa batas', 'Ya: "MKGAMER"'],
  ],
};

export const menuVersionsNote =
  'File kami adalah build VIP Mod Menu dan tidak membutuhkan key. Kalau menu lain meminta key, biasanya key itu ada di deskripsi video pengunggahnya atau di halaman unduhannya.';

export const comparison = {
  head: ['Fitur', 'Asli', 'Mod APK biasa', 'Mod Menu APK'],
  rows: [
    ['Gems dan emas', 'Dikumpulkan atau dibeli', 'Tanpa batas, selalu menyala', 'Tanpa batas, bisa dinyalakan atau dimatikan'],
    ['God Mode, One Hit', 'Tidak', 'Tidak', 'Ya'],
    ['Unit spawner, tanpa batas pasukan', 'Tidak', 'Hanya 999 pasukan', 'Ya'],
    ['Mematikan cheat', 'Tidak perlu', 'Tidak', 'Ya'],
    ['Cocok untuk', 'Bermain adil', 'Kemajuan mudah', 'Kendali penuh'],
  ],
};

export const whatsNew = [
  'Layar peluang peti menunjukkan peluang tiap peti dan hadiah utamanya sebelum kamu membukanya.',
  '5 spell Elemental baru: Scorch, Snow Squall, Projectile Barrier, Stone Scream dan Elemental Surge.',
  'Tombol Equip All Skins serta skin Pyroblaze dan Salvage yang baru.',
  'Highlight of the Game menyimpan momen terbaikmu sebagai video.',
];

export const deviceReqs = {
  head: ['', 'Minimum', 'Disarankan'],
  rows: [
    ['Android', '7.0', '10 atau lebih baru'],
    ['RAM', '2 GB', '4 GB'],
    ['Ruang kosong', '1 GB', '2 GB'],
    ['CPU', '64-bit', '64-bit'],
  ],
};

export const olderVersions = {
  head: ['Versi', 'Ukuran', 'Tanggal'],
  rows: [
    ['2026.1.3056 (terbaru)', '108 MB', 'Des 2026'],
    ['2026.1.2874', '199 MB', 'Des 2026'],
    ['2026.1.1761', '102 MB', 'Nov 2026'],
  ],
};

export const fixes: { q: string; a: string }[] = [
  {
    q: 'Ikon menu tidak muncul',
    a: 'Tutup game sepenuhnya lalu buka lagi. Kalau ikonnya masih tidak muncul, bersihkan cache aplikasi di Setelan > Aplikasi > Stick War: Legacy > Penyimpanan. Sebagian menu juga butuh izin Tampilkan di atas aplikasi lain.',
  },
  {
    q: 'Menu meminta key',
    a: 'Kamu memasang menu yang dikunci dengan key. Pakai key dari halaman tempat kamu mengunduhnya, atau pasang file tanpa key dari kami.',
  },
  {
    q: 'Game keluar sendiri saat menu dibuka',
    a: 'Ponselmu mungkin memakai sistem 32-bit sementara menunya butuh 64-bit. Periksa dengan aplikasi gratis seperti CPU-Z, lalu pilih versi yang cocok dari tabel versi lama.',
  },
  {
    q: '"Aplikasi tidak terpasang"',
    a: 'Copot versi Play Store, kosongkan ruang penyimpanan minimal 1 GB dan unduh ulang filenya. Unduhan yang rusak adalah penyebab paling umum.',
  },
  {
    q: 'Pilihan menyala tapi tidak terjadi apa-apa',
    a: 'Pilihan pertempuran hanya bekerja di dalam pertempuran. Pilihan sumber daya berlaku setelah kamu membuka ulang toko atau memulai stage baru.',
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Apakah Stick War Legacy Mod Menu membutuhkan key?',
    a: 'Versi kami tidak membutuhkan key. Sebagian menu lain, seperti build MKGamer, meminta key "MKGAMER".',
  },
  {
    q: 'Apakah Mod Menu sama dengan hack?',
    a: 'Ya. Orang menyebutnya Stick War Legacy hack mod menu, tetapi itu APK modifikasi yang sama. Tidak butuh alat hack tambahan.',
  },
  {
    q: 'Apakah Mod Menu APK gratis?',
    a: 'Ya. Kamu bisa mengunduh dan memakai semua pilihannya secara gratis.',
  },
  {
    q: 'Apakah bisa dipakai offline?',
    a: 'Bisa. Campaign, Endless Deads dan Tournament jalan tanpa internet, dan menunya bekerja di semuanya.',
  },
  {
    q: 'Bisakah cheat-nya dimatikan?',
    a: 'Bisa. Buka menunya lalu ketuk pilihan yang sedang menyala untuk mematikannya. Inilah beda utamanya dari mod APK biasa.',
  },
  {
    q: 'Bisakah Mod Menu dipakai di PC atau iPhone?',
    a: 'Di PC, pasang emulator Android seperti BlueStacks lalu buka APK-nya di dalamnya. Di iPhone tidak bisa, karena file APK hanya jalan di Android.',
  },
  {
    q: 'Apakah ada Mod Menu untuk Stick War 3?',
    a: 'Stick War: Saga (Stick War 3) adalah game terpisah dengan mod menu-nya sendiri. Halaman ini hanya membahas Stick War: Legacy.',
  },
];

/** Kata-kata di templat halaman; bentuknya mengikuti ../modmenu.ts. */
export const chrome = {
  metaTitle: 'Stick War Legacy Mod Menu APK v2026.1.3056 (Tanpa Key)',
  /* Google shows about 155 characters; the page's own intro ran far
     past that and was cut mid-sentence in the result. */
  metaDescription:
    'Stick War Legacy Mod Menu APK v2026.1.3056: God Mode, One Hit, belanja gratis dan 15 opsi yang bisa kamu nyalakan di dalam game. Tanpa key.',
  developer: 'Max Games Studios',
  category: 'Strategi',
  badges: ['God Mode', 'One Hit', 'Tanpa Key', '15 opsi'],
  strip: { version: 'Versi', size: 'Ukuran', key: 'Key', options: 'Opsi' },
  keyValue: 'Tidak ada',
  optionsValue: '15',
  cta: (size: string) => `Unduh Mod Menu APK (${size})`,
  crumb: 'Mod Menu',
  toc: [
    { id: 'info', label: 'Info aplikasi' },
    { id: 'features', label: 'Fitur Mod Menu' },
    { id: 'howto', label: 'Cara memakai menunya' },
    { id: 'menus', label: 'VIP, FM dan Mega Menu' },
    { id: 'compare', label: 'Menu vs Mod vs asli' },
    { id: 'new', label: 'Yang baru' },
    { id: 'install', label: 'Cara memasang' },
    { id: 'requirements', label: 'Syarat perangkat' },
    { id: 'versions', label: 'Versi lama' },
    { id: 'fixes', label: 'Tidak jalan? Solusinya' },
    { id: 'faq', label: 'FAQ' },
  ],
  chipsIntro: 'Yang bisa kamu nyalakan dari menunya:',
  ledeClosing:
    'Mau mod standar tanpa menu? Ambil di halaman <a href="/id/">Stick War Legacy Mod APK</a> kami.',
  tableHead: ['Detail', 'Nilai'] as [string, string],
  h: {
    info: 'Info Stick War Legacy Mod Menu APK',
    features: 'Fitur Stick War Legacy Mod Menu',
    howto: 'Cara membuka dan memakai Mod Menu',
    menus: 'Versi Mod Menu: VIP, FM dan Mega Menu',
    compare: 'Mod Menu vs Mod APK biasa vs asli',
    whatsNew: (version: string) => `Apa yang baru di v${version}?`,
    install: 'Cara mengunduh, memasang dan memperbarui Mod Menu APK',
    requirements: 'Syarat perangkat',
    versions: 'Versi Mod Menu yang lama',
    fixes: 'Mod Menu tidak jalan? Ini solusinya',
    faq: 'FAQ',
  },
  featuresIntro: 'Menunya mengelompokkan opsi berdasarkan apa yang diubahnya.',
  menuShot: {
    alt: 'Panel Free Mods terbuka di atas menu utama Stick War Legacy, dengan God Mode, One Hit, Infinite Gold, Infinite Troop, Fast Build, Auto Win dan Auto Kill sebagai tombol',
    caption:
      'Menunya sendiri. Player, Enemy, Battle, Resource dan Settings di sisi kiri; tab Feature memuat God Mode, One Hit, Infinite Gold, Infinite Troop, Fast Build, Auto Win, Auto Kill, Show HP, Show Enemy Info dan Moving Touch.',
  },
  proofShots: [
    {
      name: 'gems-skins',
      alt: 'Layar skin menunjukkan saldo gems 1.342.177.280 dengan skin Golden King terpasang',
      caption: 'Gems tanpa batas dan semua skin, dinyalakan dari menunya.',
    },
    {
      name: 'army-320',
      alt: 'Pertempuran dengan penghitung unit menunjukkan 320 dari 50',
      caption: 'Unlimited Population: penghitungnya menunjukkan 320/50.',
    },
    {
      name: 'spells-shop',
      alt: 'Toko spell dengan semua spell tersedia, dibayar dari saldo gems',
      caption: 'Free Shopping: semua spell ada di toko.',
    },
  ],
  howtoSteps: [
    'Pasang APK-nya lalu buka Stick War: Legacy.',
    'Tunggu layar utamanya. Ikon menu mengapung muncul di sisi kiri.',
    'Ketuk ikonnya untuk membuka menu. Kalau muncul kotak key, masukkan key yang tertera di halaman ini.',
    'Ketuk sebuah opsi untuk menyalakannya. Opsi yang aktif berubah hijau.',
    'Tutup menunya lalu mulai pertempuran. Opsi tempur hanya bekerja di dalam pertempuran.',
    'Buka menunya lagi kapan saja untuk mematikan opsi.',
  ],
  howtoTip:
    '<strong>Tips:</strong> nyalakan satu opsi tempur sekaligus. Memakai God Mode bersama Click Victory akan melewati pertempurannya dan memberi hadiah lebih kecil di beberapa mode.',
  menusIntro:
    'Pembuat mod yang berbeda membangun menunya sendiri untuk Stick War: Legacy. Nama-nama di bawah inilah yang akan kamu lihat di YouTube dan situs lain.',
  installSteps: (size: string) => [
    `Ketuk <strong>Unduh Mod Menu APK</strong> dan simpan filenya (${size}).`,
    'Copot dulu versi Play Store. Kedua aplikasi memakai nama paket yang sama, jadi Android tidak bisa menyimpan keduanya.',
    'Izinkan aplikasi tidak dikenal: <code>Setelan &gt; Aplikasi &gt; Akses aplikasi khusus &gt; Pasang aplikasi tidak dikenal</code>, pilih peramban kamu lalu nyalakan <strong>Izinkan</strong>.',
    'Buka filenya dari Download lalu ketuk <strong>Pasang</strong>. Kalau Play Protect memperingatkan, ketuk <strong>Detail selengkapnya &gt; Tetap pasang</strong>.',
    'Buka gamenya lalu ikuti langkah di &ldquo;Cara membuka dan memakai Mod Menu&rdquo;.',
  ],
  requirementsNote:
    '<strong>Cara memperbarui tanpa kehilangan progres:</strong> pasang Mod Menu APK baru di atas yang lama. Jangan dicopot dulu, atau simpananmu hilang, karena simpanan mod tidak tersinkron ke Google Play Games.',
};
