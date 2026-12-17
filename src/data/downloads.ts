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
    version: '2026.1.3473',
    size: '112 MB',
    fileName: 'stick-war-legacy-mod_2026.1.3473_stickwarlegacy-modapk.id.apk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-Mod-APK/releases/download/Stick-War-Legacy-Mod-APK/stick-war-legacy-mod_2026.1.3473_stickwarlegacy-modapk.id.apk',
  },
  {
    slug: 'mod-menu',
    version: '2026.1.3056',
    size: '108 MB',
    fileName: 'stick-war-legacy-mod-menu_2026.1.3056_stickwarlegacy-modapk.id.apk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-Mod-Menu-APK/releases/download/Stick-War-Legacy-Mod-Menu-APK/stick-war-legacy-mod-menu_2026.1.3056_stickwarlegacy-modapk.id.apk',
  },
  {
    slug: 'original',
    version: '2026.1.3480',
    size: '137 MB',
    fileName: 'stick-war-legacy-original_2026.1.3480_stickwarlegacy-modapk.id.apks',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-/releases/download/Stick-War-Legacy-Original-APK/stick-war-legacy-original_2026.1.3480_stickwarlegacy-modapk.id.apks',
  },
  {
    slug: 'saga',
    version: '2026.5.8267',
    size: '252 MB',
    fileName: 'stick-war-saga-mod_2026.5.8267_stickwarlegacy-modapk.id.apk',
    url: 'https://github.com/imsajid132/Stick-War-Saga-Mod-APK/releases/download/Stick-War-Saga-Mod-APK/stick-war-saga-mod_2026.5.8267_stickwarlegacy-modapk.id.apk',
  },
  {
    slug: 'original-old',
    version: '2026.1.2779',
    size: '279 MB',
    fileName: 'stick-war-legacy-original_2026.1.2779_stickwarlegacy-modapk.id.apk',
    url: 'https://github.com/imsajid132/Stick-War-Legacy-/releases/download/Stick-War-Legacy-Old-APK/stick-war-legacy-original_2026.1.2779_stickwarlegacy-modapk.id.apk',
  },
];

/** The address of a file's download page. */
export const downloadPath = (slug: string) => (slug ? `/download/${slug}/` : '/download/');
