/**
 * Isi halaman beranda dalam Bahasa Indonesia.
 *
 * Bentuknya sama persis dengan src/data/homepage.ts — nama ekspor, jumlah
 * baris tabel dan urutan kartu harus cocok, karena kedua bahasa memakai satu
 * template yang sama. Nama unit, mode dan fitur dibiarkan dalam bahasa
 * Inggris karena begitulah tulisannya di dalam game.
 */

export const DOWNLOAD_URL = '/id/download/';

export const game = {
  title: 'Stick War Legacy Mod APK v2026.1.3480 (Mod Menu, Gems Tanpa Batas, 999 Pasukan)',
  shortTitle: 'Stick War Legacy Mod APK',
  version: '2026.1.3480',
  developer: 'Max Games Studios',
  size: '112 MB',
  updated: '20 Desember 2026',
  intro:
    'Stick War Legacy Mod APK (Gems Tanpa Batas) adalah versi modifikasi dari game strategi stickman buatan Max Games Studios yang pertama rilis pada Januari 2016. Kamu memimpin Order Empire menjelajahi Inamorta, menambang emas, melatih Swordwrath, Archidon, Spearton, Magikill dan Giant, lalu menghancurkan patung musuh untuk merebut wilayah baru. Kamu bisa mengendalikan satu unit saja atau menggerakkan seluruh pasukan dalam formasi lewat Classic Campaign, Endless Deads, Tournament dan Missions mingguan. Mod ini mempertahankan gaya gambar dan kontrol sentuh aslinya, tetapi menghapus grinding yang lambat, sehingga kamu bisa menyusun pasukan apa pun sejak pertempuran pertama.',
};

export const quickFacts: { label: string; value: string }[] = [
  { label: 'Versi', value: '2026.1.3480 (versi terbaru)' },
  { label: 'Pengembang', value: 'Max Games Studios' },
  { label: 'Instalasi Google Play', value: '100.000.000+' },
  {
    label: 'Fitur mod',
    value: 'Mod Menu, Gems Tanpa Batas, Emas dan Uang Tanpa Batas, 999 Pasukan, Peti Tanpa Batas',
  },
  { label: 'Ukuran', value: '112 MB' },
  { label: 'Membutuhkan', value: 'Android 7.0 atau lebih baru, RAM 2 GB' },
  { label: 'Diperbarui', value: '20 Desember 2026' },
  { label: 'Bisa offline', value: 'Ya' },
  { label: 'Pemindaian virus', value: '0/65 deteksi di VirusTotal' },
];

export const lede = [
  'Stick War Legacy Mod APK adalah versi modifikasi dari Stick War: Legacy, game strategi stickman buatan Max Games Studios. Game aslinya sudah dipasang lebih dari 100 juta kali di Google Play. Mod ini menghapus grinding, jadi kamu mendapat gems, emas dan poin upgrade tanpa mengeluarkan uang sungguhan.',
  'Kamu memimpin bangsa Order melawan empat kerajaan saingan di dunia Inamorta. Kamu menambang emas, melatih unit Swordwrath, Archidon, Spearton, Magikill dan Giant, lalu menghancurkan patung musuh untuk merebut tiap wilayah. Mod Menu memungkinkan kamu menyalakan God Mode, kemenangan instan dan peti gratis kapan pun kamu butuh.',
];

export const ledeClosing =
  'Kami menguji setiap versi di ponsel Android sungguhan sebelum mengunggahnya. Di bawah ini kamu akan menemukan fitur mod, perbandingan versi, langkah pemasangan dan solusi untuk error yang sering muncul.';

