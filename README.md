# طَيْف (Tayf) — Arabic perfume store prototype

A demo store for a fictional Saudi perfume brand, built to show a shop owner the «ساعدني أختار هدية» (help me choose a gift) flow. Static HTML/CSS/JS with no build step and no dependencies. Purchases are a demonstration only: no payment fields, nothing is sent anywhere.

## Preview

From this folder:

```bash
python3 -m http.server 4186 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4186>. Opening `index.html` straight from disk (`file://`) was not tested.

## Public website (GitHub Pages)

**https://talal705.github.io/tayf-perfumes/** is served by GitHub Pages from the `main` branch of the public repository `talal705/tayf-perfumes` (published 3 Dec 2026).

- Anyone can open it without an account or sign-in.
- Only the account owner can change it. Visitors cannot edit the site: what they do (gift helper answers, cart, card text) stays in their own browser and disappears on reload. Others can read or copy the public code, but a copy elsewhere never changes this site.
- To update the site, commit and push to `main`; GitHub republishes within a minute or two.
- Link previews (WhatsApp, X…): the page has a canonical address and `og:`/`twitter:` tags pointing at `images/og-tayf.jpg` (1200×630: the ورد الطائف photo beside «طَيْف — هدية تشبه من تحب» and «عشرة عطور», rendered from HTML in headless Chrome with the site's fonts). Apps cache previews, so a link already shared before 3 Dec 2026 may keep its old (image-less) preview for a while.
- `.nojekyll` tells GitHub to serve the files as they are. `.gitignore` keeps local-only files (preview config) out of the repository.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Header, the three views (home, gift helper, product page), footer, the cart drawer. |
| `styles.css` | Design tokens at the top (`:root`), then sections in page order. Mobile-first. |
| `app.js` | The perfume data (`PERFUMES`, `CHARACTERS`, `BUDGETS`, `WRAPS`) and all behaviour. |
| `images/` | One bottle photo per perfume (ten, WebP, 1122×1402), supplied by the project owner, plus the link-preview image `og-tayf.jpg`. |

## How the page works

One page, three views, chosen by the address:

| Address | View |
| --- | --- |
| `#/` or nothing | Home: a full-width banner photo (`images/hero-tayf.webp`, 1774×887, owner-supplied; the name TAYF is in the photo, so nothing is set over it), then the cover with the two entries «ساعدني أختار هدية» and «تصفّح العطور», the how-it-works steps, and the collection. |
| `#/gift` | Gift helper: two questions (scent character, budget), then a recommendation. |
| `#/perfume/<id>` or `#/perfume/<id>/<ml>` | Product page. With `<ml>` that size is preselected (the gift helper uses this so the size and price it quoted are the ones shown). |

The browser's Back button moves between views. Plain anchors (`#collection`, `#main`) scroll as usual and bring the home view back if needed.

### Gift helper rules

- The visitor picks one of four characters (دافئ وعودي، زهري، منعش، ناعم ومسكي) and a budget ceiling (حتى ٢٠٠ / ٣٥٠ / ٥٠٠ / ٨٠٠ ر.س). The budget covers the perfume only; wrapping is chosen afterwards and the page says so.
- **Recommendation:** among perfumes of that character, the largest size the budget covers; across perfumes, the one whose fitting size uses most of the budget. The reason is one sentence: the perfume's own `because` phrase plus the size and price that fit.
- **Nothing fits:** the page says no perfume of that character is within the budget, gives the lowest price for that character, and offers a button to raise the budget to the first ceiling that covers it. Changing either answer updates the result in place. A perfume over budget is never presented as the recommendation.
- With the current data, two pairs have no match: دافئ وعودي and منعش at ٢٠٠ ر.س. Every character has at least one match.

### Product page and cart

- Size, wrapping (بدون تغليف free, علبة طَيْف +٢٥, صندوق مخمل +٤٥) and an optional gift card (free) with a live preview above the fields, so a phone keyboard never hides it. A card needs a message before it can be added.
- The price summary shows perfume + wrapping + card and the total. «أضف للسلة» adds exactly that.
- The cart keeps one line per distinct gift: the same perfume, size, wrapping and card text add to the quantity; anything different is its own line. Card text is escaped before it is shown in the cart.
- «أكمل الطلب التجريبي» empties the cart and shows a demo confirmation that nothing was paid or shipped.

## Editing the perfumes

Everything about a perfume lives in one object in `PERFUMES` at the top of `app.js`: `name`, `character` (`warm`, `floral`, `fresh` or `soft`), `description`, `notes` (top / heart / base), `because` (completes «اخترنا «…» لأن …»), `sizes` (smallest first, `ml` and `price` in riyals), `image` and `alt`. The collection, the gift helper, the product page and the cart all read from it. If you change prices, check that the no-match case still happens somewhere and that every character can still be matched.

## Bottle photos

All six photos were supplied by the project owner (3 Dec 2026): WebP, 1122×1402 (4:5), on a light warm background with the brand name engraved on the bottle. None come from stock libraries, and the site loads no images from other servers.

| File | Perfume | Bottle |
| --- | --- | --- |
| `layl-tuwaiq.webp` | ليل طويق (دافئ وعودي) | Rectangular plum bottle with fluted sides, plum marble cap, brass collar |
| `dukhoon-alula.webp` | دخون العُلا (دافئ وعودي) | Round-shouldered amber bottle, round brushed-bronze cap |
| `ward-taif.webp` | ورد الطائف (زهري) | Round flask, pink juice, rose-shaped cap, gold collar |
| `khuzama.webp` | خزامى (زهري) | Hexagonal lilac bottle, faceted gem-like cap |
| `naseem-abha.webp` | نسيم أبها (منعش) | Tall ribbed cylinder in pale green, matte green cap, silver collar |
| `ghaima.webp` | غيمة (ناعم ومسكي) | Square bottle, honey-amber juice, walnut block cap, brass collar |

`ward-taif.webp` is also the cover photo, referenced directly in `index.html`.

### Four perfumes added (3 Dec 2026)

Four more owner-supplied photos (WebP, 1122×1402), bringing the collection to ten:

| File | Perfume | Bottle |
| --- | --- | --- |
| `anbar-najd.webp` | عنبر نجد (دافئ وعودي), 50 / 100 ml: ٤٩٥ / ٧٢٠ | Copper-amber bottle with bevelled shoulders, cylindrical bronze cap |
| `yasmin-jeddah.webp` | ياسمين جدة (زهري), 30 / 50 / 100 ml: ٢١٠ / ٣٢٠ / ٤٩٥ | Faceted bottle, pale gold juice, white flower cap, gold collar |
| `bahr-umluj.webp` | بحر أملج (منعش), 50 / 100 ml: ٣٢٠ / ٥٩٠ | Rounded turquoise bottle, oval matte-silver cap |
| `luluah.webp` | لؤلؤة (ناعم ومسكي), 50 / 100 ml: ٣٩٠ / ٦٢٠ | Rounded bottle with a pearly sheen, oval mother-of-pearl cap, silver collar |

Their prices were chosen so that every one of the ten perfumes is the recommendation for at least one character and budget, and منعش and دافئ وعودي at ٢٠٠ ر.س still have no match. Page copy and the link-preview image say «عشرة عطور».

`ALL_PERFUMES` in `app.js` lists every perfume; `PERFUMES` keeps only those with a photo. A perfume added with `image: null` stays off the site (collection, gift helper, cart, and its own address) until its photo is set.

On wide screens the collection is three columns; a lone card on the last row takes the middle column.

Above the grid, «الترتيب حسب السعر» (a native select) orders the cards by starting price (the smallest size, the «من …» on each card): ترتيبنا (data order), من الأرخص للأغلى, or من الأغلى للأرخص. Screen readers hear the new order announced.

## Design

- Palette: warm beige paper `#EAD3BA` (sampled from the banner photo's wall, so the banner meets the page without an edge), a deeper beige `#E1C8AE` for bands and the footer, plum `#5B1F48` for headings and actions, plum-tinted ink `#2B2128`, secondary text `#5E4A58` (at least 4.5:1 on both beiges).
- The banner shows the whole photo at 2:1 on every width, so the rose stays left and the full name right on phones (390 px: 390×195). On short wide screens it is capped at the screen height and trims only wall and stone.
- Type: Amiri (display: names, headings, the gift card) and Readex Pro (body and controls), from Google Fonts. No letter-spacing on Arabic text.
- Magazine devices: a large cover line, a staggered three-column collection on wide screens, notes set as a table of top / heart / base.
- Numbers use Arabic-Indic digits through one formatter, with `ر.س` after the amount and `<bdi>` isolation; prices never wrap across lines.
- Motion: the cover settles in on load, the recommendation fades in, the cart slides in. All of it is off under `prefers-reduced-motion`.

## Checks run on this version (3 Dec 2026)

In the built-in (Chromium-based) browser:

- **Live site (3 Dec 2026):** the page, styles, script and photos answer 200 to a request with no sign-in. On the live link at 390×844, with real clicks: «ساعدني أختار هدية» → منعش + ٢٠٠ → no-match message → «ارفع الميزانية إلى ٣٥٠ ر.س» → نسيم أبها 50 ml → product page with 50 ml selected (٢٣٠) → added → cart total ٢٣٠. All six photos and both fonts loaded; no console errors.
- **Owner photos (3 Dec 2026):** all six load at 1122×1402 on the cover, the collection grid (1440), the product page (390) and as the cart thumbnail (390); no console errors, no horizontal overflow at 1440. The flows were not changed by the photo swap.
- **Final pass on the delivered files, 390×844, real clicks:** «تصفّح العطور» → collection → the ليل طويق card opened its page (image loaded, 50 ml, ٤٨٠) → header «هدية» → ناعم ومسكي + ٣٥٠ → غيمة, 100 ml at ٣٤٠ (the reason and its button show above the image; budget chips on one line) → product page with 100 ml selected → علبة طَيْف → card with a message only (the «إلى» placeholder shows muted) → total ٣٦٥ → cart line and total ٣٦٥ → demo checkout «عطر واحد بمجموع ٣٦٥ ر.س». No console errors.

The checks below ran on an earlier pass, before the last layout fixes (result order on phones, budget chips, wrapping rows on phones):

- Every character × budget pair run through `recommend()`: every pick is the chosen character and within budget; no-match only where nothing fits (2 of 16 pairs); every character has a match.
- **Full gift path at 390×844 with real clicks:** home (both entries visible without scrolling; their bottom edge at 575 px) → gift helper → منعش + ٢٠٠ → «لا يوجد عطر منعش ضمن ٢٠٠ ر.س» with lowest price ٢٣٠ → «ارفع الميزانية إلى ٣٥٠ ر.س» → نسيم أبها, 50 ml at ٢٣٠ → product page opened with 50 ml selected (total ٢٣٠) → علبة طَيْف (٢٥٥) → card typed (إلى سارة، a message containing `<b>` tags، من نورة) → preview updated live and showed the tags as text → added twice (one line, quantity ٢) → صندوق مخمل added (separate line, ٢٧٥) → cart total ٧٨٥ = 2×255 + 275 → − on the first line: ٥٣٠ → demo checkout: «عطران بمجموع ٥٣٠ ر.س», cart emptied, count ٠ → Escape closed the drawer and focus returned to «اعرض السلة».
- Keyboard only: submitting the empty gift form showed «اختر الطابع أولًا.» and focused the first option; Space and Tab completed the form; Enter gave the no-match result with focus on its heading.
- Live update at 1440: زهري + ٥٠٠ → ورد الطائف 50 ml at ٤٤٠; changing the budget to ٢٠٠ updated it to خزامى 30 ml at ١٧٠ and announced it.
- A card switched on with an empty message is not added; the error shows and focus moves to the message field.
- Back from a product page returns to the gift helper with its result still shown.
- No horizontal overflow at 390 (home, product), 768 (home, gift) or 1440 (home). Fonts loaded. No console errors.

Not tested: real screen readers (VoiceOver/NVDA), Safari and Firefox, real phones, `file://`, and slow networks.
