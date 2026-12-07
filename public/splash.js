// Splash controller for the bug in index.html.
// Kept in its own file, not inline: the Content-Security-Policy in
// public/_headers only allows scripts from this site, so an inline
// <script> is blocked in production and the splash would never clear.
// Flicker while the page loads, open the wings once it's ready, then
// lift away as the site fades up underneath: about half a second in all
// (MIN_MS + OPEN_MS + FADE_MS) on a normal load, never longer than MAX_MS.
(function () {
  var el = document.getElementById("splash");
  if (!el) return;
  var root = document.documentElement;
  root.classList.add("splash-lock");
  var MIN_MS = 200, MAX_MS = 6000, OPEN_MS = 180, FADE_MS = 120;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var start = Date.now(), done = false;
  function finish() {
    if (done) return;
    done = true;
    setTimeout(function () {
      el.classList.add("is-open");
      setTimeout(function () {
        root.classList.add("splash-reveal");
        el.classList.add("is-leaving");
        void root.offsetWidth; // commit the transition before unlocking
        root.classList.remove("splash-lock");
        setTimeout(function () {
          el.remove();
          root.classList.remove("splash-reveal", "splash-lock");
        }, reduce ? 0 : FADE_MS + 40);
      }, reduce ? 60 : OPEN_MS);
    }, Math.max(0, (reduce ? 200 : MIN_MS) - (Date.now() - start)));
  }
  if (document.readyState === "complete") finish();
  else window.addEventListener("load", finish);
  setTimeout(finish, MAX_MS);
})();
