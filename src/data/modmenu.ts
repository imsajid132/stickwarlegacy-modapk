export const DOWNLOAD_URL = '/download/mod-menu/';

export const page = {
  title: 'Stick War Legacy Mod Menu APK v2026.1.3056 (God Mode, One Hit, No Key)',
  version: '2026.1.3056',
  size: '108 MB',
  intro:
    'Download the Stick War Legacy Mod Menu APK and control the game from an in-game panel. Switch God Mode, One Hit, unit spawner, unlimited gems and free shopping on or off during any battle.',
};

export const facts = [
  { label: 'Version', value: '2026.1.3056 (latest)' },
  { label: 'Size', value: '108 MB' },
  { label: 'Requires', value: 'Android 7.0+, 32-bit and 64-bit' },
  { label: 'Key needed', value: 'No' },
  { label: 'Menu options', value: '15' },
  { label: 'Updated', value: '10 December 2026' },
  { label: 'Virus scan', value: '0/65 on VirusTotal' },
];

export const lede = [
  'The Stick War Legacy Mod Menu is a modified build of Stick War: Legacy with a floating control panel inside the game. You tap the panel, switch on the cheats you want and switch them off again whenever you like. It works offline and needs no root.',
  'A regular mod APK turns every cheat on for good. The Mod Menu gives you the choice, so you can test God Mode on a hard Mission level and still play a fair Tournament run. Below you will find every option, how to open the menu, the VIP and FM versions and fixes for the usual problems.',
];

export const infoTable: [string, string][] = [
  ['App name', 'Stick War: Legacy (Mod Menu)'],
  ['Package name', 'com.maxgames.stickwarlegacy'],
  ['Developer', 'Max Games Studios'],
  ['Latest version', '2026.1.3056'],
  ['Size', '108 MB'],
  ['Requires', 'Android 7.0+, 2 GB RAM'],
  ['Architecture', 'arm64-v8a / armeabi-v7a'],
  ['Key or password', 'Not needed'],
  ['Root', 'Not needed'],
  ['Works offline', 'Yes'],
  ['Last updated', '10 December 2026'],
];


export const featureGroups: {
  name: string;
  items: { term: string; desc: string }[];
}[] = [
  {
    name: 'Resource options',
    items: [
      { term: 'Unlimited gems', desc: 'your gem count stays full after every purchase.' },
      { term: 'Unlimited gold', desc: 'gold refills in battle, so you never wait for miners.' },
      { term: 'Free Shopping', desc: 'buys store items and gem packs at no cost.' },
      { term: 'Free chests', desc: 'opens any chest without spending gems.' },
      { term: 'Unlimited upgrade points', desc: 'upgrades every unit and spell to max level.' },
    ],
  },
  {
    name: 'Combat options',
    items: [
      { term: 'God Mode', desc: 'your units take no damage.' },
      { term: 'One Hit', desc: 'each attack kills the enemy unit it hits.' },
      { term: 'Damage Multiplier', desc: 'raises your damage by a set amount.' },
      { term: 'Click Victory', desc: 'wins the current battle instantly.' },
    ],
  },
  {
    name: 'Army options',
    items: [
      { term: 'Unit Spawner', desc: 'adds units to the field without training them.' },
      { term: 'Unlimited Population', desc: 'removes the army cap, so you can field hundreds of units.' },
      { term: 'Fast Build', desc: 'trains units and recharges spells with no wait.' },
    ],
  },
  {
    name: 'Speed options',
    items: [
      { term: 'Fast Attack', desc: 'your units attack faster.' },
      { term: 'Fast Run', desc: 'your units cross the map faster.' },
    ],
  },
  {
    name: 'Unlock options',
    items: [
      { term: 'All skins', desc: 'unlocks every skin set, including Leaf, Ice, Lava and Vampire.' },
      { term: 'All levels', desc: 'opens every Campaign and Missions level.' },
    ],
  },
];



export const menuVersions = {
  head: ['Version', 'What it adds', 'Key'],
  rows: [
    ['VIP Mod Menu', '99,999 gold, 999 army, all VIP skins, plus the standard menu', 'No'],
    ['FM Mod Menu', 'Menu with God Mode, One Hit, speed and spawn options', 'Varies'],
    ['Mega Menu', '10 or more options in one panel', 'No'],
    ['MKGamer menu', 'Free Shopping, unlocked skins and levels, One Hit, unlimited HP', 'Yes: "MKGAMER"'],
  ],
};

