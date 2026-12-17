/**
 * Copy for the pages that are mostly prose: About, Contact, Disclaimer, DMCA
 * and the Privacy Policy.
 *
 * Paragraphs that carry a link are HTML strings, rendered with `set:html`.
 * These pages are nothing but sentences with the occasional link in the
 * middle, and splitting each of those into before/text/after pieces would
 * make the copy harder to read than the markup it replaced. Nothing here
 * comes from a reader, so there is no untrusted HTML in play.
 */

import {
  SITE_NAME, DOMAIN, EMAIL, DMCA_EMAIL, PRIVACY_EMAIL,
  TEST_PHONE, REPLY_TIME, UPDATE_WINDOW, DMCA_REVIEW,
  MESSAGE_RETENTION, ANALYTICS, ANALYTICS_RETENTION,
} from './site.ts';

export const about = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'About Us | Stick War Legacy Mod APK Fan Site',
  title: `About ${SITE_NAME}`,
  description: `${SITE_NAME} is a fan site for Stick War: Legacy by Max Games Studios. How we test every file, what we are not, and how to reach us.`,
  crumb: 'About',
  intro: [
    `${SITE_NAME} is a fan site for one game: Stick War: Legacy by Max Games Studios. We publish the <a href="/">Stick War Legacy Mod APK</a>, the <a href="/stick-war-legacy-mod-menu/">Mod Menu version</a>, the <a href="/stick-war-legacy-apk/">original APK</a> and the <a href="/stick-war-saga-mod-apk/">Stick War: Saga mod</a>, with clear install steps for each file.`,
    `We focus on one game so we can keep every file current. When Max Games Studios releases a new version, we update our files, version numbers and What&rsquo;s New lists ${UPDATE_WINDOW}.`,
  ],
  checks: {
    title: 'How we check every file',
    items: [
      `We install each file on a real Android phone${TEST_PHONE ? ` (${TEST_PHONE})` : ''} and test the mod features before we publish it.`,
      'We scan every file on VirusTotal and link the result on the download page.',
      'We list the exact version, size, Android requirement and mod features for each file.',
      'We remove a file the same day if a reader reports a problem we can confirm.',
    ],
  },
  not: {
    title: 'What we are not',
    body: `${SITE_NAME} is not affiliated with, endorsed by or connected to Max Games Studios. Stick War: Legacy and Stick War: Saga are trademarks of their owner. Read our <a href="/disclaimer/">Disclaimer</a> for details.`,
  },
  contact: {
    title: 'Contact us',
    body: `Found a broken link or a file that does not work? Write to us through the <a href="/contact/">Contact page</a> and we reply within ${REPLY_TIME}.`,
  },
};

export const contact = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Contact Us | Report a Broken Link or File',
  title: 'Contact Us',
  description:
    'Report a broken link, a file that does not install or a mod feature that does not work. DMCA requests and general questions are welcome too.',
  crumb: 'Contact',
  intro:
    'Use this page to report a broken link, a file that does not install, or a mod feature that does not work. You can also send DMCA requests and general questions here.',
  emailLine: `<strong>Email:</strong> ${EMAIL}. We reply within ${REPLY_TIME}, Monday to Friday.`,
  form: {
    title: 'Send us a message',
    name: 'Name',
    email: 'Email',
    topic: 'Topic',
    fileField: 'Page or file',
    filePlaceholder: 'File name or page URL',
    fileHint: 'Filled in for you when you arrive from a &ldquo;Report a broken link&rdquo; button.',
    device: 'Phone model and Android version',
    devicePlaceholder: 'e.g. Redmi Note 12, Android 13',
    message: 'Message',
    required: 'required',
    optional: 'optional',
    submit: 'Send message',
    noHandler: `No form handler is wired up yet, so please write to ${EMAIL} for now.`,
  },
  topics: ['Broken link', 'File not working', 'Mod feature problem', 'DMCA', 'Other'],
  before: {
    title: 'Before you write',
    items: [
      '<strong>&ldquo;App not installed&rdquo;:</strong> uninstall the Play Store version first, then try again.',
      '<strong>Mod Menu missing:</strong> see the fixes on the <a href="/stick-war-legacy-mod-menu/#fixes">Mod Menu page</a>.',
      '<strong>Copyright request:</strong> follow the steps on our <a href="/dmca/">DMCA page</a> so we can act faster.',
    ],
  },
};

