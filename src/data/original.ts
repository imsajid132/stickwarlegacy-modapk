export const DOWNLOAD_URL = '/download/original/';
export const DOWNLOAD_OLD_URL = '/download/original-old/';

export const page = {
  title: 'Stick War: Legacy APK v2026.1.3480 Download (Original, Latest Version)',
  version: '2026.1.3480',
  size: '89 MB',
  intro:
    'Download the original, unmodified Stick War: Legacy APK by Max Games Studios. This is the same file Google Play installs, with the official signature and no changes.',
};

export const facts = [
  { label: 'Version', value: '2026.1.3480 (latest)' },
  { label: 'File', value: 'APKM bundle, 89 MB' },
  { label: 'Requires', value: 'Android 10 or higher, 64-bit (ARM64)' },
  { label: 'Older APK', value: 'runs on Android 7.0+' },
  { label: 'Google Play', value: '4.8 stars, 100M+ installs' },
  { label: 'Price', value: 'Free, with ads and in-app purchases' },
  { label: 'Updated', value: '17 December 2026' },
];

export const lede = [
  'Stick War: Legacy is the mobile version of the classic Stick War web game, and Google Play lists more than 100 million installs. You lead the nation of Order, mine gold, train Swordwrath, Archidon, Spearton, Magikill and Giant units, and capture every territory in Inamorta.',
];

export const infoTable: [string, string][] = [
  ['App name', 'Stick War: Legacy'],
  ['Package name', 'com.maxgames.stickwarlegacy'],
  ['Developer', 'Max Games Studios (1004319 Alberta Ltd, Canada)'],
  ['Category', 'Strategy'],
  ['Latest version', '2026.1.3480'],
  ['File type and size', 'APKM bundle, 89 MB'],
  ['Requires', 'Android 10+, ARM64'],
  ['Languages', 'English and 46 more'],
  ['Content rating', 'Teen (Google Play), 13+ (App Store)'],
  ['Google Play rating', '4.8 stars, about 3 million reviews'],
  ['Price', 'Free, contains ads and in-app purchases'],
];

export const filePicker = {
  head: ['Your phone', 'File to download', 'Version'],
  rows: [
    ['Android 10 or newer, 64-bit', 'APKM (latest)', '2026.1.3480'],
    ['Android 7.0 to 9', 'APK (older)', '2026.1.2779 or older'],
    ['32-bit phone', 'APK (older)', '2026.1.2487 or older'],
  ],
};


export const signature: [string, string][] = [
  ['Package name', 'com.maxgames.stickwarlegacy'],
  ['Certificate signature (MD5)', '962bb5db2056f0c065e14ed4bfdc3c75'],
  ['File SHA-256 (v2026.1.3480)', '1bcd34ecdc1b17a9e3cc87b727c1d001435e47a95b1d28149dbae59fbd9dc51a'],
];

export const olderVersions = {
  head: ['Version', 'Requires', 'Date'],
  rows: [
    ['2026.1.3480 (latest)', 'Android 10', 'Dec 17, 2026'],
    ['2026.1.3056', 'Android 10', 'Dec 9, 2026'],
    ['2026.1.2874', 'Android 10', 'Dec 6, 2026'],
    ['2026.1.2866', 'Android 10', 'Dec 4, 2026'],
    ['2026.1.2779', 'Android 7.0', 'Dec 7, 2026'],
    ['2026.1.2487', 'Android 7.0', 'Nov 28, 2026'],
    ['2026.1.2480', 'Android 7.0', 'Nov 27, 2026'],
  ],
};


export const whatYouGet: { term: string; desc: string }[] = [
  { term: 'Classic Campaign', desc: 'the story of the Order Empire, with 6 bonus levels.' },
  { term: 'Missions Mode', desc: 'new levels every week on a saga-style map.' },
  { term: 'Endless Deads', desc: 'zombie survival for as many nights as you can last.' },
  { term: 'Tournament', desc: 'AI challengers in a fight for the Crown of Inamorta.' },
  { term: 'Crowns', desc: 'clear every level on Normal, Hard and Insane.' },
  { term: 'Skins', desc: 'every character has skins with their own perks.' },
];

