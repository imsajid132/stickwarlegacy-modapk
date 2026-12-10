// Every file the site hands out, in one place. The download route builds a
// page from each entry, so adding a file here is all it takes to publish one.
//
// `slug: ''` is the main Mod APK and keeps the original /download/ address,
// because that is the link the homepage and the older-version tables use.

export interface DownloadFile {
  slug: string;
  version: string;
  /** Checked against the real file on GitHub, not copied from the old copy. */
  size: string;
  fileName: string;
  url: string;
}

export const downloads: DownloadFile[] = [
  {
    slug: '',
    version: '2026.1.3056',
    size: '130 MB',
    fileName: 'stick-war-legacy-mod_2026.1.3056_an1.com.1.apk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-Mod-APK/releases/download/Stick-War-Legacy-Mod-APK/stick-war-legacy-mod_2026.1.3056_an1.com.1.apk',
  },
  {
    slug: 'mod-menu',
    version: '2026.1.3056',
    size: '108 MB',
    fileName: 'Stickman.War.Legacy.apk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-Mod-Menu-APK/releases/download/Stick-War-Legacy-Mod-Menu-APK/Stickman.War.Legacy.apk',
  },
  {
    slug: 'original',
    version: '2026.1.3056',
    size: '132 MB',
    fileName: 'stick-war-legacy-2026-1-3056.xapk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-/releases/download/Stick-War-Legacy-Original-APK/stick-war-legacy-2026-1-3056.xapk',
  },
  {
    slug: 'saga',
    version: '2026.5.8168',
    size: '250 MB',
    fileName: 'stick-war-3-mod_2026.5.8168-an1.com.apk',
    url: 'https://github.com/imsajid132/Stick-War-Saga-Mod-APK/releases/download/Stick-War-Saga-Mod-APK/stick-war-3-mod_2026.5.8168-an1.com.apk',
  },

{
    slug: 'original-old',
    version: '2026.1.2779',
    size: '279 MB',
    fileName: 'stick-war-legacy-2026-1-2779.apk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-/releases/download/Stick-War-Legacy-Old-APK/com.maxgames.stickwarlegacy_2026.1.2779-2026003779_3arch_7dpi_8feat_2947cca9adb35a14c3671dcc60432d06_apkmirror.com.apk',
  },
];

/** The address of a file's download page. */
export const downloadPath = (slug: string) => (slug ? `/download/${slug}/` : '/download/');