export const infoTable: { detail: string; value: string }[] = [
  { detail: 'Nama aplikasi', value: 'Stick War: Legacy' },
  { detail: 'Nama paket', value: 'com.maxgames.stickwarlegacy' },
  { detail: 'Pengembang', value: 'Max Games Studios' },
  { detail: 'Kategori', value: 'Strategi' },
  { detail: 'Pertama rilis', value: '31 Januari 2016' },
  { detail: 'Versi terbaru', value: '2026.1.3480' },
  { detail: 'Ukuran', value: '112 MB' },
  { detail: 'Membutuhkan', value: 'Android 7.0+, RAM 2 GB' },
  { detail: 'Perlu root', value: 'Tidak' },
  {
    detail: 'Fitur mod',
    value: 'Mod Menu, Gems Tanpa Batas, Emas dan Uang Tanpa Batas, 999 Pasukan, Peti Tanpa Batas',
  },
  { detail: 'Harga', value: 'Gratis' },
  { detail: 'Instalasi Google Play', value: '100.000.000+' },
  { detail: 'Terakhir diperbarui', value: '9 Desember 2026' },
];

export const unlocks: {
  title: string;
  body: string;
  link?: { text: string; href: string; before: string; after: string };
}[] = [
  {
    title: 'Mod Menu',
    body: 'Menu melayang di dalam game yang membuat kamu bisa menyalakan dan mematikan God Mode, One Hit, peti gratis dan kemenangan instan.',
    link: {
      before: 'Lihat semua pilihannya dan cara memakainya di halaman ',
      text: 'Stick War Legacy Mod Menu',
      href: '/id/stick-war-legacy-mod-menu/',
      after: ' kami.',
    },
  },
  {
    title: 'Gems, emas dan uang tanpa batas',
    body: 'Gems justru bertambah saat kamu membelanjakannya, bukan berkurang. Pakai untuk membeli skin, spell, senjata dan armor di toko. Penambangan emas di dalam pertempuran juga selalu penuh, jadi kamu bisa melatih unit tanpa menunggu miner.',
  },
  {
    title: 'Poin upgrade tanpa batas dan level maksimal',
    body: 'Selesaikan satu stage untuk mendapat 2 poin upgrade pertama. Setelah itu, memakai poin tidak mengurangi jumlahnya. Kamu bisa menaikkan setiap unit dan spell ke level maksimal sejak awal campaign.',
  },
  {
    title: '999 pasukan, dan 99999 emas di build 99999',
    body: 'Versi ini menaikkan batas pasukan menjadi 999 unit, jadi kamu bisa memenuhi medan dengan Giant dan Magikill sejak gelombang pertama. Build 99999 yang terpisah juga memulai setiap pertempuran dengan 99.999 emas. Keduanya adalah cara tercepat menamatkan level Hard dan Insane.',
  },
  {
    title: 'Tiket turnamen tanpa batas',
    body: 'Game aslinya membatasi berapa kali kamu boleh masuk Tournament. Mod ini menghapus batas itu, jadi kamu bisa mengulangnya untuk koin, gems dan Crown of Inamorta sesering yang kamu mau.',
  },
  {
    title: 'Peti tanpa batas dan semua skin',
    body: 'Setiap karakter di Stick War: Legacy punya skin, termasuk skin Griffon, Final Boss dan Giant. Dengan gems tanpa batas dan peti gratis, semuanya terbuka beserta senjata dan armor yang menyertai tiap set. Setiap set punya kelebihannya sendiri, jadi ini sekaligus membuat pasukanmu lebih kuat.',
    extra:
      'Skin yang bisa kamu buka antara lain set Leaf, Ice, Savage, Vamp dan Lava untuk unitmu, ditambah skin Griffon, Final Boss dan Giant. Peti gratis dan gems tanpa batas membuatmu bisa memakai semuanya sejak pertempuran pertama.',
  },
];

/**
 * Manfaat utama, ditampilkan sebagai chip yang bisa diklik tepat di bawah
 * pembuka, supaya pembaca yang hanya melirik pun tahu apa yang sebenarnya
 * diberikan mod ini. Tiap chip menunjuk ke kartu penjelasannya lewat indeks,
 * jadi mengganti judul kartu tidak diam-diam memutus tautannya.
 */
/** Lihat catatan di versi Inggris: bagian ini sengaja tidak mencantumkan
 *  harga atau bonus per skin, karena hal itu berubah antar pembaruan dan
 *  belum kami verifikasi pada build yang kami sajikan. */