export const pros = [
  'Real-time strategy with direct control of any unit',
  'Four game modes plus weekly missions',
  'Simple touch controls, works offline',
];

export const cons = [
  'Progress feels slow without in-app purchases',
  'Large battles make unit selection hard',
  'Shows ads unless you pay or use Play Pass',
];

export const prices = {
  head: ['Item', 'Price'],
  rows: [
    ['530 Gems', '$2.99'],
    ['2,100 Gems', '$11.99'],
    ['7,000 Gems', '$27.99'],
    ['Disable Ads', '$2.99'],
    ['Starter Pack / Chaos Pack', '$17.99'],
    ['Super Pack', '$33.99'],
  ],
};

export const comparison = {
  head: ['', 'Original APK (this page)', 'Mod APK'],
  rows: [
    ['Gems and gold', 'Earned or bought', 'Unlimited'],
    ['Signature', 'Official Max Games Studios', 'Changed by the modder'],
    ['Google Play cloud save', 'Yes', 'No'],
    ['Ads', 'Yes', 'No'],
    ['Updates', 'Same as Google Play', 'A few days later'],
  ],
};

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Is this Stick War: Legacy APK the original?',
    a: 'Yes. It has the package name com.maxgames.stickwarlegacy and the official Max Games Studios signature. We do not change the file.',
  },
  {
    q: 'Why does the latest version need Android 10?',
    a: 'Max Games Studios raised the minimum Android version in recent builds. If your phone runs Android 7 to 9, install version 2026.1.2779 or older from the table above.',
  },
  {
    q: 'Is Stick War: Legacy free?',
    a: 'Yes. The game is free to download and play. It shows ads and sells gems and packs, which you can skip.',
  },
  {
    q: 'Does Stick War: Legacy work offline?',
    a: 'Yes. Campaign, Missions, Endless Deads and Tournament run without internet. You only need a connection for cloud save and purchases.',
  },
  {
    q: 'Is there a Stick War: Legacy 2?',
    a: 'No. The next game in the series is Stick War: Saga, also called Stick War 3.',
  },
];

/** The wording held in the page template: meta title, hero labels, the
 *  sidebar list, every section heading and the prose around the tables.
 *  Paragraphs that carry a link are HTML, rendered with `set:html`. */
