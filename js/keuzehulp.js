/* De keuzehulp (/keuzehulp): vier vragen, één uitkomst. Het reviewcijfer van de laatste build staat
   als data-attribuut op #kh; js/reviews.js zet de live stand in window.iwrapReviews. */
(function () {
  "use strict";

  // De knop naar iWrap. Nu komt de klant op de contactpagina van iwrap.nl; na de
  // overstap naar de nieuwe site stuurt iwrap.nl deze link (aan de utm-codes
  // herkend) door naar het offerteformulier, en een VvE naar de pagina voor
  // VvE's. Wat de klant zag (klacht) gaat mee, zodat dat in de aanvraag staat.
  var OFFERTE = "https://iwrap.nl/contact/?utm_source=kozijnwrap.nl&utm_medium=keuzehulp&utm_campaign=";

  var STAPPEN = {
    materiaal: {
      vraag: "Waarvan is je kozijn gemaakt?",
      hint: "Kunststof voelt glad en licht aan, aluminium hard en koud. Twijfel je? Kies dan &lsquo;weet ik niet&rsquo; — dan lopen we gewoon door.",
      opties: [
        { label: "Kunststof", sub: "de meest voorkomende soort bij woningen van na 1980", next: "sluiting" },
        { label: "Aluminium", sub: "vaak bij nieuwbouw, bedrijfspanden en schuifpuien", uitkomst: "aluminium" },
        { label: "Hout", sub: "geschilderd, met zichtbare houtnerf in het profiel zelf", uitkomst: "hout" },
        { label: "Weet ik niet", sub: "geen probleem, we gaan verder met de volgende vraag", next: "sluiting" }
      ]
    },
    sluiting: {
      vraag: "Sluit het raam of de deur nog goed?",
      hint: "Dit is de belangrijkste vraag van de vier. Tocht of klemmen wijst op het profiel of het hang- en sluitwerk — en dat los je niet op met een nieuwe toplaag.",
      opties: [
        { label: "Ja, het sluit prima", sub: "geen tocht, klemt niet, geen zichtbare kieren", next: "schade" },
        { label: "Nee, het tocht of klemt", sub: "of er zitten kieren, of het raam sluit niet meer goed aan", uitkomst: "vervangen" }
      ]
    },
    schade: {
      vraag: "Wat zie je aan het kozijn?",
      hint: "Kijk vooral naar de hoeken, de randen en de zonkant — daar begint het altijd.",
      opties: [
        { label: "De kleur is vervaagd, dof of vergeeld", sub: "vaak duidelijk verschil tussen de zon- en de schaduwkant", next: "omvang", klacht: "verweerd" },
        { label: "De folie laat los of bladdert", sub: "meestal het eerst op hoeken en profielranden", next: "omvang", klacht: "laat-los" },
        { label: "Krassen of stootschade in de toplaag", sub: "het profiel eronder is nog heel", next: "omvang", klacht: "scheuren" },
        { label: "Niets, het ziet er nog goed uit", sub: "ik wil puur een andere kleur of uitstraling", uitkomst: "wrappen" }
      ]
    },
    omvang: {
      vraag: "Om hoeveel gaat het?",
      hint: "Dit bepaalt niet óf het kan, maar wel wat het gaat kosten.",
      opties: [
        { label: "Een paar dorpels of losse delen", sub: "bijvoorbeeld alleen de onderdorpels aan de zonkant", uitkomst: "herstel", omvang: "klein" },
        { label: "Een paar kozijnen", sub: "de kozijnen aan één gevel of verdieping", uitkomst: "herstel", omvang: "middel" },
        { label: "De hele woning", sub: "alle kozijnen in één keer", uitkomst: "herstel", omvang: "groot" },
        { label: "Meerdere panden", sub: "een VvE, een complex of een woningcorporatie", uitkomst: "herstel", omvang: "zakelijk" }
      ]
    }
  };

  var PRIJS = {
    klein:    "Een kleine klus, en dat is precies het soort opdracht dat er bij een specialist prima tussen past.",
    middel:   "Hiervoor is op afstand geen zinnig bedrag te noemen.",
    groot:    "Hiervoor is op afstand geen zinnig bedrag te noemen.",
    zakelijk: "Hiervoor is op afstand geen zinnig bedrag te noemen."
  };

  var UITKOMSTEN = {
    herstel: {
      type: "go",
      verdict: "Folieherstel",
      titel: "Je kozijn is nog goed — alleen de toplaag is versleten",
      tekst: "Het profiel sluit nog goed en is technisch in orde. Wat je ziet is de folie: die veroudert door zon en weer, terwijl het kozijn eronder nog decennia meegaat. Die laag vervangen is een fractie van de kosten van een nieuw kozijn, en het is in een of twee dagen gebeurd. Het kozijn blijft daarbij in de gevel zitten en het glas erin, dus er wordt niets uitgebroken en er komt geen stucadoor of schilder aan te pas.",
      cta: "Offerte aanvragen bij iWrap",
      ctaHref: OFFERTE + "herstel",
      ctaHint: "Je kunt bij de aanvraag meteen foto&rsquo;s meesturen, dan weet je snel waar je aan toe bent.",
      tweede: { label: "Lees eerst hoe herstel werkt", href: "/kozijnherstel" }
    },
    wrappen: {
      type: "stop",
      verdict: "Kozijnwrappen",
      titel: "Dit is een stijlkeuze, geen herstelvraag",
      tekst: "Er is niets mis met je kozijn — je wilt een andere kleur of uitstraling. Dat heet wrappen, en dat is ander werk dan herstel. <b>Wij voeren wrappen zelf niet uit</b>, dus we sturen je liever eerlijk door dan dat we doen alsof. Op de wrappen-pagina staat waar je op moet letten bij het kiezen van een partij.",
      cta: "Waar je op moet letten bij wrappen",
      ctaHref: "/kozijnwrappen",
      tweede: { label: "Kozijnen laten wrappen", href: "/blog/kozijnen-laten-wrappen" }
    },
    vervangen: {
      type: "stop",
      verdict: "Vervangen",
      titel: "Hier lost nieuwe folie je probleem niet mee op",
      tekst: "Tocht, klemmen of kieren betekent dat het probleem in het profiel zelf zit, of in het hang- en sluitwerk. Een nieuwe toplaag maakt het kozijn mooier, maar verandert daar niets aan — en dan heb je over twee jaar hetzelfde probleem plus de kosten van het foliewerk. Hiervoor moet je bij een kozijnleverancier zijn.",
      prijs: "Let bij het vergelijken van offertes op wat er níet in staat: een vervangingsofferte dekt meestal het kozijn met glas en montage, terwijl stucwerk aan de dagkanten, schilderwerk binnen, vensterbanken en de afvoer van het oude kozijn er nog bij komen.",
      tweede: { label: "Lees de volledige afweging", href: "/blog/kozijn-vervangen-of-herstellen" }
    },
    hout: {
      type: "stop",
      verdict: "Houten kozijn",
      titel: "Houten kozijnen worden geschilderd, niet gefolied",
      tekst: "Folie hoort op kunststof en aluminium. Een houten kozijn heeft schilderwerk nodig, en bij houtrot eerst houtherstel. Een schilder of houtrotspecialist is hier het juiste adres.",
      tweede: { label: "Terug naar het overzicht", href: "/" }
    },
    aluminium: {
      type: "stop",
      verdict: "Aluminium kozijn",
      titel: "Bij aluminium gaat het om de coating, niet om folie",
      tekst: "Aluminium kozijnen hebben een gemoffelde fabriekscoating in plaats van een folielaag. Verweert die, dan is spuiten of wrappen de route — niet folieherstel. <b>Wij werken uitsluitend met kunststof kozijnen</b>, dus hiervoor kunnen we je niet helpen.",
      cta: "Lees meer over wrappen op aluminium",
      ctaHref: "/kozijnwrappen",
      tweede: { label: "Terug naar het overzicht", href: "/" }
    }
  };

  var VOLGORDE = ["materiaal", "sluiting", "schade", "omvang"];

  // Hetzelfde label als overal op de site: mint voor herstel, de rest neutraal (UITKOMST in build.py).
  var LABEL = {
    herstel: ["herstel", "i-herstel"], wrappen: ["kleur", "i-kleur"], vervangen: ["vervangen", "i-vervangen"],
    hout: ["schilder", "i-schilder"], aluminium: ["kleur", "i-kleur"]
  };

  var elVraag = document.getElementById("kh-vraag");
  var elUit = document.getElementById("kh-uitkomst");
  var elTitel = document.getElementById("kh-titel");
  var elHint = document.getElementById("kh-hint");
  var elOpties = document.getElementById("kh-opties");
  var elTeller = document.getElementById("kh-teller");
  var elBalk = document.getElementById("kh-balk");
  var elTerug = document.getElementById("kh-terug");

  var pad = [];
  var klacht = "";   // wat de klant zag, gaat mee naar de aanvraag op iwrap.nl

  function toonVraag(id, verplaatsFocus) {
    var stap = STAPPEN[id];
    var nr = VOLGORDE.indexOf(id) + 1;

    elTeller.textContent = "Vraag " + nr + " van " + VOLGORDE.length;
    elBalk.style.width = (nr / VOLGORDE.length) * 100 + "%";
    elTitel.textContent = stap.vraag;
    elHint.innerHTML = stap.hint;
    elOpties.innerHTML = "";

    stap.opties.forEach(function (opt) {
      var li = document.createElement("li");
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "kh-opt";
      knop.innerHTML = '<span class="kh-mark" aria-hidden="true"></span><span><b>' +
        opt.label + "</b><small>" + opt.sub + "</small></span>";
      knop.addEventListener("click", function () {
        pad.push(id);
        if (opt.klacht) klacht = opt.klacht;
        if (opt.uitkomst) toonUitkomst(opt.uitkomst, opt.omvang);
        else toonVraag(opt.next, true);
      });
      li.appendChild(knop);
      elOpties.appendChild(li);
    });

    elTerug.hidden = pad.length === 0;
    elUit.hidden = true;
    elVraag.hidden = false;
    if (verplaatsFocus) elTitel.focus();
  }

  function toonUitkomst(naam, omvang) {
    var u = UITKOMSTEN[naam];
    var lb = LABEL[naam];
    var html = '<div class="kh-result ' + u.type + '">' +
      '<span class="uit uit-' + lb[0] + ' kh-verdict"><svg class="icoon klein" aria-hidden="true"><use href="#' + lb[1] + '"/></svg>' + u.verdict + "</span>" +
      "<h2 tabindex=\"-1\" id=\"kh-uitkomst-titel\">" + u.titel + "</h2>" +
      "<p>" + u.tekst + "</p>";

    var bedrag = (omvang && PRIJS[omvang]) || u.prijs;
    if (bedrag) {
      html += '<div class="kh-prijsblok">' +
        '<span class="kh-prijslabel">Wat kost het?</span>' +
        '<p class="kh-price">' + bedrag + "</p>" +
        '<p class="kh-hint">' + (omvang && omvang !== "klein"
          ? "De prijs hangt af van het type kozijn en het aantal strekkende meters, en dat loopt flink uiteen. Een serieuze prijs vraagt om een offerte op maat. "
          : omvang ? "Afmetingen, bereikbaarheid en de staat van de oude folie bepalen mee. " : "") +
        '<a href="/blog/kozijnherstel-kosten">Wat de prijs bepaalt.</a></p></div>';
    }

    html += '<div class="kh-actions">';
    var href = u.ctaHref, label = u.cta;
    if (naam === "herstel") {
      href = OFFERTE + (omvang === "zakelijk" ? "herstel-zakelijk" : "herstel") + (klacht ? "&klacht=" + klacht : "");
      if (omvang === "zakelijk") label = "Vraag iWrap om een opname";
    }
    // de knop naar iWrap in het mint van iWrap, de andere in de kleur van de site
    if (u.cta) html += '<a class="kh-cta' + (naam === "herstel" ? " iwrap" : "") + '" href="' + href + '">' + label + " →</a>";
    if (u.tweede) html += '<a class="kh-cta ghost" href="' + u.tweede.href + '">' + u.tweede.label + "</a>";
    html += "</div>";

    if (u.ctaHint) html += '<p class="kh-hint" style="margin:14px 0 0;">' + u.ctaHint + "</p>";
    if (naam === "herstel") {
      // Het cijfer van iWrap: live als het al binnen is, anders dat van de laatste build.
      var g = document.getElementById("kh").dataset;
      var rv = window.iwrapReviews || { score_tekst: g.score, aantal: g.aantal };
      html += '<a class="kh-reviews" href="' + g.reviews + '" target="_blank" rel="noopener">' +
        '<span class="kh-sterren" aria-hidden="true">★★★★★</span> <b>' + rv.score_tekst + "</b> uit " + rv.aantal +
        " Google-reviews &middot; in " + g.jaren + " jaar duizenden kozijnen hersteld</a>";
    }
    html += "</div>" +
      '<button class="kh-back" type="button" id="kh-terug-uit">← Vorige vraag</button>' +
      '<p class="kh-restart">Klopt dit niet met wat je ziet? <button type="button" id="kh-opnieuw">Begin opnieuw</button></p>';

    elUit.innerHTML = html;
    elVraag.hidden = true;
    elUit.hidden = false;
    document.getElementById("kh-uitkomst-titel").focus();
    document.getElementById("kh-opnieuw").addEventListener("click", function () { start(true); });
    document.getElementById("kh-terug-uit").addEventListener("click", terug);
  }

  function start(verplaatsFocus) {
    pad = [];
    klacht = "";
    toonVraag("materiaal", verplaatsFocus === true);
  }

  // Wie op de homepage de eerste vraag al beantwoordde, komt hier binnen met ?materiaal=...
  // en gaat meteen door naar vraag twee (of de uitkomst). Met "Vorige vraag" kan hij terug.
  function begin() {
    var keus = (location.search.match(/[?&]materiaal=(\w+)/) || [])[1];
    pad = [];
    if (keus === "kunststof" || keus === "onbekend") { pad.push("materiaal"); toonVraag("sluiting", false); }
    else if (keus === "aluminium" || keus === "hout") { pad.push("materiaal"); toonUitkomst(keus); }
    else start();
  }

  function terug() {
    var vorige = pad.pop();
    if (vorige) toonVraag(vorige, true);
  }
  elTerug.addEventListener("click", terug);

  begin();
})();