export const disclaimer = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Disclaimer | Independent Stick War Fan Site',
  title: 'Disclaimer',
  description: `${SITE_NAME} is an independent fan site, not affiliated with Max Games Studios. Trademarks, modified files, warranty and ads.`,
  crumb: 'Disclaimer',
  intro: `${SITE_NAME} is an independent fan site. We are not affiliated with, endorsed by or sponsored by Max Games Studios, Google or Apple.`,
  sections: [
    {
      id: 'trademarks',
      title: 'Trademarks',
      body: [
        'Stick War, Stick War: Legacy and Stick War: Saga are trademarks of their respective owner. We use these names only to describe the game and the files on this site. All game images and logos belong to their owners.',
      ],
    },
    {
      id: 'modified',
      title: 'Modified files',
      body: [
        'Mod APK and Mod Menu files on this site are modified by third parties and are not official releases. We test and scan them, but we cannot guarantee that every file works on every device. You download and install them at your own risk.',
        'Modified apps may not receive official updates, cloud saves or support from the developer. Using a modified app on an online account can break the game&rsquo;s terms and can lead to restrictions on that account.',
      ],
    },
    {
      id: 'support',
      title: 'Support the developer',
      note:
        'If you enjoy Stick War: Legacy, download the official version from Google Play or the App Store and support Max Games Studios.',
    },
    {
      id: 'warranty',
      title: 'No warranty',
      body: [
        `We provide all content and files &ldquo;as is&rdquo;, without warranty of any kind. ${SITE_NAME} is not liable for any loss of data, damage to devices or other harm that results from using this site or its files.`,
      ],
    },
    {
      id: 'ads',
      title: 'Ads and links',
      body: [
        'This site shows ads to stay free and may link to other websites. We do not control the content of ads or external sites and are not responsible for them.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      note: 'Questions about this disclaimer? Write to us on the <a href="/contact/">Contact page</a>.',
    },
  ],
};

export const dmca = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'DMCA Policy | Copyright Notices and Takedowns',
  title: 'DMCA Policy',
  description: `How to send ${SITE_NAME} a DMCA notice, what the notice must include, how fast we review it and how to file a counter-notice.`,
  crumb: 'DMCA',
  intro: `${SITE_NAME} respects the intellectual property rights of others and responds to valid notices under the Digital Millennium Copyright Act (DMCA). If you believe content on this site infringes your copyright, send us a notice and we will review it.`,
  notice: {
    title: 'How to send a DMCA notice',
    lead: `Email ${DMCA_EMAIL} with the subject &ldquo;DMCA Notice&rdquo;. Your notice must include:`,
    steps: [
      'Your physical or electronic signature as the copyright owner or an authorized agent.',
      'The copyrighted work you believe is infringed.',
      'The exact URL of the content on our site.',
      'Your name, address, phone number and email.',
      'A statement that you believe in good faith that the use is not authorized by the owner, its agent or the law.',
      'A statement, under penalty of perjury, that the information in your notice is accurate and that you are the owner or authorized to act for the owner.',
    ],
  },
  next: {
    title: 'What we do next',
    note: `We review every complete notice within ${DMCA_REVIEW}. If the notice is valid, we remove or disable the content and reply to you by email.`,
  },
  counter: {
    title: 'Counter-notice',
    body: [
      'If we removed your content by mistake, you can send a counter-notice to the same email. Include your signature, the removed URL, a statement under penalty of perjury that the removal was a mistake, and your consent to the jurisdiction of the court for your address.',
    ],
  },
};

