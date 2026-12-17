/** Halaman prosa (Tentang, Kontak, Penafian, DMCA, Privasi) dalam Bahasa
 *  Indonesia. Bentuknya mengikuti ../legal.ts; tautan memakai awalan /id/. */

import {
  SITE_NAME, DOMAIN, EMAIL, DMCA_EMAIL, PRIVACY_EMAIL,
  TEST_PHONE, MESSAGE_RETENTION, ANALYTICS, ANALYTICS_RETENTION,
} from '../site.ts';

const BALAS = '48 jam';
const JENDELA_UPDATE = 'dalam 1 sampai 3 hari';
const TINJAUAN_DMCA = '2 hari kerja';

export const about = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Tentang Kami | Situs Penggemar Stick War Legacy',
  title: `Tentang ${SITE_NAME}`,
  description: `${SITE_NAME} adalah situs penggemar Stick War: Legacy dari Max Games Studios. Cara kami menguji tiap file, dan cara menghubungi kami.`,
  crumb: 'Tentang',
  intro: [
    `${SITE_NAME} adalah situs penggemar untuk satu game saja: Stick War: Legacy dari Max Games Studios. Kami menerbitkan <a href="/id/">Stick War Legacy Mod APK</a>, <a href="/id/stick-war-legacy-mod-menu/">versi Mod Menu</a>, <a href="/id/stick-war-legacy-apk/">APK asli</a> dan <a href="/id/stick-war-saga-mod-apk/">mod Stick War: Saga</a>, lengkap dengan langkah pemasangan untuk tiap file.`,
    `Kami fokus pada satu game supaya setiap file tetap mutakhir. Begitu Max Games Studios merilis versi baru, kami memperbarui file, nomor versi dan daftar Yang Baru ${JENDELA_UPDATE}.`,
  ],
  checks: {
    title: 'Bagaimana kami memeriksa setiap file',
    items: [
      `Kami memasang setiap file di ponsel Android sungguhan${TEST_PHONE ? ` (${TEST_PHONE})` : ''} dan menguji fitur mod-nya sebelum diterbitkan.`,
      'Kami memindai setiap file di VirusTotal dan menautkan hasilnya di halaman unduhan.',
      'Kami mencantumkan versi, ukuran, syarat Android dan fitur mod yang tepat untuk tiap file.',
      'Kami menurunkan file pada hari yang sama bila ada pembaca melaporkan masalah yang bisa kami pastikan.',
    ],
  },
  not: {
    title: 'Apa yang bukan kami',
    body: `${SITE_NAME} tidak berafiliasi dengan, tidak didukung oleh dan tidak terhubung dengan Max Games Studios. Stick War: Legacy dan Stick War: Saga adalah merek dagang pemiliknya. Baca <a href="/id/disclaimer/">Penafian</a> kami untuk detailnya.`,
  },
  contact: {
    title: 'Hubungi kami',
    body: `Menemukan tautan rusak atau file yang tidak mau terpasang? Tulis ke kami lewat <a href="/id/contact/">halaman Kontak</a> dan kami membalas dalam ${BALAS}.`,
  },
};

