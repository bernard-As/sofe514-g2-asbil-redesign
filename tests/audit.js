/* Quick accessibility code check
   ---------------------------------------------------------------
   Paste into the browser console (F12 > Console) on any page and press
   Enter. We ran the same script on asbilonline.com and on our redesign,
   so the two sets of numbers are comparable. It does not replace
   Lighthouse or WAVE; it counts a few problems those tools also report. */
(() => {
  const all = (s) => [...document.querySelectorAll(s)];
  const nameOf = (el) =>
    (el.textContent || "").trim() ||
    el.getAttribute("aria-label") ||
    el.title ||
    [...el.querySelectorAll("img[alt]")].map((i) => i.alt).join("").trim();
  const fields = all('input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea');
  const result = {
    page: location.pathname,
    h1: all("h1").length,
    mainLandmark: all("main,[role=main]").length,
    skipLink: all('a[href^="#"]').filter((a) => /skip|çeriğe geç/i.test(a.textContent)).length,
    links: all("a[href]").length,
    linksWithNoName: all("a[href]").filter((a) => !nameOf(a)).length,
    buttonsWithNoName: all("button").filter((b) => !nameOf(b)).length,
    formFields: fields.length,
    fieldsWithNoLabel: fields.filter((f) => !(f.labels && f.labels.length) && !f.getAttribute("aria-label") && !f.title).length,
    images: all("img").length,
    imagesWithNoAlt: all("img:not([alt])").length,
  };
  console.table(result);
  return result;
})();
