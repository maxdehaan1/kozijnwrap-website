/* Haalt het 3D-kozijn van de hero op: eerst de motor, dan de drie verhalen. Pas als de pagina zelf klaar
   is en de hero in beeld staat, zodat de tekst en het startbeeld er meteen zijn. Tikt iemand al eerder op
   een keuze, dan begint het laden direct en speelt die keuze zodra het kan. */
(function () {
  "use strict";
  var el = document.querySelector("[data-kozijn-keuze]");
  if (!el) return;
  var bezig = false, keuze = null;

  function script(src, klaar) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = klaar;
    document.head.appendChild(s);
  }
  function laad() {
    if (bezig) return;
    bezig = true;
    script(el.dataset.motor, function () {
      script(el.dataset.verhalen, function () {
        el.removeEventListener("click", onthoud);
        if (keuze) keuze.click();
      });
    });
  }
  function onthoud(e) {
    var knop = e.target.closest("[data-optie]");
    if (!knop) return;
    keuze = knop;
    laad();
  }
  el.addEventListener("click", onthoud);

  function wacht() {
    if (!window.IntersectionObserver) { laad(); return; }
    var kijker = new IntersectionObserver(function (rijen) {
      if (!rijen.some(function (r) { return r.isIntersecting; })) return;
      kijker.disconnect();
      if (window.requestIdleCallback) requestIdleCallback(laad, { timeout: 1500 }); else setTimeout(laad, 200);
    });
    kijker.observe(el.querySelector(".hk-beeld") || el);
  }
  if (document.readyState === "complete") wacht(); else window.addEventListener("load", wacht);
})();
