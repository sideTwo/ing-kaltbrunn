// Wiederkehrende Bausteine der Seiten. Konzept B „Streiflicht“: dunkle Bühne, Prüflicht-Gelb,
// Abschnitte mit Marke 01, 02 …, Fotos als „Anlage n“ mit Prüflampe und Befund-Markierungen.

import { BETRIEB, STAND, STIMMEN, LEISTUNGEN, esc, HOERER, WHATSAPP, PFEIL, anlage } from "./helfer.mjs";

export const kurz = (text) => `<p class="kurz"><span class="kurz__marke">Kurz gesagt</span> ${text}</p>`;

// Trennlinie aus Streifen, wie das gespiegelte Licht im Lack
export const massstab = (klasse = "") => `<div class="streifen ${klasse}" aria-hidden="true"></div>`;

const nummer = (nr) => String(parseInt(nr, 10)).padStart(2, "0");
export const marke = (nr, titel, notiz = "") => `<p class="marke"><span class="marke__nr">${nummer(nr)}</span><span class="marke__titel">${titel}</span>${notiz ? `<span class="marke__notiz">${notiz}</span>` : ""}</p>`;

export const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;

// Abschnitt: Marke (Nummer, Titel, Notiz) über dem Inhalt
export function abschnitt({ id = "", nr, rand, notiz = "", inhalt, klasse = "" }) {
  return `<section class="abschnitt ${klasse}"${id ? ` id="${id}"` : ""}>
  <div class="rahmen">
    ${marke(nr, rand, notiz)}
    <div class="abschnitt__inhalt">
${inhalt}
    </div>
  </div>
</section>`;
}

export const knoepfe = (zusatz = "") => `<div class="knoepfe">
  <a class="knopf" href="${BETRIEB.telefonLink}">${HOERER}<span>${BETRIEB.telefon} anrufen</span></a>
  <a class="knopf knopf--rand" href="${BETRIEB.whatsapp}">${WHATSAPP}<span>WhatsApp schreiben</span></a>${zusatz}
</div>`;

// Foto aus einem echten Gutachten als „Anlage n“. Mit der Maus wird es zur Prüflampe und zeigt die Befunde,
// Klick öffnet groß. Die Markierungen sind Zusatz fürs Auge; der Text steht in alt und Bildunterschrift.
export function figurAnlage(s, name, o = {}) {
  const a = anlage(name);
  const alt = `${a.wagen}: ${a.titel}, Aufnahme aus einem Gutachten, ${a.monat}`;
  const punkte = a.punkte.map(([x, y, t], i) => `<i${x > 58 ? ' class="links"' : ""} style="--px:${x}%;--py:${y}%"><b>${i + 1}</b><em>${t}</em></i>`).join("");
  return `<figure class="anlage${o.mitText ? " anlage--text" : ""} ${o.klasse || ""}">
  <button class="anlage__bild" type="button" data-gross="${s.gross(name)}" data-text="${esc(`Anlage ${a.nr} · ${a.wagen} · ${a.titel} · ${a.monat}`)}" aria-label="Anlage ${a.nr} groß ansehen">
    ${s.bild(name, { alt, sizes: o.sizes || "(min-width: 1000px) 50vw, 100vw", prio: o.prio })}
    <span class="prueflicht" aria-hidden="true"></span>
    ${punkte ? `<span class="befunde" aria-hidden="true">${punkte}</span>` : ""}
  </button>
  <figcaption><span class="anlage__nr">Anlage ${a.nr}</span> <strong>${a.wagen}</strong> · ${a.titel} · ${a.monat}${o.mitText ? `<span class="anlage__text">${a.text}</span>` : ""}${a.punkte.length ? `<ol class="legende">${a.punkte.map((p, i) => `<li><b>${i + 1}</b> ${p[2]}</li>`).join("")}</ol>` : ""}</figcaption>
</figure>`;
}

// Ansprechpartner: Passbild, Name, Abschluss, Sitz, Erreichbarkeit
export function ansprechpartner(s) {
  return `<div class="person-karte" role="group" aria-label="Ihr Ansprechpartner">
  <img src="${s.u("bilder/nurettin-sogukcesme-256.webp")}" width="256" height="256" alt="Nurettin Sogukcesme, Kfz-Sachverständiger">
  <p class="person-karte__name"><strong>${BETRIEB.inhaber}</strong><span>${BETRIEB.abschluss} · freier Kfz-Sachverständiger</span></p>
  <dl>
    <div><dt>Sitz</dt><dd>${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}</dd></div>
    <div><dt>Erreichbar</dt><dd>${BETRIEB.zeiten} · <a href="${BETRIEB.telefonLink}">${BETRIEB.telefon}</a></dd></div>
    <div><dt>Auftraggeber</dt><dd>Sie. Nie eine Versicherung.</dd></div>
  </dl>
</div>`;
}

