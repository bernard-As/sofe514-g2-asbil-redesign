/* Light and dark theme
   ---------------------------------------------------------------
   By default the page follows the visitor's system setting, through
   "color-scheme: light dark" in the CSS. The "Koyu tema" (dark theme)
   button overrides that: it sets data-theme="dark" or "light" on <html>,
   and the CSS then picks the matching side of every light-dark() colour.
   The choice is remembered in localStorage, so every other page (in both
   languages) opens in the same theme.
   We also write color-scheme straight onto <html>: an inline style beats
   any stylesheet rule.

   Inside the Claude artifact viewer
   The viewer has its own light/dark switch. It tells every page its
   setting just after the page starts, by writing data-theme and
   color-scheme onto <html>, which would undo the visitor's choice on
   each new page. So we tell two cases apart:
   - The viewer's first write on a page only repeats its standing setting.
     If that setting is the same as when the visitor pressed our button,
     the visitor's choice wins and we put it back.
   - Any later write, or a setting different from last time, means the
     visitor used the viewer's switch. Then we follow it and remember it.
   Our own writes are taken out of the observer's queue with takeRecords(),
   so everything the observer sees was written by someone else.

   For screen readers the button keeps one label and reports its state
   with aria-pressed="true" (dark theme on) or "false".

   This file loads in <head>, without defer, so a saved choice is applied
   before the page is drawn and the page does not flash the wrong theme. */

(function () {
  var root = document.documentElement;

  // JavaScript is running: the CSS uses this class to fold the phone menu and
  // show the header buttons from the very first frame (see style.css, 5).
  root.classList.add("js");

  var CHOICE = "asbil-tema";          // "light" or "dark": the visitor's choice
  var VIEWER = "asbil-tema-viewer";   // the viewer's setting when that choice was made
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var observer = null;
  var viewerSpoke = false;            // has the viewer written its setting on this page yet?
  var viewerTheme = null;             // the viewer's latest setting, if there is a viewer

  // localStorage can be blocked (private mode, some embeds): never let it break the page.
  function read(key) {
    try { return localStorage.getItem(key); } catch (error) { return null; }
  }
  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (error) { /* the theme still works on this page */ }
  }
  function isTheme(value) {
    return value === "light" || value === "dark";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    // These two writes are ours: drop them so the observer never sees them.
    if (observer) observer.takeRecords();
  }

  function remember(theme) {
    save(CHOICE, theme);
    save(VIEWER, viewerTheme);   // null outside the viewer
  }

  // The viewer (or anything other than this file) wrote a theme onto <html>.
  function viewerSaid(theme) {
    var first = !viewerSpoke;
    viewerSpoke = true;
    viewerTheme = theme;
    var choice = read(CHOICE);
    var before = read(VIEWER);

    if (first && isTheme(choice) && (before === theme || before === null)) {
      // Start-up write, viewer setting unchanged (or not known yet):
      // keep the visitor's choice.
      if (before === null) save(VIEWER, theme);
      if (choice !== theme) apply(choice);
    } else if (first && !isTheme(choice)) {
      // No choice yet: just follow the viewer.
      apply(theme);
    } else {
      // The visitor used the viewer's switch: follow it and remember it.
      apply(theme);
      remember(theme);
    }
  }

  // Watch <html> from the very start: on a new page the viewer can write
  // its setting before DOMContentLoaded.
  observer = new MutationObserver(function () {
    var said = root.getAttribute("data-theme");
    if (!isTheme(said)) said = root.style.colorScheme;
    if (isTheme(said)) viewerSaid(said);
  });
  observer.observe(root, { attributes: true, attributeFilter: ["data-theme", "style"] });

  // Apply the saved choice now, before anything is drawn.
  var already = root.getAttribute("data-theme");
  if (isTheme(already)) {
    viewerSaid(already);             // something set a theme before this file ran
  } else {
    var saved = read(CHOICE);
    if (isTheme(saved)) apply(saved);
  }

  // Read the theme actually in force, whoever set it.
  function isDark() {
    var scheme = getComputedStyle(root).colorScheme;
    if (scheme === "dark") return true;
    if (scheme === "light") return false;
    return systemDark.matches; // "light dark": following the system
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("tema");
    if (!button) return;

    function showState() {
      button.setAttribute("aria-pressed", String(isDark()));
    }

    button.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      apply(next);
      remember(next);
      showState();
    });

    // Keep the button right when the system setting changes, or when the
    // viewer changes the theme.
    systemDark.addEventListener("change", showState);
    new MutationObserver(showState).observe(root, { attributes: true, attributeFilter: ["data-theme", "style"] });
    showState();
  });
})();
