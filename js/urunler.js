/* Product list: search, "in stock only" and sorting
   ---------------------------------------------------------------
   Each product <li> carries its data in attributes:
     data-ad="name"  data-fiyat="price"  data-stok="units in stock"
   Without JavaScript the full list is shown; the CSS shows the filter
   form only when the "js" class is on <html>. The count sentence has role="status", so screen readers
   announce how many products are shown after each change. */

(function () {
  var form = document.getElementById("urun-filtre");
  var list = document.getElementById("urun-listesi");
  var count = document.getElementById("urun-sayisi");
  if (!form || !list || !count) return;


  var items = Array.prototype.slice.call(list.children); // original order
  var searchBox = document.getElementById("ara");
  var inStockOnly = document.getElementById("stokta");
  var sortBy = document.getElementById("sirala");
  // The column heads (Ürün, Stok, Fiyat) sit just before the list.
  var heads = list.previousElementSibling;
  if (heads && !heads.classList.contains("catalog-head")) heads = null;

  // Messages in the page's language (<html lang="tr"> or "en").
  var en = document.documentElement.lang === "en";
  var say = en ? {
    none: "No products match your search. Try another word or remove the filter.",
    all: function (total) { return "All " + total + " products shown."; },
    some: function (total, shown) { return "Showing " + shown + " of " + total + " products."; }
  } : {
    none: "Aramanıza uyan ürün yok. Başka bir kelime deneyin ya da filtreyi kaldırın.",
    all: function (total) { return total + " ürünün tümü gösteriliyor."; },
    some: function (total, shown) { return total + " üründen " + shown + " tanesi gösteriliyor."; }
  };

  // A search from the home page arrives as urunler.html?q=... (products.html?q=... in English)
  var query = new URLSearchParams(window.location.search).get("q");
  if (query) searchBox.value = query;

  // Lower-case in Turkish ("İ" becomes "i") and ignore accents,
  // so "menzil genisletici" also finds "Menzil Genişletici".
  function simplify(text) {
    return text
      .toLocaleLowerCase("tr")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i");
  }

  function update() {
    var term = simplify(searchBox.value.trim());
    var sorted = items.slice();

    if (sortBy.value === "artan") {
      sorted.sort(function (a, b) { return a.dataset.fiyat - b.dataset.fiyat; });
    } else if (sortBy.value === "azalan") {
      sorted.sort(function (a, b) { return b.dataset.fiyat - a.dataset.fiyat; });
    }

    var shown = 0;
    sorted.forEach(function (item) {
      var matchesText = term === "" || simplify(item.dataset.ad).indexOf(term) !== -1;
      var matchesStock = !inStockOnly.checked || Number(item.dataset.stok) > 0;
      item.hidden = !(matchesText && matchesStock);
      if (!item.hidden) shown++;
    });

    // Move rows only if the order really changed, so a row someone is
    // clicking or has focused on is not pulled away under them.
    var current = Array.prototype.slice.call(list.children);
    var changed = sorted.some(function (item, i) { return item !== current[i]; });
    if (changed) {
      sorted.forEach(function (item) { list.appendChild(item); });
    }

    // No rows means no columns to label, so the heads go too.
    if (heads) heads.hidden = shown === 0;

    if (shown === 0) {
      count.textContent = say.none;
    } else if (shown === items.length) {
      count.textContent = say.all(items.length);
    } else {
      count.textContent = say.some(items.length, shown);
    }
  }

  // Wait until typing pauses, so a screen reader is not interrupted at every key.
  var timer;
  form.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(update, 350);
  });
  form.addEventListener("change", update);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    update();
  });

  update();
})();