export function tabelle({ kopf, zeilen, titel = "", klasse = "" }) {
  return `<div class="tabelle-rahmen ${klasse}"><table class="tabelle">
  ${titel ? `<caption>${titel}</caption>` : ""}
  <thead><tr>${kopf.map((k) => `<th scope="col">${k}</th>`).join("")}</tr></thead>
  <tbody>${zeilen.map((z) => `<tr>${z.map((zelle, i) => i === 0 ? `<th scope="row">${zelle}</th>` : `<td>${zelle}</td>`).join("")}</tr>`).join("\n  ")}</tbody>
</table></div>`;
}

// Fragen als aufklappbare Liste – Antworten stehen im HTML (für Suchmaschinen und KI lesbar)
export const fragenListe = (liste) => `<div class="fragen">
${liste.map((f) => `  <details class="frage"><summary>${f.frage}</summary><div class="frage__antwort">${f.antwort}</div></details>`).join("\n")}
</div>`;

export const fragenSchema = (liste) => ({
  "@type": "FAQPage",
  mainEntity: liste.map((f) => ({ "@type": "Question", name: f.frage.replace(/<[^>]+>/g, ""), acceptedAnswer: { "@type": "Answer", text: f.antwort.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() } })),
});

export function stimmen(anzahl = 3, start = 0) {
  const liste = STIMMEN.slice(start, start + anzahl);
  const b = BETRIEB.bewertung;
  return `<div class="stimmen">
  <p class="stimmen__wert"><span class="sterne" aria-hidden="true">★★★★★</span> <strong>${b.schnitt} von 5</strong> bei ${b.anzahl} Google-Bewertungen <small>Stand ${b.stand}</small></p>
  <div class="stimmen__liste">
${liste.map((x) => `    <blockquote class="stimme"><p>„${x.text}“</p><footer>${x.name} · Google-Bewertung</footer></blockquote>`).join("\n")}
  </div>
  <p class="stimmen__mehr"><a class="link" href="${BETRIEB.google}" rel="noopener">Alle Bewertungen auf Google ansehen ${PFEIL}</a></p>
</div>`;
}

export function brotkrumen(s, kette) {
  const teile = [["", "Startseite"], ...kette];
  return `<nav class="brotkrumen rahmen" aria-label="Sie sind hier"><ol>${teile.map(([p, n], i) => i === teile.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${s.u(p)}">${n}</a></li>`).join("")}</ol></nav>`;
}

// Seitenkopf für Unterseiten
export function seitenkopf(s, { kette, eyebrow: e, h1, lead, kurzText, bild }) {
  return `${brotkrumen(s, kette)}
<header class="seitenkopf rahmen${bild ? " seitenkopf--bild" : ""}">
  <div class="seitenkopf__text">
    ${eyebrow(e)}
    <h1>${h1}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
    ${kurzText ? kurz(kurzText) : ""}
    <p class="verantwortlich">Verantwortlich: ${BETRIEB.inhaber}, ${BETRIEB.abschluss} · Stand ${STAND.text}</p>
  </div>
  ${bild ? `<div class="seitenkopf__bild">${figurAnlage(s, bild, { prio: true, sizes: "(min-width: 1000px) 40vw, 100vw" })}</div>` : ""}
</header>
${massstab()}`;
}

export function schluss(s, { titel = "Unfall gehabt? Rufen Sie an.", text = `Die Erstanfrage ist kostenlos. Sie sprechen direkt mit mir, nicht mit einem Callcenter. ${BETRIEB.zeitenLang}.` } = {}) {
  return `<section class="schluss">
  <div class="rahmen schluss__innen">
    <h2>${titel}</h2>
    <p>${text}</p>
    ${knoepfe(`\n  <a class="knopf knopf--rand knopf--hell" href="${s.u("kontakt/")}"><span>Anfrage schreiben</span></a>`)}
  </div>
</section>`;
}

export function weitereLeistungen(s, ohne) {
  return `<ul class="querverweise">${LEISTUNGEN.filter((l) => l.slug !== ohne).map((l) => `<li><a href="${s.u(`leistungen/${l.slug}/`)}">${l.name} ${PFEIL}</a></li>`).join("")}</ul>`;
}

// Liste der Leistungen als nummerierte Zeilen (1.1 … 1.6)
export function leistungsZeilen(s, nrBasis = "1") {
  return `<ol class="zeilen">
${LEISTUNGEN.map((l, i) => `  <li><a class="zeile" href="${s.u(`leistungen/${l.slug}/`)}">
    <span class="zeile__nr">${nrBasis}.${i + 1}</span>
    <span class="zeile__titel">${l.name}</span>
    <span class="zeile__text">${l.kurz}</span>
    <span class="zeile__pfeil">${PFEIL}</span>
  </a></li>`).join("\n")}
