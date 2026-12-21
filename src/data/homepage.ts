/**
 * Homepage content, kept out of the markup so copy can be edited without
 * touching layout. Text is verbatim from the supplied homepage document.
 *
 * `TODO:` strings are the bracketed notes from that document that are
 * instructions rather than copy — they render as a dashed editor box so
 * they are impossible to miss, and disappear as soon as you replace them.
 */

export const DOWNLOAD_URL = '/download/';

export const game = {
  title: 'Stick War Legacy Mod APK v2026.1.3480 (Mod Menu, Unlimited Gems, 999 Army)',
  shortTitle: 'Stick War Legacy Mod APK',
  version: '2026.1.3480',
  developer: 'Max Games Studios',
  size: '112 MB',
  updated: '20 December 2026',
  intro:
    "Stick War Legacy Mod APK (Unlimited Gems) is the modded version of Max Games Studios' stickman strategy game, first released in January 2016. You lead the Order Empire across Inamorta, mining gold, training Swordwrath, Archidons, Speartons, Magikill and Giants, and destroying enemy statues to capture new territory. You can control any single unit or move your whole army in formation through Classic Campaign, Endless Deads, Tournament and weekly Missions. The mod keeps the original art style and touch controls but removes the slow grind, so you can build any army from the first battle.",
};

export const quickFacts: { label: string; value: string }[] = [
  { label: 'Version', value: '2026.1.3480 (latest version)' },
  { label: 'Developer', value: 'Max Games Studios' },
  { label: 'Google Play installs', value: '100,000,000+' },
  {
    label: 'Mod features',
    value: 'Mod Menu, Unlimited Gems, Gold and Money, 999 Army, Unlimited Chests',
  },
  { label: 'Size', value: '112 MB' },
  { label: 'Requires', value: 'Android 7.0 or higher, 2 GB RAM' },
  { label: 'Updated', value: '20 December 2026' },
  { label: 'Works offline', value: 'Yes' },
  { label: 'Virus scan', value: '0/65 detections on VirusTotal' },
];

export const lede = [
  'Stick War Legacy Mod APK is a modified version of Stick War: Legacy, the stickman strategy game by Max Games Studios. The original game has more than 100 million installs on Google Play. This mod removes the grind, so you get gems, gold and upgrade points without spending real money.',
  'You lead the nation of Order against four rival empires in the world of Inamorta. You mine gold, train Swordwrath, Archidon, Spearton, Magikill and Giant units, and destroy the enemy statue to capture each territory. The Mod Menu lets you turn on God Mode, instant victory and free chests whenever you need them.',
];

export const ledeClosing =
  'We test every version on a real Android phone before we publish it. Below you will find the mod features, a version comparison, install steps and fixes for common errors.';

export const infoTable: { detail: string; value: string }[] = [
  { detail: 'App name', value: 'Stick War: Legacy' },
  { detail: 'Package name', value: 'com.maxgames.stickwarlegacy' },
  { detail: 'Developer', value: 'Max Games Studios' },
  { detail: 'Category', value: 'Strategy' },
  { detail: 'First released', value: 'January 31, 2016' },
  { detail: 'Latest version', value: '2026.1.3480' },
  { detail: 'Size', value: '112 MB' },
  { detail: 'Requires', value: 'Android 7.0+, 2 GB RAM' },
  { detail: 'Root required', value: 'No' },
  {
    detail: 'Mod features',
    value: 'Mod Menu, Unlimited Gems, Unlimited Gold and Money, 999 Army, Unlimited Chests',
  },
  { detail: 'Price', value: 'Free' },
  { detail: 'Google Play installs', value: '100,000,000+' },
  { detail: 'Last updated', value: '9 December 2026' },
];

