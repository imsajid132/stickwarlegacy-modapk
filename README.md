# Stick War Legacy Mod APK — site

Astro static site targeting the keyword **stick war legacy mod apk**.

## Running it

Node lives in `~/.local/node` (added to `~/.zshrc`), so a normal terminal works:

```bash
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built site
```

## How it is put together

```
src/
  data/homepage.ts        all homepage copy — edit text here, not in markup
  layouts/BaseLayout.astro  <head>, SEO tags, JSON-LD, header + footer
  components/             Header, Footer, Hero, DataTable, Faq, ProsCons, Todo
  pages/index.astro       homepage structure
  styles/global.css       design tokens + base styles
  components/Toc.astro    "On this page", sits under the fold on the big pages

design/                   the two HTML design mockups the look was chosen from
                          (outside public/ on purpose, so they are not published)
content/
  homepage.txt            text extracted from the supplied homepage PDF
  _pdf-to-text.py         the extractor, for the remaining page PDFs
```

Run the extractor on the next page like this:

```bash
python3 content/_pdf-to-text.py "/path/to/Page.pdf" > content/page.txt
```

## Colors

Sampled from the game's own icon and screenshots, not picked by eye:

| Token | Hex | Source |
| --- | --- | --- |
| `--sky` | `#60C3F0` | ~47% of the app icon |
| `--ink-900` | `#0A0807` | the stick figures |
| `--gold` | `#E8A317` | gold piles and HUD chips |
| `--steel` | `#6292A4` | mountains |
| `--cyan` | `#70C8C8` | water / horizon |
| `--moss` | `#485237` | ground |

Gold is reserved for the download CTA and badges so the button always wins
the page. Change a value in `:root` and it updates everywhere.

## Still to do

Everything below is a placeholder the copy left open. Each one is marked with a
`TODO` comment in the file named.

1. **Real file URLs.** `src/pages/download.astro` (`FILE_URL`, `MIRROR_URL`) is
   where the APK actually gets served from. The per-page `DOWNLOAD_URL` in
   `src/data/*.ts` all point at `/download/`, so they only need changing if a
   page should link straight to a file instead.
2. **Real domain.** `astro.config.mjs` still says `https://example.com`.
   Canonical tags, OG urls and the sitemap all read from it.
3. **Site details.** `src/data/site.ts` holds every `[bracketed]` value from the
   copy in one place: site name, domain, author, country, test phone, the three
   e-mail addresses, reply times and retention periods.
4. **Contact form handler.** `FORM_ACTION` in `src/pages/contact.astro` is empty,
   so the form renders but does not submit. Point it at Formspree, Netlify Forms
   or your own endpoint.
5. **App icon and screenshots.** The icon and the hero artwork are drawn in SVG
   by hand. Swap in real artwork when you have files you are happy to host.
6. **The `TO ADD` boxes.** The yellow dashed boxes on the pages mark the spots
   where the copy asks for screenshots, a video embed or a line about yourself.
   They come from `<Todo />` and disappear as soon as you delete the component
   call.

## Pages

| Route | Source |
| --- | --- |
| `/` | `src/pages/index.astro` + `src/data/homepage.ts` |
| `/stick-war-legacy-mod-menu/` | `src/pages/stick-war-legacy-mod-menu.astro` + `src/data/modmenu.ts` |
| `/stick-war-legacy-apk/` | `src/pages/stick-war-legacy-apk.astro` + `src/data/original.ts` |
| `/stick-war-saga-mod-apk/` | `src/pages/stick-war-saga-mod-apk.astro` + `src/data/saga.ts` |
| `/download/` | `src/pages/download.astro` |
| `/about/` | `src/pages/about.astro` |
| `/contact/` | `src/pages/contact.astro` |
| `/disclaimer/` | `src/pages/disclaimer.astro` |
| `/dmca/` | `src/pages/dmca.astro` |
| `/privacy-policy/` | `src/pages/privacy-policy.astro` |