export const skins = {
  intro: [
    'Skin adalah set yang kamu pasang pada unitmu. Sebagian besar membawa perk tempur selain tampilan baru, jadi set yang kamu pakai ikut mengubah jalannya pertempuran. Karena itu orang mencari skin tertentu berdasarkan namanya, bukan sekadar memakai yang diberikan game.',
    'Di game aslinya satu set dibeli dengan gems di toko, atau keluar dari peti yang kamu buka memakai bintang hasil menamatkan level. Dua-duanya lambat, dan set yang paling diinginkan justru yang paling jauh. Inilah yang diubah mod ini: gems bertambah alih-alih berkurang saat dipakai, dan peti gratis, jadi semua set tersedia sejak pertempuran pertama, bukan setelah berminggu-minggu grinding.',
  ],
  namedTitle: 'Skin bernama',
  named: [
    'Griffon',
    'Lunarclops',
    'Final Boss',
    'Giant',
    'Golden King',
  ],
  setsTitle: 'Set skin unit',
  sets: ['Leaf', 'Ice', 'Savage', 'Vamp', 'Lava'],
  stepsTitle: 'Cara memasangnya',
  steps: [
    'Buka game lalu ketuk Skins pada unit yang ingin kamu ubah.',
    'Pilih satu set dari daftar. Dengan build ini harga gems tidak mengunci apa pun, dan peti terbuka gratis.',
    'Ketuk Equip. Unit itu memakai set tersebut di semua mode, termasuk Campaign, Tournament dan Endless Deads.',
  ],
  note:
    'Set apa saja yang tersedia, dan berapa harganya, berubah antar pembaruan game. Daftar di atas adalah yang dicari pemain berdasarkan nama; buka tab Skins di gamemu sendiri untuk melihat daftar terbaru dan apa yang diberikan tiap set.',
};

export const modHighlights: { label: string; unlock: number }[] = [
  { label: 'Mod Menu', unlock: 0 },
  { label: 'Gems Tanpa Batas', unlock: 1 },
  { label: 'Emas & Uang Tanpa Batas', unlock: 1 },
  { label: 'Poin Upgrade Maksimal', unlock: 2 },
  { label: '999 Pasukan', unlock: 3 },
  { label: 'Peti Tanpa Batas', unlock: 5 },
  { label: 'Semua Skin Terbuka', unlock: 5 },
];

export const versionPicker = {
  head: ['Versi', 'Yang kamu dapat', 'Cocok untuk'],
  rows: [
    [
      'Mod Menu',
      'Nyalakan God Mode, peti gratis, Click Victory dan emas di dalam game',
      'Pemain yang ingin mengatur sendiri tiap cheat',
    ],
    [
      'VIP (Unlimited All)',
      'Semua mod menyala sejak awal: gems, emas, poin upgrade',
      'Pemain yang ingin semuanya terbuka tanpa pengaturan',
    ],
    [
      '99999 Emas dan 999 Pasukan',
      'Emas melimpah dan batas pasukan besar di setiap pertempuran',
      'Menamatkan level sulit dan Tournament dengan cepat',
    ],
  ],
};

export const versionPickerNote =
  'Kalau kamu ragu, pilih versi Mod Menu. Fiturnya bisa kamu matikan kapan pun kamu ingin tantangan yang adil.';

export const comparison = {
  head: ['Fitur', 'Asli (Play Store)', 'Mod APK'],
  rows: [
    ['Gems dan emas', 'Dikumpulkan perlahan atau dibeli', 'Tanpa batas'],
    ['Poin upgrade', 'Didapat tiap stage', 'Tanpa batas'],
    ['Skin dan peti', 'Dibayar dengan gems', 'Semua terbuka, peti gratis'],
    ['God Mode dan menang instan', 'Tidak', 'Ya, lewat Mod Menu'],
    ['Pembaruan', 'Otomatis dari Play Store', 'Manual, dengan memasang APK baru'],
    ['Simpanan awan', 'Google Play Games', 'Tidak didukung'],
  ],
};

