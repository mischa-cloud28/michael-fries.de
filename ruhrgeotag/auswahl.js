// Auswahl der sechzehn Beispielrechnungen auf michael-fries.de/ruhrgeotag/ (zwölf aus der BA, vier zusätzlich)
// Die Zahlen stehen in beispiele.js (BEISPIELE), erzeugt von werkzeuge/beispiele_uebernehmen.py.
// Die Adresse merkt sich die Auswahl, z. B. ruhrgeotag/#schluff_gw-lang.

(function () {
  "use strict";

  const BOEDEN = {
    "sand": ["Sand", "Mitteldichter Sand bis 25 m Tiefe: φ′ = 30°, c′ = 0, mittlerer Bettungsmodul 20 MN/m³."],
    "schluff": ["Schluff", "Schluff bis 25 m Tiefe: φ′ = 22,5°, c′ = 20 kN/m², mittlerer Bettungsmodul 6 MN/m³."],
    "sand-schluff": ["Sand über Schluff", "Sand von 0 bis 5 m, darunter Schluff."],
    "schluff-sand": ["Schluff über Sand", "Schluff von 0 bis 5 m, darunter Sand."],
  };
  const WASSER = {
    "trocken": ["ohne Grundwasser", "Kein Grundwasser, die Wand ist 15 m lang und bindet im Endaushub 4 m ein."],
    "gw": ["Grundwasser, Wand 15 m", "Grundwasser außen 3 m unter Gelände, in der Baugrube auf 11,5 m abgesenkt. Die Wand ist 15 m lang und bindet im Endaushub 4 m ein."],
    "gw-lang": ["Grundwasser, Wand 19 m", "Grundwasser außen 3 m unter Gelände, in der Baugrube auf 11,5 m abgesenkt. Die Wand ist auf 19 m verlängert und bindet im Endaushub 8 m ein."],
    "gw-tief": ["Grundwasser 7 m, Wand 19 m", "Grundwasser außen 7 m unter Gelände, in der Baugrube auf 11,5 m abgesenkt. Die Wand ist 19 m lang und bindet im Endaushub 8 m ein. Zusätzliche Rechnung, sie steht nicht in der Bachelorarbeit."],
  };
  const BESONDERES = {
    "sand_trocken": "Das ist das Beispiel vom Poster.",
    "schluff_trocken": "Der Wandkopf bewegt sich in allen gestützten Bauphasen zum Erdreich.",
    "sand-schluff_trocken": "Der obere Anker trägt fast doppelt so viel wie der untere.",
    "schluff_gw": "Als einziger Boden rechnet der Schluff mit dieser Wand bis zum Endaushub durch.",
    "sand_gw-tief": "Gegenüber Grundwasser 3 m unter Gelände sinkt die größte Verschiebung im Endaushub von 83,5 auf 30,8 mm.",
    "schluff-sand_gw-tief": "Nach dem Vorspannen des oberen Ankers bewegt sich der Wandkopf 22 mm zum Erdreich. Das Programm setzt die Erdseite als Einwirkung ohne Widerstand an, der Wert ist deshalb eher zu groß.",
  };
  const PHASEN = ["Einbringen der Spundwand", "Aushub auf 2 m", "Anker 1 einbauen und vorspannen",
    "Aushub auf 4 m", "Aushub auf 6 m", "Anker 2 einbauen und vorspannen", "Aushub auf 8 m",
    "Aushub auf 9 m", "Aushub auf 10 m", "Endaushub auf 11 m"];
  const HINWEIS_BH_EPH = 0.64;   // Hinweiswert des Programms (EAB, EB 102 Abs. 10)
  const M_PL = 300;              // plastisches Moment der Spundwand in kNm/m

  const form = document.getElementById("auswahl");
  const video = document.getElementById("video");
  const $ = (id) => document.getElementById(id);

  // Zahl deutsch mit echtem Minuszeichen: 11,6 und −5,2
  function zahl(x, stellen = 1) {
    return x.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen })
      .replace("-", "−");
  }

  function element(tag, klasse, text) {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // Einteilung der Achse: runde Schritte, Null immer dabei
  function achse(min, max) {
    const roh = (max - min) / 5;
    const groesse = Math.pow(10, Math.floor(Math.log10(roh)));
    const n = roh / groesse;
    const schritt = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * groesse;
    return { unten: Math.floor(min / schritt) * schritt, oben: Math.ceil(max / schritt) * schritt, schritt };
  }

  // Gleiche Achse für alle vier Böden einer Grundwasser-Variante, damit sich die Böden vergleichen lassen
  function bereich(wasser) {
    let min = 0, max = 0;
    for (const [fall, d] of Object.entries(BEISPIELE)) {
      if (!fall.endsWith("_" + wasser)) continue;
      min = Math.min(min, ...d.w_max);
      max = Math.max(max, ...d.w_max);
    }
    return achse(min, max);
  }

  function zeichneDiagramm(d, wasser) {
    const { unten, oben, schritt } = bereich(wasser);
    const y = (w) => ((oben - w) / (oben - unten)) * 100;   // Abstand von oben in %
    const box = $("diagramm");
    box.replaceChildren();

    const flaeche = element("div", "flaeche");
    for (let w = unten; w <= oben + 1e-9; w += schritt) {
      const linie = element("div", w === 0 ? "gitter null" : "gitter");
      linie.style.top = y(w) + "%";
      linie.append(element("span", "", zahl(w, 0)));
      flaeche.append(linie);
    }

    const saeulen = element("div", "saeulen");
    const ablesen = $("ablesen");
    PHASEN.forEach((schrittText, i) => {
      const s = element("div", "saeule");
      s.tabIndex = 0;
      const w = d.w_max[i];
      let info;
      if (w === undefined) {
        s.classList.add("abbruch");
        s.append(element("span", "kreuz", "×"));
        info = `Phase ${i + 1}, ${schrittText}: kein Gleichgewicht, Abbruch`;
      } else {
        const balken = element("div", w >= 0 ? "balken plus" : "balken minus");
        balken.style.top = y(Math.max(w, 0)) + "%";
        balken.style.height = (Math.abs(w) / (oben - unten)) * 100 + "%";
        s.append(balken);
        info = `Phase ${i + 1}, ${schrittText}: ${zahl(w)} mm`;
        if (i === d.w_max.length - 1) {     // nur die letzte gerechnete Phase beschriften
          const wert = element("span", "wert", zahl(w));
          wert.style.top = y(w) + "%";
          if (w < 0) wert.classList.add("unter");
          s.append(wert);
        }
      }
      s.setAttribute("aria-label", info);
      const zeigen = () => { ablesen.textContent = info; };
      s.addEventListener("mouseenter", zeigen);
      s.addEventListener("focus", zeigen);
      s.addEventListener("click", zeigen);
      saeulen.append(s);
    });
    flaeche.append(saeulen);
    box.append(flaeche);

    const xachse = element("div", "xachse");
    PHASEN.forEach((_, i) => xachse.append(element("span", "", String(i + 1))));
    box.append(xachse, element("p", "xtitel", "Bauphase"));
    ablesen.textContent = "Auf eine Säule zeigen oder tippen, dann steht hier der Wert.";
  }

  function zeichneTabelle(d) {
    const t = $("tabelle");
    t.replaceChildren();
    const kopf = t.createTHead().insertRow();
    for (const s of ["Phase", "Bauschritt", "größte Verschiebung in mm"]) kopf.append(element("th", "", s));
    const koerper = t.createTBody();
    PHASEN.forEach((schrittText, i) => {
      const r = koerper.insertRow();
      r.insertCell().textContent = String(i + 1);
      r.insertCell().textContent = schrittText;
      r.insertCell().textContent = d.w_max[i] === undefined ? "Abbruch" : zahl(d.w_max[i]);
    });
  }

  function wert(titel, haupt, unter) {
    const box = element("div");
    const dt = element("dt");
    dt.innerHTML = titel;
    const dd = element("dd");
    dd.append(element("strong", "", haupt), element("span", "", unter));
    box.append(dt, dd);
    return box;
  }

  function zeigeFall(boden, wasser) {
    const fall = boden + "_" + wasser;
    const d = BEISPIELE[fall];
    if (!d) return;

    $("fall-titel").textContent = `${BOEDEN[boden][0]}, ${WASSER[wasser][0]}`;
    $("fall-text").textContent = [BOEDEN[boden][1], WASSER[wasser][1], BESONDERES[fall] || ""].join(" ").trim();

    const hinweise = [];
    if (d.abbruch) hinweise.push(`Abbruch in Phase ${d.abbruch}: Unter der Sohle bleibt kein Bodenauflager. Das Video endet mit Phase ${d.phase}.`);
    if (d.bh_eph > HINWEIS_BH_EPH) hinweise.push(`Hinweis des Programms: B<sub>h</sub>/E<sub>ph</sub> = ${zahl(d.bh_eph, 2)} liegt über ${zahl(HINWEIS_BH_EPH, 2)}.`);
    if (Math.max(d.m_feld, -d.m_stuetz) > M_PL) hinweise.push(`Hinweis des Programms: Das Moment liegt über dem plastischen Moment der Spundwand von ${M_PL} kNm/m.`);
    const liste = $("fall-hinweise");
    liste.replaceChildren(...hinweise.map((h) => {   // eigene Texte, daher innerHTML für die Indizes
      const li = element("li");
      li.innerHTML = h;
      return li;
    }));

    $("werte-titel").textContent = d.abbruch
      ? `Phase ${d.phase}, die letzte gerechnete Phase`
      : `Endaushub, Phase ${d.phase}`;
    const w_end = d.w_max[d.w_max.length - 1];
    $("werte").replaceChildren(
      wert("Größte Verschiebung in mm", zahl(w_end), `am Wandkopf ${zahl(d.w_kopf)} mm`),
      wert("Moment in kNm/m", `${zahl(d.m_feld)}\u00a0/\u00a0${zahl(d.m_stuetz)}`, "größtes / kleinstes"),
      wert("Ankerkräfte A<sub>h</sub> in kN/m", `${zahl(d.anker[0], 0)}\u00a0/\u00a0${zahl(d.anker[1], 0)}`,
        `oben / unten, vorgespannt mit ${d.vorspannung[0]} / ${d.vorspannung[1]} kN/m`),
      wert("Ausnutzung B<sub>h</sub>/E<sub>ph</sub>", zahl(d.bh_eph, 2), `Hinweiswert ${zahl(HINWEIS_BH_EPH, 2)}`),
    );

    zeichneDiagramm(d, wasser);
    zeichneTabelle(d);
  }

  // Video wechseln, dabei an derselben Stelle (Bauphase) weiterlaufen
  function zeigeVideo(fall) {
    const neu = "videos/" + fall + ".mp4";
    if (video.getAttribute("src") === neu) return;
    const zeit = video.currentTime;
    const lief = !video.paused;
    video.poster = "videos/" + fall + ".jpg";
    video.src = neu;
    video.addEventListener("loadedmetadata", function weiter() {
      video.removeEventListener("loadedmetadata", weiter);
      if (zeit > 0) video.currentTime = Math.min(zeit, video.duration - 0.2);
      if (lief) video.play().catch(() => {});
    });
  }

  function auswahl() {
    const boden = form.elements.boden.value;
    const wasser = form.elements.wasser.value;
    return { boden, wasser, fall: boden + "_" + wasser };
  }

  function aktualisieren() {
    const { boden, wasser, fall } = auswahl();
    zeigeFall(boden, wasser);
    zeigeVideo(fall);
    history.replaceState(null, "", "#" + fall);
  }

  // Auswahl aus der Adresse übernehmen, z. B. #schluff_gw-lang
  function ausAdresse() {
    const [boden, wasser] = decodeURIComponent(location.hash.slice(1)).split("_");
    if (!BEISPIELE[boden + "_" + wasser]) return false;
    form.elements.boden.value = boden;
    form.elements.wasser.value = wasser;
    return true;
  }

  form.addEventListener("change", aktualisieren);
  window.addEventListener("hashchange", () => { if (ausAdresse()) aktualisieren(); });

  if (ausAdresse()) {
    const { fall } = auswahl();
    video.poster = "videos/" + fall + ".jpg";
    video.src = "videos/" + fall + ".mp4";
  }
  const { boden, wasser } = auswahl();
  zeigeFall(boden, wasser);
})();
