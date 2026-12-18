# Nayi APK upload karne ka tareeqa

Ye file aap ke liye hai — jab Mod Menu ki nayi (theek ki hui) file aaye
aur madad ke liye koi na ho.

Mod Menu ki file abhi: `2026.1.3473`, 89 MB, VirusTotal par **1/60**
(`pua.testkey` — wo signature par lagta hai, app par nahi).

---

## Pehle: file ko khud jaanch lo

Nayi APK ko kisi bhi naam se rakho, phir:

```bash
# naap aur hash
wc -c "/path/to/nayi.apk"
shasum -a 256 "/path/to/nayi.apk"
```

Hash ko `https://www.virustotal.com/gui/file/<hash>` par kholo.

- Agar wahan pehle se report hai → wahi number likhna hai.
- Agar nahi hai → file upload kar ke scan karao, phir number lo.

**Jo number wahan dikhe, wahi site par likhna hai.** Us se behtar number
likh dena jhoot hai, aur user pakar leta hai — wo khud bhi scan kar sakta hai.

---

## Qadam 1 — file GitHub par daalo

Hamesha **naya** asset add karo, purane ko rename ya delete mat karo
(purani link turant toot jati hai aur download count bhi gum ho jata hai).

Naam ka tareeqa:

```
stick-war-legacy-mod-menu_<VERSION>_stickwarlegacy-modapk.id.apk
```

```bash
export PATH="$HOME/.local/bin:$PATH"
cp "/path/to/nayi.apk" "/tmp/stick-war-legacy-mod-menu_<VERSION>_stickwarlegacy-modapk.id.apk"

gh release upload Stick-War-Legacy-Mod-Menu-APK \
  "/tmp/stick-war-legacy-mod-menu_<VERSION>_stickwarlegacy-modapk.id.apk" \
  --repo imsajid132/Stick-War-Legacy-Mod-Menu-APK
```

Phir link check karo (200 aana chahiye):

```bash
curl -sI -o /dev/null -w '%{http_code}\n' \
  "https://github.com/imsajid132/Stick-War-Legacy-Mod-Menu-APK/releases/download/Stick-War-Legacy-Mod-Menu-APK/stick-war-legacy-mod-menu_<VERSION>_stickwarlegacy-modapk.id.apk"
```

---

## Qadam 2 — site mein naam badlo

Sab kuch `src/data/` mein hai. Ye saari jagahain badalni hain:

### `src/data/downloads.ts` — `mod-menu` wala hissa
`version`, `size`, `fileName`, `url` — chaaron.

### `src/data/modmenu.ts` (English) aur `src/data/id/modmenu.ts` (Indonesian)
Dono mein wahi cheezein, bas zabaan alag:

| kya | kahan |
|---|---|
| version (6 jagah) | `title`, `version`, info row, table row, `olderVersions`, `metaTitle`, `metaDescription` |
| size (4 jagah) | `size`, info row, table row, `olderVersions` |
| Android requirement | `Requires` / `Membutuhkan` wali satar |
| **scan ka number** | FAQ — "Why does my phone or my antivirus warn…" / "Kenapa HP atau antivirus saya…" |

### `src/data/legal.ts` aur `src/data/id/legal.ts`
`'mod-menu'` wale hisse mein do satarein:

```
['Requires', 'Android 7.1+, 64-bit'],
['Virus scan', '59 of 60 engines clean; 1 flags the signing key'],
```

**Ye download page par chhapti hain. Ye bhoolna aasan hai —
ye alag file mein hain, modmenu.ts mein nahi.**

Agar nayi file bilkul saaf aa jaye (0 detection), to scan wali satar
aise kar do, aur FAQ bhi usi hisaab se:

```
['Virus scan', '0 detections on VirusTotal'],
```

Dhoondhne ka aasan tareeqa — purana number har jagah se nikalo:

```bash
grep -rn "59 of 60\|59 dari 60\|2026\.1\.3473\|89 MB" src/data/
```

---

## Qadam 3 — bana kar dekho, phir live karo

```bash
export PATH="$HOME/.local/node/bin:$PATH"
npx astro build
```

Error nahi aana chahiye, 29 pages banne chahiye. Phir check karo ke purana
number kahin nahi bacha:

```bash
grep -rl "2026\.1\.3473" dist/ 2>/dev/null || echo "saaf hai"
```

Phir:

```bash
git add -A
git commit -m "Serve the <VERSION> Mod Menu"
git push origin main
```

Deploy khud ho jata hai, taqreeban **1 minute**. Phir:

```bash
curl -s https://stickwarlegacy-modapk.id/download/mod-menu/ | grep -o 'Virus scan</th><td[^>]*>[^<]*'
curl -s https://stickwarlegacy-modapk.id/stick-war-legacy-mod-menu/ | grep -o '<title>[^<]*'
```

---

## Qadam 4 — Google ko batao

Search Console → URL inspection → URL daalo → **REQUEST INDEXING**.

https://search.google.com/search-console/inspect?resource_id=sc-domain:stickwarlegacy-modapk.id

Ye chaar bhejo:

```
https://stickwarlegacy-modapk.id/stick-war-legacy-mod-menu/
https://stickwarlegacy-modapk.id/download/mod-menu/
https://stickwarlegacy-modapk.id/id/stick-war-legacy-mod-menu/
https://stickwarlegacy-modapk.id/id/download/mod-menu/
```

Rozana ki limit kam hai (kabhi 2 hi chalte hain). "Quota Exceeded" aa jaye
to agle din baqi bhej dena — koi nuqsan nahi hota.

---

## Do baatein jo kabhi mat karna

1. **Nayi file upload karne se pehle naya number mat likhna.** Jo file is
   waqt site par hai, page us ke baare mein baat karta hai. Pehle file
   badlo, phir aankra.

2. **Screenshots tabhi badalna jab file badle.** `gems-skins`, `army-320`
   aur `spells-shop` naam ki tasveirein **homepage** ki hain, Mod Menu page
   ki nahi. Un ko chhoo diya to homepage bhi chup chaap badal jayega.
   Mod Menu page ki apni tasveirein ye hain: `mod-menu-open`, `menu-gems`,
   `menu-army`, `menu-units`.