export const menuVersionsNote =
  'Our file is the VIP Mod Menu build and needs no key. If another menu asks for a key, the key usually sits in the uploader’s video description or on the download page.';

export const comparison = {
  head: ['Feature', 'Original', 'Regular Mod APK', 'Mod Menu APK'],
  rows: [
    ['Gems and gold', 'Earned or bought', 'Unlimited, always on', 'Unlimited, switch on or off'],
    ['God Mode, One Hit', 'No', 'No', 'Yes'],
    ['Unit spawner, no army cap', 'No', '999 army only', 'Yes'],
    ['Turn cheats off', 'Not needed', 'No', 'Yes'],
    ['Best for', 'Fair play', 'Easy progress', 'Full control'],
  ],
};


export const whatsNew = [
  "A chest odds screen shows every chest's drop chances and top prizes before you open it.",
  '5 new Elemental spells: Scorch, Snow Squall, Projectile Barrier, Stone Scream and Elemental Surge.',
  'An Equip All Skins button and new Pyroblaze and Salvage skins.',
  'Highlight of the Game saves your best moment as a video.',
];


export const deviceReqs = {
  head: ['', 'Minimum', 'Recommended'],
  rows: [
    ['Android', '7.0', '10 or newer'],
    ['RAM', '2 GB', '4 GB'],
    ['Free storage', '1 GB', '2 GB'],
    ['CPU', '64-bit', '64-bit'],
  ],
};

export const olderVersions = {
  head: ['Version', 'Size', 'Date'],
  rows: [
    ['2026.1.3056 (latest)', '108 MB', 'Dec 2026'],
    ['2026.1.2874', '199 MB', 'Dec 2026'],
    ['2026.1.1761', '102 MB', 'Nov 2026'],
  ],
};

export const fixes: { q: string; a: string }[] = [
  {
    q: 'The menu icon does not appear',
    a: 'Close the game fully and open it again. If the icon still does not show, clear the app cache in Settings > Apps > Stick War: Legacy > Storage. Some menus also need the Display over other apps permission.',
  },
  {
    q: 'The menu asks for a key',
    a: 'You installed a menu built with a key lock. Use the key from the page you downloaded it from, or install our no-key file instead.',
  },
  {
    q: 'The game crashes when the menu opens',
    a: 'Your phone may run a 32-bit system while the menu needs 64-bit. Check with a free app such as CPU-Z, then pick a matching version from the older versions table.',
  },
  {
    q: '"App not installed"',
    a: 'Uninstall the Play Store version, free up at least 1 GB of storage and download the file again. A broken download is the most common cause.',
  },
  {
    q: 'Options switch on but do nothing',
    a: 'Combat options only work inside a battle. Resource options apply after you reopen the shop or start a new stage.',
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Does the Stick War Legacy Mod Menu need a key?',
    a: 'Our version needs no key. Some other menus, such as the MKGamer build, ask for the key "MKGAMER".',
  },
  {
    q: 'Is the Mod Menu the same as a hack?',
    a: 'Yes. People call it the Stick War Legacy hack mod menu, but it is the same modified APK. It needs no extra hack tool.',
  },
  {
    q: 'Is the Mod Menu APK free?',
    a: 'Yes. You download and use every option for free.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Campaign, Endless Deads and Tournament run without internet, and the menu works in all of them.',
  },
  {
    q: 'Can I switch the cheats off?',
    a: 'Yes. Open the menu and tap any active option to turn it off. This is the main difference from the regular mod APK.',
  },
  {
    q: 'Can I use the Mod Menu on PC or iPhone?',
    a: 'On PC, install an Android emulator such as BlueStacks and open the APK inside it. On iPhone, it does not work, because APK files only run on Android.',
  },
  {
    q: 'Is there a Mod Menu for Stick War 3?',
    a: 'Stick War: Saga (Stick War 3) is a separate game with its own mod menus. This page covers Stick War: Legacy only.',
  },
];

/** The wording held in the page template, so the translated page is a
 *  translation of the whole page and not only of its tables. */
