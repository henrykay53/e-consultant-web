// Google Analytics 4. Kept as a file rather than an inline <script> so the
// Content-Security-Policy in public/_headers can forbid inline scripts.
// The measurement ID must match company.gaId in src/siteConfig.js.
//
// gtag() calls queue up in dataLayer straight away, so nothing is lost, but
// the ~150 KB GA library itself is only fetched once the page has finished
// loading. Loading it up front competed with the page for the network and
// the main thread on mobile.
(function () {
  var ID = "G-PEN5VGLJFT";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", ID);

  function load() {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }

  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
})();