export const contact = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Hubungi Kami | Laporkan Tautan atau File Rusak',
  title: 'Hubungi Kami',
  description:
    'Laporkan tautan rusak, file yang tidak bisa dipasang atau fitur mod yang tidak jalan. Permintaan DMCA dan pertanyaan umum juga kami terima.',
  crumb: 'Kontak',
  intro:
    'Gunakan halaman ini untuk melaporkan tautan rusak, file yang tidak bisa dipasang, atau fitur mod yang tidak jalan. Kamu juga bisa mengirim permintaan DMCA dan pertanyaan umum di sini.',
  emailLine: `<strong>Email:</strong> ${EMAIL}. Kami membalas dalam ${BALAS}, Senin sampai Jumat.`,
  form: {
    title: 'Kirim pesan',
    name: 'Nama',
    email: 'Email',
    topic: 'Topik',
    fileField: 'Halaman atau file',
    filePlaceholder: 'Nama file atau URL halaman',
    fileHint: 'Terisi otomatis saat kamu datang lewat tombol &ldquo;Laporkan tautan rusak&rdquo;.',
    device: 'Model ponsel dan versi Android',
    devicePlaceholder: 'misalnya Redmi Note 12, Android 13',
    message: 'Pesan',
    required: 'wajib',
    optional: 'opsional',
    submit: 'Kirim pesan',
    noHandler: `Penangan formulir belum terpasang, jadi untuk sementara silakan tulis ke ${EMAIL}.`,
  },
  topics: ['Tautan rusak', 'File tidak jalan', 'Masalah fitur mod', 'DMCA', 'Lainnya'],
  before: {
    title: 'Sebelum kamu menulis',
    items: [
      '<strong>&ldquo;Aplikasi tidak terpasang&rdquo;:</strong> copot dulu versi Play Store, lalu coba lagi.',
      '<strong>Mod Menu tidak muncul:</strong> lihat solusinya di <a href="/id/stick-war-legacy-mod-menu/#fixes">halaman Mod Menu</a>.',
      '<strong>Permintaan hak cipta:</strong> ikuti langkah di <a href="/id/dmca/">halaman DMCA</a> kami agar bisa kami tangani lebih cepat.',
    ],
  },
};

export const disclaimer = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Penafian | Situs Penggemar Independen Stick War',
  title: 'Penafian',
  description: `${SITE_NAME} adalah situs penggemar independen, tidak berafiliasi dengan Max Games Studios. Merek dagang, file modifikasi, jaminan dan iklan.`,
  crumb: 'Penafian',
  intro: `${SITE_NAME} adalah situs penggemar independen. Kami tidak berafiliasi dengan, tidak didukung oleh dan tidak disponsori oleh Max Games Studios, Google maupun Apple.`,
  sections: [
    {
      id: 'trademarks',
      title: 'Merek dagang',
      body: [
        'Stick War, Stick War: Legacy dan Stick War: Saga adalah merek dagang pemiliknya masing-masing. Kami memakai nama-nama itu hanya untuk menjelaskan game dan file di situs ini. Semua gambar dan logo game adalah milik pemiliknya.',
      ],
    },
    {
      id: 'modified',
      title: 'File modifikasi',
      body: [
        'File Mod APK dan Mod Menu di situs ini dimodifikasi oleh pihak ketiga dan bukan rilis resmi. Kami menguji dan memindainya, tetapi kami tidak bisa menjamin setiap file jalan di setiap perangkat. Kamu mengunduh dan memasangnya atas risikomu sendiri.',
        'Aplikasi modifikasi mungkin tidak menerima pembaruan resmi, simpanan awan atau dukungan dari pengembang. Memakai aplikasi modifikasi pada akun daring bisa melanggar ketentuan game dan berujung pada pembatasan akun tersebut.',
      ],
    },
    {
      id: 'support',
      title: 'Dukung pengembangnya',
      note:
        'Kalau kamu menikmati Stick War: Legacy, unduh versi resminya dari Google Play atau App Store dan dukung Max Games Studios.',
    },
    {
      id: 'warranty',
      title: 'Tanpa jaminan',
      body: [
        `Semua konten dan file kami sediakan &ldquo;apa adanya&rdquo;, tanpa jaminan dalam bentuk apa pun. ${SITE_NAME} tidak bertanggung jawab atas kehilangan data, kerusakan perangkat atau kerugian lain yang timbul dari penggunaan situs ini maupun filenya.`,
      ],
    },
    {
      id: 'ads',
      title: 'Iklan dan tautan',
      body: [
        'Situs ini menayangkan iklan agar tetap gratis dan mungkin menautkan ke situs lain. Kami tidak mengendalikan isi iklan maupun situs luar dan tidak bertanggung jawab atasnya.',
      ],
    },
    {
      id: 'contact',
      title: 'Kontak',
      note: 'Ada pertanyaan soal penafian ini? Tulis ke kami lewat <a href="/id/contact/">halaman Kontak</a>.',
    },
  ],
};

