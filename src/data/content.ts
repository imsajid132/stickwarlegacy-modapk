// Page copy, one module per language.
//
// A page asks for `content.homepage[locale]` and destructures it into the same
// names it used when there was only English, so the markup below the
// frontmatter never had to learn about languages at all.
//
// Each Indonesian module is typed against its English counterpart, so a
// missing or misspelled export is a build error rather than an English
// sentence surfacing in the middle of an Indonesian page.

import * as homepageEn from './homepage.ts';
import * as homepageId from './id/homepage.ts';
import * as modmenuEn from './modmenu.ts';
import * as modmenuId from './id/modmenu.ts';
import * as originalEn from './original.ts';
import * as originalId from './id/original.ts';
import * as sagaEn from './saga.ts';
import * as sagaId from './id/saga.ts';
import * as legalEn from './legal.ts';
import * as legalId from './id/legal.ts';

import type { Locale } from '../i18n/config.ts';

type Same<T> = Record<Locale, T>;

export const homepage: Same<typeof homepageEn> = { en: homepageEn, id: homepageId };
export const modmenu: Same<typeof modmenuEn> = { en: modmenuEn, id: modmenuId };
export const original: Same<typeof originalEn> = { en: originalEn, id: originalId };
export const saga: Same<typeof sagaEn> = { en: sagaEn, id: sagaId };
export const legal: Same<typeof legalEn> = { en: legalEn, id: legalId };
