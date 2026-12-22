/* Mobile menu (progressive enhancement)
   ---------------------------------------------------------------
   Without JavaScript, every menu link is simply visible.
   With JavaScript, phones get a "Menü" button that opens and closes
   the links. The button tells screen readers whether the menu is open
   through aria-expanded="true" or "false".
   On tablet and desktop the CSS hides the button and shows the links. */

(function () {
  var button = document.querySelector(".menu-button");
  var menu = document.getElementById("ana-menu");
  if (!button || !menu) return;

  // theme.js has already added the "js" class to <html>, which folds the
  // menu and shows this button. Add it here too in case theme.js is missing.
  document.documentElement.classList.add("js");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  }

  button.addEventListener("click", function () {
    var isOpen = button.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  // Escape closes the menu and puts focus back on the button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });
})();