export const dmca = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Kebijakan DMCA | Pemberitahuan dan Penurunan Konten',
  title: 'Kebijakan DMCA',
  description: `Cara mengirimkan pemberitahuan DMCA ke ${SITE_NAME}, apa saja isinya, berapa cepat kami meninjaunya dan cara mengajukan sanggahan.`,
  crumb: 'DMCA',
  intro: `${SITE_NAME} menghormati hak kekayaan intelektual pihak lain dan menanggapi pemberitahuan yang sah berdasarkan Digital Millennium Copyright Act (DMCA). Kalau kamu yakin ada konten di situs ini yang melanggar hak ciptamu, kirimkan pemberitahuan dan akan kami tinjau.`,
  notice: {
    title: 'Cara mengirim pemberitahuan DMCA',
    lead: `Kirim email ke ${DMCA_EMAIL} dengan subjek &ldquo;DMCA Notice&rdquo;. Pemberitahuanmu harus memuat:`,
    steps: [
      'Tanda tanganmu, fisik atau elektronik, sebagai pemilik hak cipta atau kuasa yang berwenang.',
      'Karya berhak cipta yang kamu anggap dilanggar.',
      'URL persis konten tersebut di situs kami.',
      'Nama, alamat, nomor telepon dan email kamu.',
      'Pernyataan bahwa kamu meyakini dengan itikad baik bahwa penggunaannya tidak diizinkan oleh pemilik, kuasanya, maupun hukum.',
      'Pernyataan, di bawah sumpah, bahwa keterangan dalam pemberitahuanmu akurat dan bahwa kamu adalah pemiliknya atau berwenang bertindak untuk pemiliknya.',
    ],
  },
  next: {
    title: 'Apa yang kami lakukan berikutnya',
    note: `Kami meninjau setiap pemberitahuan yang lengkap dalam ${TINJAUAN_DMCA}. Kalau pemberitahuannya sah, kami menurunkan atau menonaktifkan kontennya dan membalasmu lewat email.`,
  },
  counter: {
    title: 'Sanggahan',
    body: [
      'Kalau kami menurunkan kontenmu karena keliru, kamu bisa mengirim sanggahan ke email yang sama. Sertakan tanda tanganmu, URL yang diturunkan, pernyataan di bawah sumpah bahwa penurunan itu keliru, serta persetujuanmu atas yurisdiksi pengadilan di alamatmu.',
    ],
  },
};