</ol>`;
}

export function formular(s) {
  return `<form class="st-form formular" action="${s.u("kontakt.php")}" method="post" novalidate>
  <div class="formular__reihe">
    <label>Name<input name="name" autocomplete="name" required></label>
    <label>Telefon<input name="telefon" type="tel" autocomplete="tel" inputmode="tel"></label>
  </div>
  <div class="formular__reihe">
    <label>E-Mail<input name="email" type="email" autocomplete="email"></label>
    <label>Fahrzeug <small>(optional)</small><input name="fahrzeug" placeholder="z. B. VW Golf, 2019"></label>
  </div>
  <label>Worum geht es?
    <select name="betreff">
      <option>Unfallgutachten (unverschuldet)</option>
      <option>Unfall, Schuld unklar oder selbst verursacht</option>
      <option>Wertgutachten</option>
      <option>Gutachten prüfen / Gegengutachten</option>
      <option>Nutzfahrzeug oder Fuhrpark</option>
      <option>Wohnmobil oder Wohnwagen</option>
      <option>Karosserievermessung / technische Frage</option>
      <option>Etwas anderes</option>
    </select>
  </label>
  <label>Ihre Nachricht<textarea name="nachricht" rows="5" required placeholder="Was ist passiert? Wo steht das Fahrzeug?"></textarea></label>
  <label class="st-form__check"><input type="checkbox" name="datenschutz" required><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden (<a href="${s.u("datenschutz/")}">Datenschutz</a>).</span></label>
  <p class="honig" aria-hidden="true"><label>Webseite<input name="webseite" tabindex="-1" autocomplete="off"></label></p>
  <input type="hidden" name="ts" value="0">
  <p class="formular__hinweis">Bitte Telefon oder E-Mail angeben, damit ich Sie erreiche.</p>
  <button class="knopf" type="submit"><span>Anfrage senden</span></button>
  <p class="st-form__status" role="status" hidden></p>
</form>`;
}

// Lageskizze: Heppenheim in der Mitte, Kreise 10/20/30 km Luftlinie. 1 km = 9 Einheiten.
// Lage der Orte aus Koordinaten (gerundet) – eine Skizze, keine Karte.
const ORTE = [
  ["Bensheim", 49.681, 8.618], ["Zwingenberg", 49.723, 8.611], ["Lorsch", 49.653, 8.568], ["Bürstadt", 49.643, 8.454],
  ["Lampertheim", 49.597, 8.471], ["Viernheim", 49.540, 8.578], ["Weinheim", 49.549, 8.665], ["Mannheim", 49.487, 8.466],
  ["Worms", 49.632, 8.359], ["Darmstadt", 49.873, 8.651], ["Heidelberg", 49.398, 8.672], ["Lindenfels", 49.684, 8.781],
  ["Fürth (Odw.)", 49.650, 8.783], ["Biblis", 49.691, 8.457],
];
export function lageskizze() {
  const H = [49.641, 8.638];
  const xy = (lat, lon) => [Math.round((lon - H[1]) * 72.2 * 9), Math.round(-(lat - H[0]) * 111.2 * 9)];
  const orte = ORTE.map(([n, lat, lon]) => {
    const [x, y] = xy(lat, lon);
    const links = x < -30;
    return `<g class="ort"><circle cx="${x}" cy="${y}" r="5"/><text x="${x + (links ? -10 : 10)}" y="${y + 7}" text-anchor="${links ? "end" : "start"}">${n}</text></g>`;
  }).join("");
  return `<figure class="skizze">
  <svg viewBox="-300 -300 600 600" role="img" aria-labelledby="skizze-titel">
    <title id="skizze-titel">Lageskizze: Heppenheim und Orte in der Umgebung, Kreise im Abstand von 10, 20 und 30 Kilometern</title>
    <g class="skizze__kreise">${[90, 180, 270].map((r, i) => `<circle r="${r}"/><text x="${Math.round(r * 0.707) + 4}" y="${-Math.round(r * 0.707) - 4}">${(i + 1) * 10} km</text>`).join("")}</g>
    <path class="skizze__kreuz" d="M-300 0H300M0 -300V300"/>
    ${orte}
    <g class="ort ort--mitte"><rect x="-8" y="-8" width="16" height="16"/><text x="0" y="36" text-anchor="middle">Heppenheim</text></g>
    <g class="skizze__mass"><path d="M-280 280h90M-280 274v12M-235 277v6M-190 274v12"/><text x="-280" y="268">0</text><text x="-190" y="268" text-anchor="middle">10 km</text></g>
    <text class="skizze__nord" x="270" y="-270" text-anchor="middle">N ↑</text>
  </svg>
  <figcaption>Lageskizze. Kreise: 10, 20 und 30 km Luftlinie um Heppenheim.</figcaption>
</figure>`;
}