export const privacy = {
  /* The heading stays short; the result needs the subject too. */
  metaTitle: 'Privacy Policy | Cookies, Ads and Your Data',
  title: 'Privacy Policy',
  description: `What ${SITE_NAME} collects, how we use it, how advertising cookies work and the choices you have.`,
  crumb: 'Privacy Policy',
  intro: `This Privacy Policy explains what information ${SITE_NAME} (${DOMAIN}) collects, how we use it and the choices you have. By using this site, you agree to this policy.`,
  collect: {
    title: 'Information we collect',
    form: { term: 'Contact form data:', desc: 'your name, email and message when you write to us.' },
    usage: ANALYTICS
      ? {
          term: 'Usage data:',
          desc: `pages visited, device type, browser, country and referral source, collected by ${ANALYTICS}.`,
        }
      : null,
    cookies: {
      term: 'Cookies:',
      desc: 'small files that remember your preferences and help us measure traffic and show ads.',
    },
    note: 'We do not ask you to create an account. We do not collect payment details.',
  },
  use: {
    title: 'How we use your information',
    items: [
      'To reply to your messages and fix reported problems.',
      'To understand which pages and files people use, so we can improve the site.',
      'To show ads that keep the site free.',
    ],
  },
  adsense: {
    title: 'Google AdSense and advertising cookies',
    body: [
      'Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this site and other websites. Google&rsquo;s use of advertising cookies lets it and its partners serve ads based on your visits to this and other sites.',
      'You can opt out of personalized advertising in Google&rsquo;s Ads Settings page. You can also opt out of some third-party vendors&rsquo; cookies at www.aboutads.info.',
    ],
  },
  sections: [
    {
      id: 'cookies',
      title: 'Cookie choices',
      note: 'You can block or delete cookies in your browser settings. Some parts of the site may not work as expected without them.',
    },
    {
      id: 'sharing',
      title: 'Data sharing',
      note: 'We do not sell your personal information. We share data only with the services that run this site (analytics, ads and hosting) or when the law requires it.',
    },
    {
      id: 'retention',
      title: 'Data retention',
      // The analytics sentence only belongs here once a tool is actually
      // installed; with none, the first sentence is the whole truth.
      note: ANALYTICS_RETENTION
        ? `We keep contact messages for ${MESSAGE_RETENTION} and then delete them. Analytics data follows the retention setting of ${ANALYTICS_RETENTION}.`
        : `We keep contact messages for ${MESSAGE_RETENTION} and then delete them.`,
    },
    {
      id: 'rights',
      title: 'Your rights',
      note: `Depending on where you live (for example under the GDPR in Europe or the CCPA in California), you can ask to see, correct or delete the personal data we hold about you. Email ${PRIVACY_EMAIL} and we reply within 30 days.`,
    },
    {
      id: 'children',
      title: 'Children',
      note: 'This site is not directed at children under 13, and we do not knowingly collect their personal data. If you believe a child has sent us personal data, contact us and we will delete it.',
    },
    {
      id: 'links',
      title: 'Third-party links',
      note: 'Our pages link to other sites, such as Google Play and VirusTotal. Their own privacy policies apply when you visit them.',
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      note: 'We may update this policy and will change the &ldquo;Last updated&rdquo; date at the top. Please check this page from time to time.',
    },
  ],
};