export const unlocks: {
  title: string;
  body: string;
  link?: { text: string; href: string; before: string; after: string };
}[] = [
  {
    title: 'Mod Menu',
    body: 'A floating menu inside the game lets you switch God Mode, One Hit, free chests and instant victory on or off.',
    link: {
      before: 'See every option and how to use it on our ',
      text: 'Stick War Legacy Mod Menu',
      href: '/stick-war-legacy-mod-menu/',
      after: ' page.',
    },
  },
  {
    title: 'Unlimited gems, gold and money',
    body: 'Gems go up when you spend them instead of going down. Use them to buy skins, spells, weapons and armor in the shop. Gold mining in battle also stays topped up, so you can train units without waiting for miners.',
  },
  {
    title: 'Unlimited upgrade points and max level',
    body: 'Finish one stage to earn your first 2 upgrade points. After that, spending points does not reduce them. You can push every unit and spell to max level early in the campaign.',
  },
  {
    title: '999 army, and 99999 gold in the 99999 build',
    body: 'This version raises the army limit to 999 units, so you can fill the field with Giants and Magikills from the first wave. The separate 99999 build also starts each battle with 99,999 gold. Either way it is the fastest way to clear Hard and Insane levels.',
  },
  {
    title: 'Unlimited tournament entries',
    body: 'The original game limits how often you can enter a Tournament. The mod removes that limit, so you can replay it for coins, gems and the Crown of Inamorta as often as you like.',
  },
  {
    title: 'Unlimited chests and all skins',
    body: 'Every character in Stick War: Legacy has skins, including the Griffon, Final Boss and Giant skins. With unlimited gems and free chests, you unlock all of them and the weapons and armor that come with each set. Each set has its own perks, so this also makes your army stronger.',
    extra:
      'Skins you can unlock include Leaf, Ice, Savage, Vamp and Lava sets for your units, plus the Griffon, Final Boss and Giant skins. Free chests and unlimited gems let you equip any of them from the first battle.',
  },
];

/**
 * The headline benefits, rendered as clickable chips right under the intro so
 * someone who only skims still sees what the mod actually gives them. Each one
 * points at the unlock card that explains it (by index, so renaming a card
 * cannot silently break the link).
 */
/**
 * Skins earn more clicks than anything else on this page: "skin griffon" and
 * "lunarclops" sit at positions 3 to 7 in Search Console, and they land here,
 * on one paragraph. This section is that paragraph done properly.
 *
 * It names the sets and explains how unlocking works, and deliberately does
 * not list a cost or a stat bonus per skin: those change between updates and
 * we have not verified them on the build we serve.
 */
export const skins = {
  intro: [
    'Skins are the sets you equip on your units. Most of them carry a combat perk as well as a new look, so the set you put on also changes how a battle goes. That is why people hunt for a particular skin by name rather than just taking whatever the game hands them.',
    'In the normal game a set costs gems in the shop, or comes out of a chest you open with the stars you earn from levels. Either way it is slow, and the sets people want most are the ones furthest away. This is the part the mod changes: gems go up instead of down when you spend them, and chests are free, so every set is available from the first battle rather than after weeks of grinding.',
  ],
  namedTitle: 'Named skins',
  named: [
    'Griffon',
    'Lunarclops',
    'Final Boss',
    'Giant',
    'Golden King',
  ],
  setsTitle: 'Unit skin sets',
  sets: ['Leaf', 'Ice', 'Savage', 'Vamp', 'Lava'],
  stepsTitle: 'How to equip one',
  steps: [
    'Open the game and tap Skins on the unit you want to change.',
    'Pick a set from the list. With this build the gem cost does not lock anything, and chests open for free.',
    'Tap Equip. The unit keeps that set in every mode, including Campaign, Tournament and Endless Deads.',
  ],
  note:
    'Which sets exist, and what each one costs, moves around between game updates. The list above is what players search for by name; open the Skins tab in your own copy to see the current line-up and what each set gives.',
};

export const modHighlights: { label: string; unlock: number }[] = [
  { label: 'Mod Menu', unlock: 0 },
  { label: 'Unlimited Gems', unlock: 1 },
  { label: 'Unlimited Gold & Money', unlock: 1 },
  { label: 'Max Upgrade Points', unlock: 2 },
  { label: '999 Army', unlock: 3 },
  { label: 'Unlimited Chests', unlock: 5 },
  { label: 'All Skins Unlocked', unlock: 5 },
];

export const versionPicker = {
  head: ['Version', 'What you get', 'Best for'],
  rows: [
    [
      'Mod Menu',
      'Toggle God Mode, free chests, Click Victory and gold in game',
      'Players who want control over each cheat',
    ],
    [
      'VIP (Unlimited All)',
      'All mods on by default: gems, gold, upgrade points',
      'Players who want everything unlocked with no setup',
    ],
    [
      '99999 Gold and 999 Army',
      'Huge gold and army limit in every battle',
      'Clearing hard levels and Tournament fast',
    ],
  ],
};

export const versionPickerNote =
  'If you are not sure, pick the Mod Menu version. You can turn features off when you want a fair challenge.';