export const privacy = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Kebijakan Privasi | Cookie, Iklan dan Datamu',
  title: 'Kebijakan Privasi',
  description: `Apa yang dikumpulkan ${SITE_NAME}, bagaimana kami memakainya, cara kerja cookie iklan dan pilihan yang kamu punya.`,
  crumb: 'Kebijakan Privasi',
  intro: `Kebijakan Privasi ini menjelaskan informasi apa yang dikumpulkan ${SITE_NAME} (${DOMAIN}), bagaimana kami memakainya dan pilihan apa yang kamu punya. Dengan memakai situs ini, kamu menyetujui kebijakan ini.`,
  collect: {
    title: 'Informasi yang kami kumpulkan',
    form: { term: 'Data formulir kontak:', desc: 'nama, email dan pesanmu saat kamu menulis ke kami.' },
    usage: ANALYTICS
      ? {
          term: 'Data penggunaan:',
          desc: `halaman yang dikunjungi, jenis perangkat, peramban, negara dan sumber rujukan, dikumpulkan oleh ${ANALYTICS}.`,
        }
      : null,
    cookies: {
      term: 'Cookie:',
      desc: 'berkas kecil yang mengingat preferensimu serta membantu kami mengukur lalu lintas dan menayangkan iklan.',
    },
    note: 'Kami tidak meminta kamu membuat akun. Kami tidak mengumpulkan data pembayaran.',
  },
  use: {
    title: 'Bagaimana kami memakai informasimu',
    items: [
      'Untuk membalas pesanmu dan memperbaiki masalah yang dilaporkan.',
      'Untuk memahami halaman dan file mana yang dipakai orang, supaya kami bisa memperbaiki situs.',
      'Untuk menayangkan iklan yang membuat situs ini tetap gratis.',
    ],
  },
  adsense: {
    title: 'Google AdSense dan cookie iklan',
    body: [
      'Vendor pihak ketiga, termasuk Google, memakai cookie untuk menayangkan iklan berdasarkan kunjunganmu sebelumnya ke situs ini dan situs lain. Penggunaan cookie iklan oleh Google memungkinkan Google dan mitranya menayangkan iklan berdasarkan kunjunganmu ke situs ini dan situs lain.',
      'Kamu bisa menolak iklan yang dipersonalisasi lewat halaman Setelan Iklan Google. Kamu juga bisa menolak sebagian cookie vendor pihak ketiga di www.aboutads.info.',
    ],
  },
  sections: [
    {
      id: 'cookies',
      title: 'Pilihan cookie',
      note: 'Kamu bisa memblokir atau menghapus cookie lewat setelan peramban. Sebagian bagian situs mungkin tidak bekerja sebagaimana mestinya tanpa cookie.',
    },
    {
      id: 'sharing',
      title: 'Berbagi data',
      note: 'Kami tidak menjual informasi pribadimu. Kami hanya berbagi data dengan layanan yang menjalankan situs ini (analitik, iklan dan hosting) atau bila diwajibkan hukum.',
    },
    {
      id: 'retention',
      title: 'Penyimpanan data',
      note: ANALYTICS_RETENTION
        ? `Kami menyimpan pesan kontak selama ${MESSAGE_RETENTION} lalu menghapusnya. Data analitik mengikuti setelan penyimpanan ${ANALYTICS_RETENTION}.`
        : `Kami menyimpan pesan kontak selama ${MESSAGE_RETENTION} lalu menghapusnya.`,
    },
    {
      id: 'rights',
      title: 'Hakmu',
      note: `Tergantung tempat tinggalmu (misalnya di bawah GDPR di Eropa atau CCPA di California), kamu bisa meminta melihat, memperbaiki atau menghapus data pribadi yang kami simpan tentangmu. Kirim email ke ${PRIVACY_EMAIL} dan kami membalas dalam 30 hari.`,
    },
    {
      id: 'children',
      title: 'Anak-anak',
      note: 'Situs ini tidak ditujukan untuk anak di bawah 13 tahun, dan kami tidak dengan sengaja mengumpulkan data pribadi mereka. Kalau kamu yakin ada anak yang mengirimkan data pribadi ke kami, hubungi kami dan akan kami hapus.',
    },
    {
      id: 'links',
      title: 'Tautan pihak ketiga',
      note: 'Halaman kami menautkan ke situs lain, seperti Google Play dan VirusTotal. Kebijakan privasi mereka sendiri berlaku saat kamu mengunjunginya.',
    },
    {
      id: 'changes',
      title: 'Perubahan kebijakan ini',
      note: 'Kami dapat memperbarui kebijakan ini dan akan mengubah tanggal &ldquo;Terakhir diperbarui&rdquo; di bagian atas. Silakan periksa halaman ini dari waktu ke waktu.',
    },
  ],
};

export const download = {
  crumb: 'Unduh',
  title: (name: string, version: string) => `Unduh ${name} v${version}`,
  titleWithSize: (name: string, _version: string, size: string) =>
    `Unduh ${name} (${size})`,
  description: (name: string, version: string) =>
    `Halaman unduhan ${name} v${version}. Detail file, langkah pemasangan dan solusi untuk masalah unduhan.`,
  tableHead: ['File', 'Detail'] as [string, string],
  rowFileName: 'Nama file',
  rowVersion: 'Versi',
  rowSize: 'Ukuran',
  countdownBefore: 'Unduhanmu dimulai dalam',
  countdownAfter: 'detik. Kalau tidak mulai juga, ketuk tombol di bawah.',
  countdownDone: 'Unduhanmu seharusnya sudah mulai. Kalau belum, ketuk tombol di bawah.',
  button: (size: string) => `Unduh (${size})`,
  install: {
    title: 'Cara memasang',
    steps: [
      'Copot versi Play Store dari game ini.',
      'Buka filenya dari folder Download.',
      'Izinkan aplikasi tidak dikenal untuk peramban kamu saat Android meminta.',
      'Ketuk <strong>Pasang</strong>, lalu buka gamenya.',
    ],
    fullSteps: (href: string, label: string) =>
      `Langkah lengkap beserta tangkapan layarnya ada di halaman <a href="${href}">${label}</a>.`,
  },
  problems: {
    title: 'Masalah unduhan',
    report: 'Laporkan tautan rusak',
    items: [
      {
        q: 'Unduhannya lambat',
        a: 'Pindah dari data seluler ke Wi-Fi lalu coba lagi. File besar juga bisa melambat pada jam sibuk.',
      },
      {
        q: 'Tautan unduhan tidak jalan',
        a: 'Muat ulang halamannya lalu ketuk tombolnya lagi. Kalau masih gagal, laporkan lewat tombol di bawah.',
      },
      {
        q: '"Aplikasi tidak terpasang"',
        a: 'Copot versi Play Store dan kosongkan ruang penyimpanan minimal 1 GB. Lalu unduh ulang filenya, karena unduhan yang rusak adalah penyebab paling umum.',
      },
      {
        q: 'Play Protect menampilkan peringatan',
        a: 'Google Play Protect memperingatkan setiap aplikasi yang bukan berasal dari Play Store. Ketuk Detail selengkapnya > Tetap pasang untuk melanjutkan.',
      },
      {
        q: 'Bagaimana memperbarui tanpa kehilangan progres?',
        a: 'Pasang file baru di atas yang lama. Jangan dicopot dulu, atau simpananmu hilang.',
      },
    ],
  },
  others: { title: 'Unduhan lain' },
};

