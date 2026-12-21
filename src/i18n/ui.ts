// The words the furniture uses: navigation, footer, table headings, the
// labels on buttons that are not page copy. Page copy itself lives in
// src/data/<locale>/.
//
// Every locale has to answer the same keys, and the type below enforces it,
// so a missing string is a build error rather than an English word left
// sitting in the middle of an Indonesian page.

import type { Locale } from './config.ts';

export interface Ui {
  nav: { label: string; href: string }[];
  skip: string;
  mainNav: string;
  openMenu: string;
  breadcrumb: string;
  home: string;
  toDark: string;
  toLight: string;
  language: string;
  onThisPage: string;
  pros: string;
  cons: string;
  download: string;
  screenshot: string;
  close: string;
  lastUpdated: string;
  footer: {
    /** The landmark label a screen reader reads for the footer's links. */
    nav: string;
    blurb: string;
    pages: string;
    about: string;
    /** Heading over the site's own social profiles. */
    follow: string;
    trademark: string;
    links: { label: string; href: string }[];
    aboutLinks: { label: string; href: string }[];
  };
}

export const ui: Record<Locale, Ui> = {
  en: {
    nav: [
      { label: 'Mod APK', href: '/' },
      { label: 'Mod Menu', href: '/stick-war-legacy-mod-menu/' },
      { label: 'Original APK', href: '/stick-war-legacy-apk/' },
      { label: 'Stick War 3', href: '/stick-war-saga-mod-apk/' },
    ],
    skip: 'Skip to content',
    mainNav: 'Main',
    openMenu: 'Open menu',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    language: 'Language',
    onThisPage: 'On this page',
    pros: 'Pros',
    cons: 'Cons',
    download: 'Download',
    screenshot: 'Screenshot',
    close: 'Close',
    lastUpdated: 'Last updated:',
    footer: {
      nav: 'Footer',
      blurb:
        'Mod APK downloads, version archives and install guides for Stick War: Legacy. Every file is scanned before it goes up.',
      pages: 'Pages',
      about: 'About',
      follow: 'Follow',
      trademark:
        'Stick War: Legacy is a trademark of Max Games Studios. This site is not affiliated with or endorsed by Max Games Studios. All game names, icons and trademarks belong to their respective owners.',
      links: [
        { label: 'Stick War Legacy Mod APK', href: '/' },
        { label: 'Mod Menu APK', href: '/stick-war-legacy-mod-menu/' },
        { label: 'Original APK', href: '/stick-war-legacy-apk/' },
        { label: 'Stick War Saga Mod APK', href: '/stick-war-saga-mod-apk/' },
        { label: 'Older versions', href: '/#versions' },
        { label: 'FAQ', href: '/#faq' },
      ],
      aboutLinks: [
        { label: 'About', href: '/about/' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Privacy policy', href: '/privacy-policy/' },
        { label: 'Disclaimer', href: '/disclaimer/' },
        { label: 'DMCA', href: '/dmca/' },
      ],
    },
  },

  id: {
    nav: [
      { label: 'Mod APK', href: '/' },
      { label: 'Mod Menu', href: '/stick-war-legacy-mod-menu/' },
      { label: 'APK Asli', href: '/stick-war-legacy-apk/' },
      { label: 'Stick War 3', href: '/stick-war-saga-mod-apk/' },
    ],
    skip: 'Lewati ke konten',
    mainNav: 'Utama',
    openMenu: 'Buka menu',
    breadcrumb: 'Jalur navigasi',
    home: 'Beranda',
    toDark: 'Ganti ke mode gelap',
    toLight: 'Ganti ke mode terang',
    language: 'Bahasa',
    onThisPage: 'Daftar isi',
    pros: 'Kelebihan',
    cons: 'Kekurangan',
    download: 'Unduh',
    screenshot: 'Tangkapan layar',
    close: 'Tutup',
    lastUpdated: 'Terakhir diperbarui:',
    footer: {
      nav: 'Footer situs',
      blurb:
        'Unduhan Mod APK, arsip versi dan panduan pemasangan untuk Stick War: Legacy. Setiap file dipindai sebelum diunggah.',
      pages: 'Halaman',
      about: 'Tentang',
      follow: 'Ikuti',
      trademark:
        'Stick War: Legacy adalah merek dagang Max Games Studios. Situs ini tidak berafiliasi dengan dan tidak didukung oleh Max Games Studios. Semua nama game, ikon dan merek dagang adalah milik pemiliknya masing-masing.',
      links: [
        { label: 'Stick War Legacy Mod APK', href: '/' },
        { label: 'Mod Menu APK', href: '/stick-war-legacy-mod-menu/' },
        { label: 'APK Asli', href: '/stick-war-legacy-apk/' },
        { label: 'Stick War Saga Mod APK', href: '/stick-war-saga-mod-apk/' },
        { label: 'Versi lama', href: '/#versions' },
        { label: 'Tanya jawab', href: '/#faq' },
      ],
      aboutLinks: [
        { label: 'Tentang', href: '/about/' },
        { label: 'Kontak', href: '/contact/' },
        { label: 'Kebijakan privasi', href: '/privacy-policy/' },
        { label: 'Penafian', href: '/disclaimer/' },
        { label: 'DMCA', href: '/dmca/' },
      ],
    },
  },
};