export const comparison = {
  head: ['Feature', 'Original (Play Store)', 'Mod APK'],
  rows: [
    ['Gems and gold', 'Earned slowly or bought', 'Unlimited'],
    ['Upgrade points', 'Earned per stage', 'Unlimited'],
    ['Skins and chests', 'Paid with gems', 'All unlocked, free chests'],
    ['God Mode and instant win', 'No', 'Yes, in the Mod Menu'],
    ['Updates', 'Automatic from Play Store', 'Manual, by installing the new APK'],
    ['Cloud save', 'Google Play Games', 'Not supported'],
  ],
};

export const hackSection = {
  title: 'Stick War Legacy hack and cheat APK: what it unlocks',
  body: [
    'Many players search for the Stick War Legacy hack APK or cheat APK. It is the same modified file as the mod on this page, and it needs no separate hack tool and no root.',
    "The hack changes the game's resource values on your phone. You get unlimited gems, gold and upgrade points, and the Mod Menu adds God Mode and instant victory.",
  ],
};

export const about = [
  'Stick War: Legacy brings Stick War, one of the most played stick figure web games, to mobile. Max Games Studios publishes it for Android and iOS. You control every stickman, either in formation or one unit at a time.',
  'The game takes place in Inamorta, a world of nations that worship their weapons. The Archidons master the bow, the Swordwrath the sword, the Magikill magic and the Speartons the spear. You lead Order, a nation of peace and knowledge, so the others see you as an easy target.',
  "Your only defense is to attack first. Each win gives you the defeated nation's technology and unlocks its units for your army.",
];

export const gameModes: { name: string; body: string; tip?: string }[] = [
  {
    name: 'Classic Campaign',
    body: 'the story of how the Order Empire is born, with 6 bonus levels and a giant final boss at the end.',
  },
  {
    name: 'Missions Mode',
    body: 'new levels every Friday on a saga-style map with rewards on each stage.',
  },
  {
    name: 'Endless Deads',
    body: 'a zombie survival mode where you hold out for as many nights as you can.',
    tip: 'To survive longer, keep Speartons in front to block the Deads and Archidons behind them. Spend gold on more miners in the first nights so your army grows faster than the waves.',
  },
  {
    name: 'Tournament',
    body: 'fight through dozens of AI challengers to win the Crown of Inamorta.',
  },
  {
    name: 'Difficulty crowns',
    body: 'earn a crown on Normal, Hard and Insane for each level.',
  },
  {
    name: 'Extra game types',
    body: 'Win Before Sunset, Triple Barricaded Gold, Deathmatch, Forward Statue and vs Mini Bosses.',
  },
];

export const units = {
  head: ['Unit', 'Role', 'Quick tip'],
  rows: [
    ['Miner', 'Collects gold', 'Train miners first so your economy runs while you fight'],
    ['Swordwrath', 'Fast melee fighter', 'Use them to rush archers early'],
    ['Archidon', 'Long-range archer', 'Keep them behind your front line'],
    ['Spearton', 'Shield and spear tank', 'Put them at the front to absorb damage'],
    ['Magikill', 'Mage with area spells', 'Target groups of enemies'],
    ['Giant', 'Huge, slow, heavy damage', 'Send them at the enemy statue'],
  ],
};

export const unitsNote =
  'You win a battle when you destroy the enemy statue. With the mod, you can field a full mix of all six unit types from the start.';

export const whatsNew: string[] = [
  "Chest odds screen: see every chest's drop chances and top prizes before you open it.",
  'Shop polish: chest packs sorted by price and new skin pack cards.',
  '5 new Elemental spells: Scorch, Snow Squall, Projectile Barrier, Stone Scream and Elemental Surge.',
  'A new Elemental Pack in the shop.',
  'New effects for Heal, Lightning Storm, Rage and other spells.',
  'Highlight of the Game: save your best moment as a video and rewatch your last ten in Achievements.',
  'A redesigned gem shop and pack pages.',
  'Bug fixes and smoother performance.',
];

export const olderVersions = {
  head: ['Version', 'Size', 'Release date'],
  rows: [
    ['2026.1.3480 (latest)', '112 MB', 'Dec 2026'],
    ['2026.1.3056', '130 MB', 'Dec 2026'],
    ['2026.1.2874', '199 MB', 'Dec 2026'],
    ['2026.1.2478', '103 MB', 'Nov 2026'],
    ['2026.1.1761', '102 MB', 'Nov 2026'],
    ['2026.1.932', '203 MB', 'Aug 2026'],
  ],
};