/** Kata-kata untuk tiap file; faktanya tetap di ../downloads.ts. */
export const files: Record<
  string,
  { name: string; from: { label: string; href: string }; rows: [string, string][] }
> = {
  '': {
    name: 'Stick War Legacy Mod APK',
    from: { label: 'Stick War Legacy Mod APK', href: '/id/' },
    rows: [
      ['Mod', 'Mod Menu, Gems Tanpa Batas, Emas dan Uang, 999 Pasukan'],
      ['Membutuhkan', 'Android 7.0+'],
      ['Pemindaian virus', '0/61 di VirusTotal'],
    ],
  },
  'mod-menu': {
    name: 'Stick War Legacy Mod Menu APK',
    from: { label: 'Stick War Legacy Mod Menu APK', href: '/id/stick-war-legacy-mod-menu/' },
    rows: [
      ['Mod', 'God Mode, One Hit Kill, unit spawner, gems dan emas, auto buy'],
      ['Membutuhkan', 'Android 7.1+, 64-bit'],
      ['Pemindaian virus', '59 dari 60 mesin bersih; 1 menandai kunci penandatanganan'],
    ],
  },
  original: {
    name: 'Stick War: Legacy XAPK (asli)',
    from: { label: 'Stick War: Legacy APK', href: '/id/stick-war-legacy-apk/' },
    rows: [
      ['Mod', 'Tidak ada. Ini file asli tanpa modifikasi dari Max Games Studios.'],
      ['Tipe file', 'XAPK, jadi perlu pemasang split APK'],
      ['Membutuhkan', 'Android 10 atau lebih baru, 64-bit (ARM64)'],
    ],
  },
  'original-old': {
    name: 'Stick War: Legacy APK untuk Android 7–9',
    from: { label: 'Stick War: Legacy APK', href: '/id/stick-war-legacy-apk/' },
    rows: [
      ['Mod', 'Tidak ada. Ini file asli tanpa modifikasi dari Max Games Studios.'],
      ['Tipe file', 'APK biasa. Buka lalu pasang, tanpa aplikasi tambahan.'],
      ['Membutuhkan', 'Android 7.0 sampai 9. Di Android 10 atau lebih baru, pakai XAPK terbaru.'],
      ['Kenapa ukurannya besar', 'File ini memuat ketiga tipe prosesor sekaligus, jadi bisa dipasang di ponsel mana pun.'],
    ],
  },
  saga: {
    name: 'Stick War Saga Mod APK',
    from: { label: 'Stick War Saga Mod APK', href: '/id/stick-war-saga-mod-apk/' },
    rows: [
      ['Mod', 'Emas dan mana tanpa batas, pemanggilan unit gratis, Mod Menu'],
      ['Membutuhkan', 'Android 7.0+'],
      ['Pemindaian virus', '0/58 di VirusTotal'],
    ],
  },
};
