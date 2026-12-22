# Asbil Bilişim: accessible, responsive redesign

SOFE514 Web Technologies and Services, Fall 2026, Group 2: Ayomide Hammed Badmus, Mahougnon Bernard de Montfort Assogba, Abdulsalam Adeniyi Olonade.

A student prototype that redesigns four pages of [asbilonline.com](https://www.asbilonline.com) so that people who use a screen reader or only a keyboard can use them. It is not the official Asbil website, takes no orders and sends no messages.

## Run it

Open `index.html` in a browser, or serve the folder so that links with `?q=` work exactly as online:

```
python3 -m http.server 8000
# then open http://localhost:8000
```

**Publish on GitHub Pages:** push this folder to the root of the repository, then go to Settings > Pages > Build and deployment, choose "Deploy from a branch", pick `main` and `/ (root)`, and save. The site appears at `https://<user>.github.io/<repository>/` within a minute or two.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: search, categories, featured products, shops |
| `urunler.html` | Product list (networking category) with search, stock filter and sorting |
| `hakkimizda.html` | About: timeline, vision, mission, values |
| `iletisim.html` | Contact: shops with tap-to-call numbers, form with error messages |
| `karsilastirma.html` | Before and after comparison |
| `urun-<id>.html` | One page per product, with a 3D model (6 pages) |
| `en/` | The same pages in English: `index.html`, `products.html`, `about.html`, `contact.html`, `comparison.html`, `product-<id>.html` |
| `css/style.css` | All styles, mobile first, in numbered sections |
| `js/menu.js` | Phone menu button |
| `js/theme.js` | Light and dark theme button |
| `js/model.js` | Turns the 3D product model with the slider or by dragging |
| `js/urunler.js` | Search, filter and sort on the product list |
| `js/iletisim.js` | Contact form checks and messages |
| `tests/audit.js` | The code check we ran on both sites |
| `img/` | Product drawings as WebP in two sizes, before and after screenshots, favicon |
| `fonts/` | Atkinson Hyperlegible, self-hosted |

## How each requirement is met

| Brief requirement | Where it is in the code |
|---|---|
| Audit of the original with Lighthouse and WAVE | `karsilastirma.html`; original scores still to be added |
| At least 4 pages: home, about, list, contact form | The four `.html` files above |
| Mobile-first CSS, Flexbox/Grid, two breakpoints | `style.css`: base rules are for phones; `@media (min-width: 48em)` tablet (section 13), `@media (min-width: 64em)` desktop (section 14) |
| Semantic HTML, headings in order, labelled fields | Every page: `header`, `nav`, `main`, `footer`; one `h1`, then `h2`, then `h3`; every field has a `<label for>` |
| Meaningful alt text, contrast at least 4.5:1 | `alt` on every image describes the drawing; contrast values are in comments in section 2 of `style.css` |
| Keyboard only, visible focus, skip link | `:focus-visible` rule and `.skip-link` in section 3 of `style.css`; the skip link is the first element on every page |
| No CSS framework | All layout is our own CSS |
| Nice-to-have: dark mode | Follows the system setting by default; the "Koyu tema" button switches it (`js/theme.js`, section 2 of `style.css`) |
| Nice-to-have: WebP and srcset | Product images: `srcset="…-320.webp 320w, …-640.webp 640w"` with `sizes` |
| Nice-to-have: screen reader test | Still to do: see "Testing" below |

## The design idea

Asbil sells networking and computer parts, to dealers and to the public. Its own search box asks for a product code ("Ürün kodu ya da adı"), so its customers think in model codes. We built the redesign like a parts counter:

- The home page opens with one large code search and, beside it, both shops' phone numbers in large type.
- Products are a price list, one per row: model code (the largest text), name, stock, price. From tablet width the list has column heads (Ürün, Stok, Fiyat) and stock and price each have their own column, so rows are compared by scanning down one column.
- Colours are Asbil's own, in flat fields: a blue header band like a shop sign, a white page and a dark footer. Orange marks the main actions.
- The dark strip at the very top holds everything about the prototype itself: the note that it is a student prototype, the link to the before-and-after page, the TR | EN switch and the theme button. The blue band is only the shop sign.
- The comparison page opens with the result: four measured changes, the old value struck through and the new value large, like a marked-down price.
- Two typefaces with different jobs. Archivo, condensed and heavy, is for model codes, prices, phone numbers and headings, like the print on product boxes. Atkinson Hyperlegible, made for readers with low vision, is for all other text.

## How the code works

**CSS (`css/style.css`).** Section 2 holds every colour once, as `light-dark(light value, dark value)`. The browser picks a side from `color-scheme`: the system setting by default, or the visitor's choice when `data-theme` is set on `<html>`. No other rule has to know about themes. The header uses CSS Grid with named areas: on phones it is "logo, button / call / nav", on tablets "logo, call / nav", on desktop one row "logo, nav, call". Each product row is a small grid too: on phones the picture sits beside the code and name, with stock under them and the price below; from tablet width one column template, `--cols`, is shared by the column heads and every row, so picture, name, stock and price line up in four columns (sections 9 and 13). The product drawings have transparent backgrounds and sit on a "plate" colour (`--plate`): white in light mode, soft grey in dark mode so they don't glare. The contact page puts the shops on the left and the form on the right from 64em (section 18), and the footer is one line per shop (section 19).

**Fonts.** Both are stored in `fonts/` rather than loaded from Google, so the site works offline and sends no visitor data to a third party. We use Atkinson Hyperlegible *Next* because the older Atkinson has no capital İ, which Turkish needs. We cut both fonts down to the letters, weights and widths the site uses (Archivo 176 KB to 57 KB, Atkinson 20 KB). Both fonts are preloaded and use `font-display: optional`, so a late font never makes the page jump.

**Theme button (`js/theme.js`).** It sits in the top strip next to TR | EN and looks like them: filled in when on. It keeps one label, "Koyu tema", and reports on or off with `aria-pressed`, the standard pattern for a toggle. Pressing it sets `data-theme` on `<html>` and saves the choice in `localStorage` for the next page. Inside the Claude artifact viewer, the viewer writes its own light/dark setting onto every new page just after it starts. The script treats that first write as the viewer repeating its standing setting and puts the visitor's choice back; a later write means the visitor used the viewer's own switch, so the page follows it and remembers that instead. It loads in `<head>` so a saved theme is applied before the page draws.

**Brand colours.** We kept Asbil's blue (`#0047bb`, 8.0:1 with white) and orange. White text on the original orange `#f45d25` is only 3.26:1, so we darkened it to `#c2410c` (5.18:1).

**Phone menu (`js/menu.js`).** This is progressive enhancement. Without JavaScript the links are always visible. With JavaScript, the script adds the class `js` to `<html>` and shows the "Menü" button. The CSS then folds the links away on phones. The button's `aria-expanded` tells screen readers whether the menu is open. Escape closes it and returns focus to the button.

**Product list (`js/urunler.js`).** Each `<li>` stores its name, price and stock in `data-` attributes. The script hides items that do not match the search or the stock box and re-orders them for sorting. The sentence "6 üründen 2 tanesi gösteriliyor" has `role="status"`, so screen readers announce it. A search typed on the home page arrives as `urunler.html?q=…`.

**Contact form (`js/iletisim.js`).** `noValidate` switches off the browser's own pop-ups so we can show clearer messages. A wrong field gets `aria-invalid="true"`, a red border and a message linked with `aria-describedby`. A summary box at the top receives focus and links to each wrong field. On success, a `role="status"` message says the prototype sent nothing. "Bu ürünü sor" on the product list (a link, since it leads to another page) opens this page with `?urun=…` and pre-fills the message.

**Two languages (`en/` folder).** Every page exists in Turkish (top of the site) and English (`en/`). The TR | EN switch in the top strip is two plain links to the same page in the other language, so it works without JavaScript. Each page sets `<html lang="tr">` or `lang="en"`, so screen readers use the right pronunciation, and Turkish names on English pages carry `lang="tr"`. The scripts read `document.documentElement.lang` to pick their messages.

**3D product models (`urun-<id>.html`, `js/model.js`, style.css section 16).** Each model is a few HTML boxes. A box (`.part`) has six faces (`.face`); CSS turns each face and pushes it out to one side with `rotateY`/`rotateX` and `translateZ`, and `transform-style: preserve-3d` plus `perspective` make the browser draw them in 3D. Darker sides and a lighter top fake the light. No WebGL and no library, so the product pages still score 100 for performance. `model.js` changes two CSS variables: `--ry` turns the model sideways and `--rx` turns it up and down, each all the way round (360°). Each has its own range slider (keyboard and screen reader friendly, with the value read out in degrees), and dragging on the model turns it both ways at once; when the model is upside down the sideways drag is reversed so it still follows the finger. "Başa al" (Reset) puts both angles back. The floor shadow fades when the model is seen from below or upside down. Without JavaScript the model still shows at a fixed angle.

**Links that make sense on their own.** On the original, 21 product pictures on the home page are links with no name. In ours, the product name is the link. The repeated "Bu ürünü sor" links carry the product name in a `.sr-only` span, which screen readers read but sighted users don't see.

## Testing

1. **Code check:** open any page, press F12, paste `tests/audit.js` into the Console and press Enter. We ran it on both sites on 21 December 2026.
2. **Lighthouse:** Chrome DevTools > Lighthouse > Mobile > Analyze page load. Run it on the original four pages and ours, and add the original's scores to `karsilastirma.html`. Ours scored 100 for accessibility on every page we tested, and 99 or 100 for performance, with layout shift 0 (21 December 2026, a local server that does not compress files; scores vary by a point or two between runs). Run it again on GitHub Pages, which compresses files, and put those numbers in the report. axe-core also reports 0 violations on the main pages in light and dark, at phone and desktop width.
3. **WAVE:** after publishing on GitHub Pages, enter each URL at wave.webaim.org, and do the same for the original pages.
4. **Keyboard:** from the address bar press Tab. The first stop is "İçeriğe geç". Then use only Tab, Shift+Tab, Enter and Space to open the menu, search, filter and send the form.
5. **Screen reader (optional, top marks):** NVDA on Windows or VoiceOver on Mac (Cmd+F5). Listen to the product list and submit the empty contact form.
6. **Classmates:** time 3–5 classmates finding the Lefkoşa phone number on each version, alternating which version they see first. Fill the table on `karsilastirma.html`.

## Questions to expect in the Q&A

- **Why does the menu need JavaScript?** It doesn't. Without JavaScript the links simply stay visible. JavaScript only adds the fold-away button on phones.
- **Why `em` breakpoints, not pixels?** They follow the reader's text size. If someone enlarges the default font, the layout switches earlier, before text gets cramped.
- **What does `aria-current="page"` do?** It tells screen readers which menu link is the current page. We also underline it, so it is not shown by colour alone.
- **Why `role="status"`?** Its text changes without the page reloading. Screen readers announce those changes without moving focus.
- **Is 100 in Lighthouse proof of accessibility?** No. Automated tools catch only part of the problems, which is why we also test with a keyboard, a screen reader and real people.
- **Why two typefaces?** Each has one job: Archivo makes codes, prices and phone numbers easy to spot; Atkinson Hyperlegible keeps every other line easy to read, including for people with low vision.
- **Why a list instead of product cards?** A price list puts code, stock and price in the same place on every row, so people compare by scanning one column. Cards make the eye jump around.
- **Why separate pages per language instead of swapping text with JavaScript?** Each page then has the right `lang`, works without JavaScript, can be bookmarked and shared, and search engines can find both versions.
- **How is the 3D model made?** From HTML boxes turned in 3D by CSS transforms (see "How the code works"). We chose this over a WebGL library such as three.js, which would add about 600 KB and lower the performance score.
- **Is the 3D model accessible?** It has `role="img"` and a written description, the slider is a labelled `<input type="range">` that works with arrow keys, and nothing moves unless the visitor moves it.
- **Why are product pictures drawings?** We did not want to copy Asbil's photos. A real version would use their product photos with the same `srcset` setup.
- **Where does the form send data?** Nowhere. GitHub Pages serves only files, and the page says so.

## AI use (for the report)

Draft for the report. Check it and complete it before submitting:

> With the lecturer's permission on [date], we used Claude (Anthropic) to generate the HTML, CSS, JavaScript and product illustrations for this prototype, and to run the first code checks. Each member reviewed the files for their part [list who reviewed what], and we can explain every rule in the code walkthrough. The design decisions and test results in this report are [ours / partly Claude's: specify].