export const safety = {
  title: 'Is Stick War Legacy Mod APK safe?',
  body: 'We scan every file on VirusTotal before we upload it. The current version shows 0 detections out of 65 engines.',
  after:
    'Mod saves do not sync to Google Play Games, so back up your progress before you switch phones.',
};

export const pros: string[] = [
  'Unlimited gems, gold and upgrade points from day one',
  'All skins, weapons and armor unlocked',
  'Mod Menu lets you turn cheats on or off',
  'Works offline',
];

export const cons: string[] = [
  'No cloud save through Google Play Games',
  'You install every update by hand',
  'Play Protect shows a warning on install',
  'New official updates reach the mod a few days later',
];

export const sequel = {
  title: 'Is there a Stick War Legacy 2 or Stick War 3 mod?',
  body: 'Max Games Studios has not released a game called Stick War: Legacy 2. Files with that name are usually renamed copies of Legacy. The real sequel is Stick War: Saga, also known as Stick War 3, a separate game with its own download.',
};


export const faqs: { q: string; a: string; todo?: string }[] = [
  {
    q: 'Does the mod work offline?',
    a: 'Yes. Campaign, Endless Deads, Tournament and Missions all run without internet.',
  },
  {
    q: 'Can I play Stick War Legacy Mod APK on PC?',
    a: 'Yes. Install an Android emulator such as BlueStacks or LDPlayer, then drag the APK file into the emulator window.',
  },
  {
    q: 'Does it work on iPhone or iOS?',
    a: 'No. APK files only run on Android. On iPhone, you can play the official Stick War: Legacy from the App Store.',
  },
  {
    q: 'Can I get banned for using the mod?',
    a: 'No. Stick War: Legacy is mainly a single-player game against AI, so there is no ranked online play to be banned from. We have not had an account banned for using it.',
  },
  {
    q: 'Does the cheat need a separate tool or root?',
    a: 'No. All cheats are built into the APK, so you install it like a normal app. You do not need root or any extra hack tool.',
  },
  {
    q: 'Can I play online multiplayer with the mod?',
    a: 'No. Stick War: Legacy is a single-player game against AI, so the mod works in Campaign, Endless Deads, Tournament and Missions. There is no online PvP mode.',
  },
  {
    q: 'Will I lose my progress when I update the mod?',
    a: 'No, as long as you install the new version over the old one without uninstalling it first. Full steps are on our download page.',
  },
  {
    q: 'How do I get gems fast in Stick War Legacy?',
    a: 'In the original game you earn gems from Missions, Tournament wins and chests. The mod gives you unlimited gems from the start, so you can skip the grind.',
  },
];

/**
 * The wording that sits in the page template rather than in the content
 * above: the meta title, the hero's labels, the sidebar list, every heading,
 * the short paragraphs that introduce a section, and the alt text and
 * captions for the screenshots. It lives here so the Indonesian page is a
 * translation of the whole page and not only of its tables.
 */