export const hackSection = {
  title: 'Stick War Legacy hack dan cheat APK: apa saja yang dibuka',
  body: [
    'Banyak pemain mencari Stick War Legacy hack APK atau cheat APK. Itu file modifikasi yang sama dengan mod di halaman ini, dan tidak membutuhkan alat hack terpisah maupun root.',
    'Hack ini mengubah nilai sumber daya game di ponselmu. Kamu mendapat gems, emas dan poin upgrade tanpa batas, sementara Mod Menu menambahkan God Mode dan kemenangan instan.',
  ],
};

export const about = [
  'Stick War: Legacy membawa Stick War, salah satu game web stick figure yang paling banyak dimainkan, ke ponsel. Max Games Studios menerbitkannya untuk Android dan iOS. Kamu mengendalikan setiap stickman, baik dalam formasi maupun satu unit per satu unit.',
  'Ceritanya berlangsung di Inamorta, dunia berisi bangsa-bangsa yang memuja senjata mereka. Archidon menguasai busur, Swordwrath menguasai pedang, Magikill menguasai sihir dan Spearton menguasai tombak. Kamu memimpin Order, bangsa yang cinta damai dan ilmu pengetahuan, sehingga bangsa lain menganggapmu sasaran empuk.',
  'Satu-satunya pertahananmu adalah menyerang lebih dulu. Setiap kemenangan memberimu teknologi bangsa yang kalah dan membuka unitnya untuk pasukanmu.',
];

export const gameModes: { name: string; body: string; tip?: string }[] = [
  {
    name: 'Classic Campaign',
    body: 'kisah lahirnya Order Empire, dengan 6 level bonus dan boss raksasa di akhir.',
  },
  {
    name: 'Missions Mode',
    body: 'level baru setiap Jumat di peta bergaya saga dengan hadiah di tiap tahap.',
  },
  {
    name: 'Endless Deads',
    body: 'mode bertahan hidup melawan zombie, bertahanlah sebanyak mungkin malam.',
    tip: 'Supaya bertahan lebih lama, taruh Spearton di depan untuk menahan para Dead dan Archidon di belakangnya. Belanjakan emas untuk menambah miner pada malam-malam pertama agar pasukanmu tumbuh lebih cepat daripada gelombangnya.',
  },
  {
    name: 'Tournament',
    body: 'lawan puluhan penantang AI untuk merebut Crown of Inamorta.',
  },
  {
    name: 'Mahkota kesulitan',
    body: 'raih mahkota di tingkat Normal, Hard dan Insane untuk tiap level.',
  },
  {
    name: 'Tipe permainan tambahan',
    body: 'Win Before Sunset, Triple Barricaded Gold, Deathmatch, Forward Statue dan vs Mini Bosses.',
  },
];

export const units = {
  head: ['Unit', 'Peran', 'Tips singkat'],
  rows: [
    ['Miner', 'Mengumpulkan emas', 'Latih miner lebih dulu agar ekonomimu jalan sambil bertempur'],
    ['Swordwrath', 'Petarung jarak dekat yang cepat', 'Pakai untuk menyerbu pemanah di awal'],
    ['Archidon', 'Pemanah jarak jauh', 'Tempatkan di belakang barisan depan'],
    ['Spearton', 'Tank berperisai dan bertombak', 'Taruh di depan untuk menahan serangan'],
    ['Magikill', 'Penyihir dengan spell area', 'Arahkan ke kumpulan musuh'],
    ['Giant', 'Besar, lambat, kerusakan berat', 'Kirim langsung ke patung musuh'],
  ],
};

export const unitsNote =
  'Kamu memenangkan pertempuran saat patung musuh hancur. Dengan mod ini, kamu bisa menurunkan campuran lengkap keenam tipe unit sejak awal.';

export const whatsNew: string[] = [
  'Layar peluang peti: lihat peluang tiap peti dan hadiah utamanya sebelum kamu membukanya.',
  'Perapian toko: paket peti diurutkan berdasarkan harga dan kartu paket skin yang baru.',
  '5 spell Elemental baru: Scorch, Snow Squall, Projectile Barrier, Stone Scream dan Elemental Surge.',
  'Elemental Pack baru di toko.',
  'Efek baru untuk Heal, Lightning Storm, Rage dan spell lainnya.',
  'Highlight of the Game: simpan momen terbaikmu sebagai video dan tonton ulang sepuluh terakhir di Achievements.',
  'Toko gem dan halaman paket yang dirancang ulang.',
  'Perbaikan bug dan performa yang lebih mulus.',
];