export const chrome = {
  metaTitle: 'Stick War Legacy Mod Menu APK v2026.1.3056 (No Key)',
  /* Google shows about 155 characters; the page's own intro ran far
     past that and was cut mid-sentence in the result. */
  metaDescription:
    'Stick War Legacy Mod Menu APK v2026.1.3056: God Mode, One Hit, free shopping and 15 options you switch on or off in game. No key needed.',
  developer: 'Max Games Studios',
  category: 'Strategy',
  badges: ['God Mode', 'One Hit', 'No Key', '15 options'],
  strip: { version: 'Version', size: 'Size', key: 'Key', options: 'Options' },
  keyValue: 'None',
  optionsValue: '15',
  cta: (size: string) => `Download Mod Menu APK (${size})`,
  crumb: 'Mod Menu',
  toc: [
    { id: 'info', label: 'App info' },
    { id: 'features', label: 'Mod Menu features' },
    { id: 'howto', label: 'How to use the menu' },
    { id: 'menus', label: 'VIP, FM and Mega Menu' },
    { id: 'compare', label: 'Menu vs Mod vs original' },
    { id: 'new', label: "What's new" },
    { id: 'install', label: 'How to install' },
    { id: 'requirements', label: 'Device requirements' },
    { id: 'versions', label: 'Older versions' },
    { id: 'fixes', label: 'Not working? Fixes' },
    { id: 'faq', label: 'FAQ' },
  ],
  chipsIntro: 'What the menu lets you switch on:',
  ledeClosing:
    'Want the standard mod without a menu? Get it on our <a href="/">Stick War Legacy Mod APK</a> page.',
  tableHead: ['Detail', 'Value'] as [string, string],
  h: {
    info: 'Stick War Legacy Mod Menu APK info',
    features: 'Stick War Legacy Mod Menu features',
    howto: 'How to open and use the Mod Menu',
    menus: 'Mod Menu versions: VIP, FM and Mega Menu',
    compare: 'Mod Menu vs regular Mod APK vs original',
    whatsNew: (version: string) => `What's new in v${version}?`,
    install: 'How to download, install and update the Mod Menu APK',
    requirements: 'Device requirements',
    versions: 'Older Mod Menu versions',
    fixes: 'Mod Menu not working? Fixes',
    faq: 'FAQ',
  },
  featuresIntro: 'The menu groups its options by what they change.',
  menuShot: {
    alt: 'The Free Mods panel open over the Stick War Legacy main menu, with God Mode, One Hit, Infinite Gold, Infinite Troop, Fast Build, Auto Win and Auto Kill listed as toggles',
    caption:
      'The menu itself. Player, Enemy, Battle, Resource and Settings down the left; the Feature tab lists God Mode, One Hit, Infinite Gold, Infinite Troop, Fast Build, Auto Win, Auto Kill, Show HP, Show Enemy Info and Moving Touch.',
  },
  proofShots: [
    {
      name: 'gems-skins',
      alt: 'Skins screen showing a gem balance of 1,342,177,280 with the Golden King skin equipped',
      caption: 'Unlimited gems and all skins, switched on from the menu.',
    },
    {
      name: 'army-320',
      alt: 'Battle with the unit counter reading 320 of 50',
      caption: 'Unlimited Population: the counter reads 320/50.',
    },
    {
      name: 'spells-shop',
      alt: 'Spell shop with every spell available, paid for from the gem balance',
      caption: 'Free Shopping: every spell in the shop.',
    },
  ],
  howtoSteps: [
    'Install the APK and open Stick War: Legacy.',
    'Wait for the main screen. A floating menu icon appears on the left side.',
    'Tap the icon to open the menu. If a key box appears, type the key shown on this page.',
    'Tap an option to switch it on. Active options turn green.',
    'Close the menu and start a battle. Combat options work only inside a battle.',
    'Open the menu again any time to switch options off.',
  ],
  howtoTip:
    '<strong>Tip:</strong> turn on one combat option at a time. Using God Mode and Click Victory together skips the battle and gives smaller rewards in some modes.',
  menusIntro:
    'Different mod makers build their own menus for Stick War: Legacy. The names below are what you will see on YouTube and other sites.',
  installSteps: (size: string) => [
    `Tap <strong>Download Mod Menu APK</strong> and save the file (${size}).`,
    'Uninstall the Play Store version first. Both apps use the same package name, so Android cannot hold both.',
    'Allow unknown apps: <code>Settings &gt; Apps &gt; Special app access &gt; Install unknown apps</code>, pick your browser and turn on <strong>Allow</strong>.',
    'Open the file from Downloads and tap <strong>Install</strong>. If Play Protect warns you, tap <strong>More details &gt; Install anyway</strong>.',
    'Open the game and follow the steps in &ldquo;How to open and use the Mod Menu&rdquo;.',
  ],
  requirementsNote:
    '<strong>How to update without losing progress:</strong> install the new Mod Menu APK over the old one. Do not uninstall first, or you lose your save, because mod saves do not sync to Google Play Games.',
};