export const chrome = {
  metaTitle: 'Stick War: Legacy APK v2026.1.3480 (Original Download)',
  /* Google shows about 155 characters; the page's own intro ran far
     past that and was cut mid-sentence in the result. */
  metaDescription:
    'Download the original Stick War: Legacy APK and XAPK by Max Games Studios, v2026.1.3480. Official signature, no changes, install steps inside.',
  developer: 'Max Games Studios',
  category: 'Strategy',
  badges: ['Original file', 'Official signature', 'No changes'],
  strip: { version: 'Version', size: 'Size', format: 'Format', android: 'Android' },
  formatValue: 'APKM',
  androidValue: '10+',
  cta: (size: string) => `Download APKM (${size})`,
  cta2: 'Older APK for Android 7 to 9',
  crumb: 'Original APK',
  toc: [
    { id: 'info', label: 'App info' },
    { id: 'which', label: 'APK or XAPK?' },
    { id: 'install', label: 'How to install' },
    { id: 'verify', label: 'Check the file is original' },
    { id: 'versions', label: 'Older versions' },
    { id: 'features', label: 'What you get' },
    { id: 'proscons', label: 'Pros and cons' },
    { id: 'prices', label: 'In-app purchases' },
    { id: 'platforms', label: 'PC and iPhone' },
    { id: 'compare', label: 'Original vs Mod' },
    { id: 'faq', label: 'FAQ' },
  ],
  ledeClosing:
    'This page gives you the original file for phones without Google Play, for installing an older version, or for keeping a backup. Want unlimited gems and a Mod Menu instead? Get the <a href="/">Stick War Legacy Mod APK</a>.',
  tableHead: ['Detail', 'Value'] as [string, string],
  checkHead: ['Check', 'Value'] as [string, string],
  h: {
    info: 'Stick War: Legacy APK info',
    which: 'APK or XAPK: which file do you need?',
    install: 'How to install Stick War: Legacy APK or XAPK',
    verify: 'How to check the file is original',
    versions: 'Stick War: Legacy older versions',
    features: 'What you get in Stick War: Legacy',
    proscons: 'Pros and cons',
    prices: 'In-app purchases and how to avoid them',
    platforms: 'Play Stick War: Legacy on PC and iPhone',
    compare: 'Original APK vs Mod APK',
    faq: 'FAQ',
  },
  whichIntro:
    'Recent versions of Stick War: Legacy ship as a bundle instead of a single APK: one package that holds the base APK plus the extra parts your phone needs. The file here is an APKM, the bundle format used by APKMirror, and it installs exactly the way an XAPK does. Older versions still come as a single APK. Pick the file by your Android version.',
  whichAfter:
    'To check your Android version, open <code>Settings &gt; About phone</code>. To check 32-bit or 64-bit, install a free app such as CPU-Z and look at the &ldquo;Kernel Architecture&rdquo; line.',
  subApk: 'Install the APK (Android 7 to 9)',
  apkSteps: [
    'Download the APK file.',
    'Allow unknown apps: <code>Settings &gt; Apps &gt; Special app access &gt; Install unknown apps</code>, pick your browser and turn on <strong>Allow</strong>.',
    'Open the file from Downloads and tap <strong>Install</strong>.',
  ],
  subXapk: 'Install the APKM bundle (Android 10 and newer)',
  xapkSteps: [
    'Download the APKM file.',
    'Install a free split-APK installer such as SAI (Split APKs Installer) or the APKMirror Installer. Both open APKM and XAPK files.',
    'Open the installer, select the APKM file and tap <strong>Install</strong>.',
    'Open Stick War: Legacy. If the game sends you to Google Play, install it once from Google Play, then use the APKM only for later updates.',
  ],
  updateNote:
    '<strong>To update:</strong> install the new file over the old one without uninstalling. Your progress stays on the phone.',
  verifyIntro:
    'A real Stick War: Legacy file always has the same package name and developer signature. If either one differs, the file was changed.',
  verifyShot: {
    alt: 'Stick War: Legacy on Google Play, listed by Max Games Studios with 4.7 stars from 3.25 million reviews and over 100 million downloads',
    caption:
      'The Google Play listing to check against: Max Games Studios, 4.7 stars, 3.25M reviews, 100M+ downloads.',
  },
  verifyAfter:
    'You can read the package name and signature with a free app such as APK Analyzer before you install. If the signature does not match, delete the file.',
  pricesIntro:
    'The game is free, but the shop sells gems, chests and packs. App Store prices in US dollars:',
  pricesShot: {
    alt: 'The in-game shop showing paid packs priced in rupees',
    caption:
      'The in-game shop. Prices show in your own currency, so what you see may differ from the table above.',
  },
  pricesAfter:
    'Google Play Pass subscribers get the game with no ads and no in-app purchases. If you want unlimited gems for free, the <a href="/">Stick War Legacy Mod APK</a> gives them without any purchase.',
  platforms: [
    '<strong>PC:</strong> Google Play Games on PC lists Stick War: Legacy for Windows, so you can play the official version with a keyboard and mouse. You can also open this APK in an Android emulator such as BlueStacks.',
    '<strong>iPhone and iPad:</strong> download Stick War: Legacy from the App Store. It needs iOS 15 or later and takes 153.8 MB. APK files do not run on iPhone.',
  ],
  compareAfter:
    'Pick the original for a clean install with cloud save. Pick the <a href="/">mod</a> if you want every skin and upgrade without paying.',
  faqAfter:
    'Looking for the sequel? See our <a href="/stick-war-saga-mod-apk/">Stick War Saga Mod APK</a> page.',
};