export const download = {
  crumb: 'Download',
  title: (name: string, version: string) => `Download ${name} v${version}`,
  /* The version is in the table on the page; keeping it in the title too
     pushed the longest file past what a result shows. */
  titleWithSize: (name: string, _version: string, size: string) =>
    `Download ${name} (${size})`,
  description: (name: string, version: string) =>
    `Download page for ${name} v${version}. File details, install steps and fixes for download problems.`,
  tableHead: ['File', 'Details'] as [string, string],
  rowFileName: 'File name',
  rowVersion: 'Version',
  rowSize: 'Size',
  countdownBefore: 'Your download starts in',
  countdownAfter: 'seconds. If it does not start, tap the button below.',
  countdownDone: 'Your download should have started. If not, tap the button below.',
  button: (size: string) => `Download (${size})`,
  install: {
    title: 'How to install',
    steps: [
      'Uninstall the Play Store version of the game.',
      'Open the file from your Downloads folder.',
      'Allow unknown apps for your browser when Android asks.',
      'Tap <strong>Install</strong>, then open the game.',
    ],
    fullSteps: (href: string, label: string) =>
      `Full steps with screenshots are on the <a href="${href}">${label}</a> page.`,
  },
  problems: {
    title: 'Download problems',
    report: 'Report a broken link',
    items: [
      {
        q: 'The download is slow',
        a: 'Switch from mobile data to Wi-Fi and try again. Large files can also slow down during busy hours.',
      },
      {
        q: 'The download link does not work',
        a: 'Refresh the page and tap the button again. If it still fails, report it with the button below.',
      },
      {
        q: '"App not installed"',
        a: 'Uninstall the Play Store version and free up at least 1 GB of storage. Then download the file again, because a broken download is the most common cause.',
      },
      {
        q: 'Play Protect shows a warning',
        a: 'Google Play Protect warns about every app that does not come from the Play Store. Tap More details > Install anyway to continue.',
      },
      {
        q: 'How do I update without losing progress?',
        a: 'Install the new file over the old one. Do not uninstall first, or you lose your save.',
      },
    ],
  },
  others: { title: 'Other downloads' },
};

/**
 * The words that go with each file. The facts — version, size, file name and
 * the GitHub address — stay in downloads.ts, named once, so a URL can never
 * drift between the two languages.
 */
export const files: Record<
  string,
  { name: string; from: { label: string; href: string }; rows: [string, string][] }
> = {
  '': {
    name: 'Stick War Legacy Mod APK',
    from: { label: 'Stick War Legacy Mod APK', href: '/' },
    rows: [
      ['Mod', 'Mod Menu, Unlimited Gems, Gold and Money, 999 Army'],
      ['Requires', 'Android 7.0+'],
      ['Virus scan', '0/61 on VirusTotal'],
    ],
  },
  'mod-menu': {
    name: 'Stick War Legacy Mod Menu APK',
    from: { label: 'Stick War Legacy Mod Menu APK', href: '/stick-war-legacy-mod-menu/' },
    rows: [
      ['Mod', 'God Mode, One Hit Kill, unit spawner, gems and gold, auto buy'],
      ['Requires', 'Android 7.1+, 64-bit'],
      ['Virus scan', '59 of 60 engines clean; 1 flags the signing key'],
    ],
  },
  original: {
    name: 'Stick War: Legacy XAPK (original)',
    from: { label: 'Stick War: Legacy APK', href: '/stick-war-legacy-apk/' },
    rows: [
      ['Mod', 'None. This is the unmodified file by Max Games Studios.'],
      ['File type', 'XAPK, so it needs a split APK installer'],
      ['Requires', 'Android 10 or higher, 64-bit (ARM64)'],
    ],
  },
  'original-old': {
    name: 'Stick War: Legacy APK for Android 7 to 9',
    from: { label: 'Stick War: Legacy APK', href: '/stick-war-legacy-apk/' },
    rows: [
      ['Mod', 'None. This is the unmodified file by Max Games Studios.'],
      ['File type', 'A plain APK. Open it and install, no extra app needed.'],
      ['Requires', 'Android 7.0 to 9. On Android 10 or newer use the latest XAPK instead.'],
      ['Why it is large', 'It carries all three processor types in one file, so it installs on any phone.'],
    ],
  },
  saga: {
    name: 'Stick War Saga Mod APK',
    from: { label: 'Stick War Saga Mod APK', href: '/stick-war-saga-mod-apk/' },
    rows: [
      ['Mod', 'Unlimited gold and mana, free unit summons, Mod Menu'],
      ['Requires', 'Android 7.0+'],
      ['Virus scan', '0/58 on VirusTotal'],
    ],
  },
};
