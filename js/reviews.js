/* Het Google-cijfer van iWrap, live. /api/reviews is een doorgeefluik in vercel.json naar de API van
   iwrap.nl, die de stand van Google heeft. Zo haalt de browser van een bezoeker niets op bij een andere
   site. Lukt het niet, of klopt het antwoord niet, dan blijft de stand van de laatste build staan. */
(function () {
  "use strict";
  var SLEUTEL = "iwrap-reviews", HALFUUR = 1800000;

  function goed(d) {
    return !!d && Number.isInteger(d.aantal) && d.aantal > 0 && /^[1-5](,\d)?$/.test(d.score_tekst);
  }
  function zet(d) {
    window.iwrapReviews = d;
    document.querySelectorAll("[data-rv]").forEach(function (v) {
      v.textContent = v.getAttribute("data-rv") === "score" ? d.score_tekst : String(d.aantal);
    });
  }

  try {
    var b = JSON.parse(sessionStorage.getItem(SLEUTEL));
    if (b && goed(b.d) && Date.now() - b.t < HALFUUR) { zet(b.d); return; }
  } catch (e) {}
  if (!window.fetch) return;
  fetch("/api/reviews").then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (d) {
    if (!goed(d)) return;
    d = { score_tekst: d.score_tekst, aantal: d.aantal };
    try { sessionStorage.setItem(SLEUTEL, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
    zet(d);
  }).catch(function () {});
})();