export const chrome = {
  metaTitle: 'Stick War Legacy Mod APK v2026.1.3480 (Unlimited Gems)',
  /* Google shows about 155 characters; the page's own intro ran far
     past that and was cut mid-sentence in the result. */
  metaDescription:
    'Stick War Legacy Mod APK v2026.1.3480 with Mod Menu, unlimited gems, gold and a 999 army cap. Free, offline, no root, tested on a real phone.',
  category: 'Strategy',
  modLine: 'Mod Menu, Unlimited Gems, Gold and Money, 999 Army, Unlimited Chests',
  badges: { mod: 'Mod', offline: 'Offline', noRoot: 'No root' },
  strip: { version: 'Version', size: 'Size', android: 'Android', scan: 'Virus scan' },
  androidValue: '7.0+',
  scanValue: '0/65',
  ctaDownload: (size: string) => `Download APK (${size})`,
  cta2: 'Mod Menu version',
  bandNote: (updated: string) =>
    `Updated ${updated} · tested on a real phone · 0/65 on VirusTotal`,
  toc: [
    { id: 'info', label: 'App info' },
    { id: 'unlocks', label: 'What it unlocks' },
    { id: 'skins', label: 'Skins' },
    { id: 'which', label: 'Which version to pick' },
    { id: 'compare', label: 'Original vs Mod' },
    { id: 'hack', label: 'Is it a hack?' },
    { id: 'about', label: 'About the game' },
    { id: 'new', label: "What's new" },
    { id: 'install', label: 'How to install' },
    { id: 'versions', label: 'Older versions' },
    { id: 'safe', label: 'Is it safe?' },
    { id: 'proscons', label: 'Pros and cons' },
    { id: 'faq', label: 'FAQ' },
  ],
  chipsIntro: 'What this build gives you:',
  ledeShot: {
    alt: 'Battle with the whole field filled with units and the counter reading 320 of 50',
    caption: '320 units on the field. The cap is 50.',
  },
  tableHead: ['Detail', 'Value'] as [string, string],
  h: {
    info: 'Stick War Legacy Mod APK info',
    unlocks: 'What does Stick War Legacy Mod APK unlock?',
    skins: 'Stick War Legacy mod skins: Griffon, Lunarclops and every set',
    which: 'Which version should you download: Mod Menu, VIP or 99999?',
    compare: 'Stick War Legacy original vs Mod APK',
    proof: 'Mod working proof',
    about: 'What is Stick War: Legacy about?',
    whatsNew: (version: string) => `What’s new in v${version}?`,
    install: 'How to download, install and update Stick War Legacy Mod APK',
    versions: 'Older versions',
    proscons: 'Pros and cons of Stick War Legacy Mod APK',
    faq: 'FAQ',
  },
  unlocksIntro:
    'The mod changes how resources work in the game. You keep the same campaign, units and modes as the original, but you never run short of gems, gold or upgrade points.',
  proofIntro: 'These are from our own phone, running the file on this page.',
  proofShots: [
    {
      name: 'gems-skins',
      alt: 'Skins screen showing a gem balance of 1,342,177,280 with the Golden King skin equipped',
      caption: '1,342,177,280 gems, and the Golden King skin equipped.',
    },
    {
      name: 'army-320',
      alt: 'Battle with the unit counter reading 320 of 50',
      caption: 'The unit counter reads 320/50 — the army cap is lifted.',
    },
    {
      name: 'spells-shop',
      alt: 'Spell shop with every spell available and a gem balance of 1,342,177,280',
      caption: 'Every spell in the shop, paid for out of the gem balance.',
    },
  ],
  aboutShots: [
    {
      name: 'battle-night',
      alt: 'Night battle in Stick War: Legacy with miners, swordwrath and spearton units',
      caption: 'A campaign battle: mine gold, train units, push the statue.',
    },
    {
      name: 'level-map',
      alt: 'Stick War: Legacy level map showing stages 571 to 576',
      caption: 'The campaign map. Stages keep going well past 500.',
    },
  ],
  subGameModes: 'Game modes',
  subBosses: 'Bosses in Stick War Legacy',
  bossesBody:
    'The campaign builds up to one big fight. In the final level, Last Stand, the enemy statue cracks open and the Boss Giant steps out. Its earthquake slam hits a whole group at once, so spread your army and wear it down with Archidons from range while your Speartons hold the front. Griffon the Great is not an enemy: he is a giant you buy for 1000 gems and summon on your own side, which makes him one of the easiest ways to bring the boss down.',
  subUnits: 'Units and how to use them',
  installSteps: (size: string) => [
    `Tap <strong>Download APK</strong> and save the file (${size}).`,
    'Uninstall the Play Store version first. Android cannot hold two copies of the same game.',
    'Allow unknown apps: <code>Settings &gt; Apps &gt; Special app access &gt; Install unknown apps</code>, pick your browser and turn on <strong>Allow from this source</strong>. On Android 7, use <code>Settings &gt; Security &gt; Unknown sources</code>.',
    'Open the file and tap <strong>Install</strong>. If Play Protect shows a warning, tap <strong>More details &gt; Install anyway</strong>.',
    'Open the game. The Mod Menu icon appears on the left side of the screen.',
  ],
  callouts: [
    '<strong>To update:</strong> install the new APK over the old one. Do not uninstall first, or you lose your progress.',
    '<strong>&ldquo;App not installed&rdquo; error:</strong> remove the Play Store version, free up 300 MB of storage and download the file again. If it still fails, pick an older version below.',
  ],
  safetyShot: {
    alt: 'VirusTotal report for stick-war-legacy-mod_2026.1.3480 showing 0 detections out of 65 engines',
    caption:
      'VirusTotal: 0 detections out of 65 engines. File 111.74 MB, SHA-256 starting ffdeddb512c6e564.',
    link: {
      href: 'https://www.virustotal.com/gui/file/ffdeddb512c6e56461ae87953cf3202829ccbba4b8088f996a16a8b9c7dbb5f8',
      text: 'See the report on VirusTotal',
    },
  },
  dockCta: 'Download',
};