export const olderVersions = {
  head: ['Versi', 'Ukuran', 'Tanggal rilis'],
  rows: [
    ['2026.1.3480 (terbaru)', '112 MB', 'Des 2026'],
    ['2026.1.3056', '130 MB', 'Des 2026'],
    ['2026.1.2874', '199 MB', 'Des 2026'],
    ['2026.1.2478', '103 MB', 'Nov 2026'],
    ['2026.1.1761', '102 MB', 'Nov 2026'],
    ['2026.1.932', '203 MB', 'Agu 2026'],
  ],
};

export const safety = {
  title: 'Apakah Stick War Legacy Mod APK aman?',
  body: 'Kami memindai setiap file di VirusTotal sebelum mengunggahnya. Versi saat ini menunjukkan 0 deteksi dari 65 mesin pemindai.',
  after:
    'Simpanan mod tidak tersinkron ke Google Play Games, jadi cadangkan dulu progresmu sebelum berganti ponsel.',
};

export const pros: string[] = [
  'Gems, emas dan poin upgrade tanpa batas sejak hari pertama',
  'Semua skin, senjata dan armor terbuka',
  'Mod Menu membuat kamu bisa menyalakan atau mematikan cheat',
  'Bisa dimainkan offline',
];

export const cons: string[] = [
  'Tidak ada simpanan awan lewat Google Play Games',
  'Setiap pembaruan harus kamu pasang sendiri',
  'Play Protect menampilkan peringatan saat pemasangan',
  'Pembaruan resmi yang baru sampai ke mod beberapa hari kemudian',
];

export const sequel = {
  title: 'Apakah ada mod Stick War Legacy 2 atau Stick War 3?',
  body: 'Max Games Studios belum pernah merilis game bernama Stick War: Legacy 2. File dengan nama itu biasanya salinan Legacy yang diganti namanya. Sekuel aslinya adalah Stick War: Saga, yang juga dikenal sebagai Stick War 3, game terpisah dengan unduhannya sendiri.',
};

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Apakah mod ini bisa dimainkan offline?',
    a: 'Bisa. Campaign, Endless Deads, Tournament dan Missions semuanya jalan tanpa internet.',
  },
  {
    q: 'Bisakah Stick War Legacy Mod APK dimainkan di PC?',
    a: 'Bisa. Pasang emulator Android seperti BlueStacks atau LDPlayer, lalu seret file APK ke jendela emulator.',
  },
  {
    q: 'Apakah bisa jalan di iPhone atau iOS?',
    a: 'Tidak. File APK hanya jalan di Android. Di iPhone, kamu bisa memainkan Stick War: Legacy resmi dari App Store.',
  },
  {
    q: 'Bisakah akun saya diblokir karena memakai mod ini?',
    a: 'Tidak. Stick War: Legacy terutama game pemain tunggal melawan AI, jadi tidak ada permainan daring berperingkat yang bisa memblokirmu. Belum ada akun yang terblokir karena memakainya.',
  },
  {
    q: 'Apakah cheat-nya butuh alat terpisah atau root?',
    a: 'Tidak. Semua cheat sudah tertanam di dalam APK-nya, jadi kamu memasangnya seperti aplikasi biasa. Kamu tidak perlu root maupun alat hack tambahan.',
  },
  {
    q: 'Bisakah saya main multiplayer online dengan mod ini?',
    a: 'Tidak. Stick War: Legacy adalah game pemain tunggal melawan AI, jadi mod-nya bekerja di Campaign, Endless Deads, Tournament dan Missions. Tidak ada mode PvP online.',
  },
  {
    q: 'Apakah progres saya hilang saat memperbarui mod-nya?',
    a: 'Tidak, selama kamu memasang versi baru di atas yang lama tanpa mencopotnya lebih dulu. Langkah lengkapnya ada di halaman unduhan kami.',
  },
  {
    q: 'Bagaimana cara cepat mendapat gems di Stick War Legacy?',
    a: 'Di game aslinya kamu mendapat gems dari Missions, kemenangan Tournament dan peti. Mod ini memberimu gems tanpa batas sejak awal, jadi kamu bisa melewati grinding-nya.',
  },
];

/** Kata-kata yang ada di templat halaman: judul meta, label hero, daftar
 *  samping, semua heading, paragraf pembuka tiap bagian, serta alt dan
 *  keterangan tangkapan layar. Bentuknya mengikuti ../homepage.ts. */
export const chrome = {
  metaTitle: 'Stick War Legacy Mod APK v2026.1.3480 (Gems Tanpa Batas)',
  /* Google shows about 155 characters; the page's own intro ran far
     past that and was cut mid-sentence in the result. */
  metaDescription:
    'Stick War Legacy Mod APK v2026.1.3480 dengan Mod Menu, gems dan emas tanpa batas, serta 999 pasukan. Gratis, offline, tanpa root.',
  category: 'Strategi',
  modLine: 'Mod Menu, Gems Tanpa Batas, Emas dan Uang, 999 Pasukan, Peti Tanpa Batas',
  badges: { mod: 'Mod', offline: 'Offline', noRoot: 'Tanpa root' },
  strip: { version: 'Versi', size: 'Ukuran', android: 'Android', scan: 'Pemindaian virus' },
  androidValue: '7.0+',
  scanValue: '0/65',
  ctaDownload: (size: string) => `Unduh APK (${size})`,
  cta2: 'Versi Mod Menu',
  bandNote: (updated: string) =>
    `Diperbarui ${updated} · diuji di ponsel sungguhan · 0/65 di VirusTotal`,
  toc: [
    { id: 'info', label: 'Info aplikasi' },
    { id: 'unlocks', label: 'Apa yang dibuka' },
    { id: 'skins', label: 'Skin' },
    { id: 'which', label: 'Pilih versi yang mana' },
    { id: 'compare', label: 'Asli vs Mod' },
    { id: 'hack', label: 'Apakah ini hack?' },
    { id: 'about', label: 'Tentang gamenya' },
    { id: 'new', label: 'Yang baru' },
    { id: 'install', label: 'Cara memasang' },
    { id: 'versions', label: 'Versi lama' },
    { id: 'safe', label: 'Apakah aman?' },
    { id: 'proscons', label: 'Plus dan minus' },
    { id: 'faq', label: 'FAQ' },
  ],
  chipsIntro: 'Yang kamu dapat dari build ini:',
  ledeShot: {
    alt: 'Pertempuran dengan seluruh medan penuh unit dan penghitung menunjukkan 320 dari 50',
    caption: '320 unit di medan perang. Batasnya 50.',
  },
  tableHead: ['Detail', 'Nilai'] as [string, string],
  h: {
    info: 'Info Stick War Legacy Mod APK',
    unlocks: 'Apa saja yang dibuka Stick War Legacy Mod APK?',
    skins: 'Skin mod Stick War Legacy: Griffon, Lunarclops dan semua set',
    which: 'Versi mana yang sebaiknya kamu unduh: Mod Menu, VIP atau 99999?',
    compare: 'Stick War Legacy asli vs Mod APK',
    proof: 'Bukti mod-nya jalan',
    about: 'Stick War: Legacy itu game tentang apa?',
    whatsNew: (version: string) => `Apa yang baru di v${version}?`,
    install: 'Cara mengunduh, memasang dan memperbarui Stick War Legacy Mod APK',
    versions: 'Versi lama',
    proscons: 'Plus dan minus Stick War Legacy Mod APK',
    faq: 'FAQ',
  },
  unlocksIntro:
    'Mod ini mengubah cara kerja sumber daya di dalam game. Kampanye, unit dan mode-nya tetap sama seperti versi asli, tetapi kamu tidak akan pernah kehabisan gems, emas maupun poin upgrade.',
  proofIntro: 'Ini dari ponsel kami sendiri, menjalankan file yang ada di halaman ini.',
  proofShots: [
    {
      name: 'gems-skins',
      alt: 'Layar skin menunjukkan saldo gems 1.342.177.280 dengan skin Golden King terpasang',
      caption: '1.342.177.280 gems, dan skin Golden King terpasang.',
    },
    {
      name: 'army-320',
      alt: 'Pertempuran dengan penghitung unit menunjukkan 320 dari 50',
      caption: 'Penghitung unit menunjukkan 320/50 — batas pasukan terangkat.',
    },
    {
      name: 'spells-shop',
      alt: 'Toko spell dengan semua spell tersedia dan saldo gems 1.342.177.280',
      caption: 'Semua spell ada di toko, dibayar dari saldo gems.',
    },
  ],
  aboutShots: [
    {
      name: 'battle-night',
      alt: 'Pertempuran malam di Stick War: Legacy dengan unit miner, swordwrath dan spearton',
      caption: 'Satu pertempuran kampanye: tambang emas, latih unit, dorong patungnya.',
    },
    {
      name: 'level-map',
      alt: 'Peta level Stick War: Legacy menunjukkan stage 571 sampai 576',
      caption: 'Peta kampanyenya. Stage-nya terus berlanjut jauh melewati 500.',
    },
  ],
  subGameModes: 'Mode permainan',
  subBosses: 'Boss di Stick War Legacy',
  bossesBody:
    'Kampanyenya mengarah ke satu pertarungan besar. Di level terakhir, Last Stand, patung musuh retak terbuka dan Boss Giant keluar dari dalamnya. Hantaman gempanya mengenai satu kelompok sekaligus, jadi sebarkan pasukanmu dan habisi dia dengan Archidon dari jarak jauh sementara Spearton menahan garis depan. Griffon the Great bukan musuh: dia raksasa yang kamu beli seharga 1000 gems dan panggil di pihakmu sendiri, dan itu salah satu cara termudah menjatuhkan bossnya.',
  subUnits: 'Unit dan cara memakainya',
  installSteps: (size: string) => [
    `Ketuk <strong>Unduh APK</strong> dan simpan filenya (${size}).`,
    'Copot dulu versi Play Store. Android tidak bisa menyimpan dua salinan game yang sama.',
    'Izinkan aplikasi tidak dikenal: <code>Setelan &gt; Aplikasi &gt; Akses aplikasi khusus &gt; Pasang aplikasi tidak dikenal</code>, pilih peramban kamu lalu nyalakan <strong>Izinkan dari sumber ini</strong>. Di Android 7, pakai <code>Setelan &gt; Keamanan &gt; Sumber tidak dikenal</code>.',
    'Buka filenya lalu ketuk <strong>Pasang</strong>. Kalau Play Protect menampilkan peringatan, ketuk <strong>Detail selengkapnya &gt; Tetap pasang</strong>.',
    'Buka gamenya. Ikon Mod Menu muncul di sisi kiri layar.',
  ],
  callouts: [
    '<strong>Untuk memperbarui:</strong> pasang APK baru di atas yang lama. Jangan dicopot dulu, atau progresmu hilang.',
    '<strong>Error &ldquo;Aplikasi tidak terpasang&rdquo;:</strong> hapus versi Play Store, kosongkan 300 MB penyimpanan lalu unduh ulang filenya. Kalau masih gagal, pilih versi lama di bawah.',
  ],
  safetyShot: {
    alt: 'Laporan VirusTotal untuk stick-war-legacy-mod_2026.1.3480 menunjukkan 0 deteksi dari 65 mesin',
    caption:
      'VirusTotal: 0 deteksi dari 65 mesin pemindai. File 111,74 MB, SHA-256 berawalan ffdeddb512c6e564.',
    link: {
      href: 'https://www.virustotal.com/gui/file/ffdeddb512c6e56461ae87953cf3202829ccbba4b8088f996a16a8b9c7dbb5f8',
      text: 'Lihat laporannya di VirusTotal',
    },
  },
  dockCta: 'Unduh',
};
