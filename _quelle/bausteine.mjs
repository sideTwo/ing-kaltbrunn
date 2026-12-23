// Wiederkehrende Bausteine der Seiten. Konzept C „Prüfstand“: helle Fläche, weiße Karten, Kaltbrunn-Blau als
// einziger Akzent, Fotos mit Messpunkten und Fadenkreuz, dünne Linien und Ringe als Anzeige.

import { BETRIEB, STAND, STIMMEN, LEISTUNGEN, QUELLEN, esc, knopf, HOERER, WHATSAPP, PFEIL, SCHRAEG, AUGE, LUPE, PAUSE, WEITER, anlage } from "./helfer.mjs";
import { ZEICHNUNG } from "./zeichnungen.mjs";

export const kurz = (text) => `<p class="kurz"><span class="kurz__marke">Kurz gesagt</span> ${text}</p>`;

// Messkante: Teilung wie auf dem Maßstab in den Gutachtenfotos
export const massstab = (klasse = "") => `<div class="rahmen"><div class="messkante ${klasse}" aria-hidden="true"></div></div>`;

const nummer = (nr) => String(parseInt(nr, 10)).padStart(2, "0");
export const marke = (nr, titel, notiz = "") => `<div class="marke"><p class="marke__titel"><span>${nummer(nr)}</span>${titel}</p>${notiz ? `<p class="marke__notiz">${notiz}</p>` : ""}</div>`;

export const titelStrich = (h1) => h1.replace(/Kfz-/g, 'Kfz<span class="bs">-</span>');
export const eyebrow = (text) => `<p class="eyebrow">${text}</p>`;

// Abschnitt als breite Karte: links Marke, Überschrift und Beiwerk (beiseite), rechts der Inhalt. Jede dritte Karte ist dunkel.
// frei: true = Inhalt über die volle Breite ohne Karte (für Abschnitte, die selbst Karten zeigen).
export function abschnitt({ id = "", nr, rand, notiz = "", inhalt, klasse = "", frei = false, beiseite = "" }) {
  if (!frei) {
    const h2 = inhalt.match(/^\s*<h2[\s\S]*?<\/h2>/)?.[0] || "";
    const dunkel = parseInt(nr, 10) % 3 === 0 && !beiseite;
    return `<section class="abschnitt abschnitt--karte ${klasse}"${id ? ` id="${id}"` : ""}>
  <div class="rahmen"><div class="karte abschnitt__raster${dunkel ? " nacht nacht--karte" : ""}">
    <div class="abschnitt__seite">${marke(nr, rand, notiz)}${h2}${beiseite}</div>
    <div class="abschnitt__inhalt">
${inhalt.slice(h2.length)}
    </div>
  </div></div>
</section>`;
  }
  return `<section class="abschnitt abschnitt--frei ${klasse}"${id ? ` id="${id}"` : ""}>
  <div class="rahmen abschnitt__raster">
    ${marke(nr, rand, notiz)}
    <div class="abschnitt__inhalt">
${inhalt}
    </div>
  </div>
</section>`;
}

// Kein Anruf-Knopf hier: Den gibt es genau einmal, oben in der Kopfzeile bzw. am Handy in der Leiste unten.
// WhatsApp steht am Handy auch in der Leiste und wird dort ausgeblendet (.knopf--wa).
export const knoepfe = (anfrage = "") => `<div class="knoepfe">
  ${knopf({ href: BETRIEB.whatsapp, ico: WHATSAPP, art: "knopf--wa", text: "WhatsApp schreiben" })}${anfrage ? "\n  " + knopf({ href: anfrage, art: "knopf--rand", text: "Anfrage schreiben" }) : ""}
</div>`;

const messpunkte = (a) => a.punkte.map(([x, y, t], i) => `<i${x > 58 ? ' class="links"' : ""} style="--px:${x}%;--py:${y}%;--n:${i}"><b>${i + 1}</b><em>${t}</em></i>`).join("");
const altText = (a) => `${a.wagen}: ${a.titel}, Aufnahme aus einem Gutachten, ${a.monat}`;
const bildText = (a) => esc(`Anlage ${a.nr} · ${a.wagen} · ${a.titel} · ${a.monat}`);

// Foto aus einem echten Gutachten als „Anlage n“ mit Messpunkten. Mit der Maus folgt ein Fadenkreuz, Klick öffnet groß.
// Die Punkte sind Zusatz fürs Auge; der Text steht in alt, Bildunterschrift und Legende.
export function figurAnlage(s, name, o = {}) {
  const a = anlage(name);
  const punkte = messpunkte(a);
  return `<figure class="anlage${o.mitText ? " anlage--text" : ""} ${o.klasse || ""}"${o.id ? ` id="${o.id}"` : ""}>
  <button class="anlage__bild" type="button" data-gross="${s.gross(name)}" data-text="${bildText(a)}" aria-label="Anlage ${a.nr} groß ansehen">
    ${s.bild(name, { alt: altText(a), sizes: o.sizes || "(min-width: 1000px) 50vw, 100vw", prio: o.prio })}
    <span class="kreuz" aria-hidden="true"></span>
    ${punkte ? `<span class="befunde" aria-hidden="true">${punkte}</span>` : ""}
  </button>
  <figcaption>
    <p class="anlage__kopf"><strong>${a.wagen}</strong> <sup>Anlage ${a.nr}</sup></p>
    <p class="merkmale"><span>${a.titel}</span><span>${a.monat}</span></p>${o.mitText ? `
    <p class="anlage__text">${a.text}</p>` : ""}${a.punkte.length ? `
    <ol class="legende">${a.punkte.map((p, i) => `<li><b>${i + 1}</b> ${p[2]}</li>`).join("")}</ol>` : ""}
  </figcaption>
</figure>`;
}

/* ---------- Prüfstand (Startseite): Fahrzeugkarte mit Reitern, Akte mit Befunden, Kosten-Ring, Anliegen, Bewertung ---------- */
export function pruefstand(s, faelle) {
  const liste = faelle.map(([bild, reiter]) => ({ ...anlage(bild), reiter }));
  const versteckt = (i) => (i ? " hidden" : "");
  return `<section class="pruefstand rahmen" aria-label="Aufnahmen aus echten Gutachten und Kosten">
  <div class="stand">
  <div class="stand__licht" aria-hidden="true">
${liste.map((a, i) => `    <span data-teil="${i}" style="background-image:url(${s.u(`bilder/${a.bild}-640.webp`)})"${versteckt(i)}></span>`).join("\n")}
  </div>
  <div class="fahrzeug">
    <div class="reiter" role="tablist" aria-label="Fall wählen">
${liste.map((a, i) => `      <button type="button" role="tab" id="reiter-${i}" aria-controls="akte-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${a.reiter}</button>`).join("\n")}
    </div>
    <div class="buehne">
${liste.map((a, i) => `      <div class="blatt" data-teil="${i}" data-gross="${s.gross(a.bild)}" data-text="${bildText(a)}"${versteckt(i)}>
        ${s.bild(a.bild, { alt: altText(a), sizes: "(min-width: 1360px) 830px, (min-width: 1000px) 62vw, 100vw", prio: i === 0 })}
        <span class="kreuz" aria-hidden="true"></span>
        <span class="befunde" aria-hidden="true">${messpunkte(a)}</span>
      </div>`).join("\n")}
      <div class="werkzeuge">
        <button type="button" data-werkzeug="lauf" aria-label="Durchlauf anhalten" aria-pressed="false">${PAUSE}${WEITER}</button>
        <button type="button" data-werkzeug="punkte" aria-label="Messpunkte ausblenden" aria-pressed="false">${AUGE}</button>
        <button type="button" data-werkzeug="gross" aria-label="Aufnahme groß ansehen">${LUPE}</button>
      </div>
    </div>
  </div>
  <div class="karte akte" data-neigen="2">
${liste.map((a, i) => `    <div class="akte__fall" role="tabpanel" id="akte-${i}" aria-labelledby="reiter-${i}" data-teil="${i}"${versteckt(i)}>
      <h2 class="akte__titel">${a.wagen} <sup>Anlage ${a.nr}</sup></h2>
      <p class="merkmale"><span>${a.titel}</span><span>${a.monat}</span></p>
      <ol class="akte__liste">${a.punkte.map((p, n) => `<li><button type="button" class="befund${n === 0 ? " ist-an" : ""}" data-n="${n}"><b>${n + 1}</b><span>${p[2]}</span><i class="befund__linie"></i></button></li>`).join("")}</ol>
      <p class="akte__text">${a.text}</p>
    </div>`).join("\n")}
    <a class="link akte__mehr" href="${s.u("referenzen/")}">Alle sieben Fälle ${PFEIL}</a>
  </div>
  <div class="stand__teilung messkante" aria-hidden="true"></div>
  </div>
  ${kostenRing()}
  ${anliegen(s)}
  ${bewertungsKarte()}
</section>`;
}

const ring = (anteil, mitte, klein) => `<div class="ring" style="--anteil:${anteil}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" pathLength="100"/><circle class="ring__wert" cx="60" cy="60" r="54" pathLength="100"/></svg><p><strong>${mitte}</strong><span>${klein}</span></p></div>`;

// Wer zahlt? Vier Lagen, Ring und Balken zeigen den Anteil der Gegenseite. Rechtslage: QUELLEN in helfer.mjs
const LAGEN = [
  ["100", "Der andere war schuld", "Die Versicherung des Unfallgegners", "Das Gutachten gehört zu Ihrem Schaden, sobald er über einer Bagatelle liegt."],
  ["50", "Schuld geteilt", "Jeder nach seiner Haftungsquote", "Beispiel: Schieben Sie den Regler auf den Anteil des Unfallgegners."],
  ["0", "Ich war schuld", "Meist Ihre Kasko", "Mit Vollkasko beauftragt meist Ihre Versicherung den Gutachter. Eine eigene zweite Einschätzung zahlen Sie in der Regel selbst."],
  ["0", "Kein Unfall, nur der Wert", "Sie als Auftraggeber", "Beim Wertgutachten gibt es keinen Unfallgegner. Den Preis erfahren Sie vorher."],
];
export function kostenRing() {
  const [a, , t, x] = LAGEN[0];
  return `<form class="karte zahlt" aria-labelledby="zahlt-titel">
    <h2 id="zahlt-titel">Wer zahlt das Gutachten?</h2>
    <div class="wahl" role="radiogroup" aria-labelledby="zahlt-titel">
${LAGEN.map(([an, name, ti, te], i) => `      <label><input type="radio" name="lage" value="${i}" data-anteil="${an}" data-titel="${esc(ti)}" data-text="${esc(te)}"${i ? "" : " checked"}><span>${name}</span></label>`).join("\n")}
    </div>
    <div class="zahlt__ergebnis">
      ${ring(a, a + " %", "Gegenseite")}
      <div aria-live="polite"><p class="zahlt__titel">${t}</p><p class="zahlt__text">${x}</p></div>
    </div>
    <label class="zahlt__regler" hidden><span>Anteil des Unfallgegners</span><input type="range" min="0" max="100" step="5" value="50"></label>
    <div class="balken" style="--anteil:${a}" aria-hidden="true"><i></i><i></i></div>
    <p class="balken__text" aria-hidden="true"><span>Gegenseite <b>${a} %</b></span><span>Ihre Seite <b>0 %</b></span></p>
  </form>`;
}

// „Was ist passiert?“ – Text geht erst beim Absenden an WhatsApp oder ins Formular weiter
const ANLIEGEN = [
  ["Unfall, nicht meine Schuld", "Ich hatte einen Unfall und war nicht schuld. ", 0],
  ["Versicherung kürzt", "Die Versicherung hat mein Gutachten gekürzt. ", 3],
  ["Kauf oder Verkauf", "Ich möchte den Wert eines Fahrzeugs bestimmen lassen. ", 2],
  ["Lkw oder Transporter", "Es geht um ein Nutzfahrzeug. ", 4],
  ["Wohnmobil", "Es geht um ein Wohnmobil. ", 5],
];
export function anliegen(s) {
  return `<div class="karte anliegen">
    <div class="anliegen__kopf">
      <img src="${s.u("bilder/nurettin-sogukcesme-256.webp")}" width="256" height="256" alt="${BETRIEB.inhaber}, Kfz-Sachverständiger" loading="lazy">
      <div><h2>Was ist passiert?</h2><p>Sie schreiben direkt mit ${BETRIEB.inhaber}. Kein Callcenter.</p></div>
    </div>
    <div class="anliegen__feld" hidden>
      <label class="nur-leser" for="anliegen-text">Was ist passiert?</label>
      <textarea id="anliegen-text" rows="3" placeholder="Zum Beispiel: Parkplatz in Bensheim, mir ist jemand hinten rechts aufgefahren."></textarea>
      <div class="anliegen__wahl">${ANLIEGEN.map(([n, x, b]) => `<button type="button" data-text="${esc(x)}" data-betreff="${b}">${n}</button>`).join("")}</div>
    </div>
    <div class="anliegen__senden">
      ${knopf({ href: BETRIEB.whatsapp, ico: WHATSAPP, art: "knopf--dunkel", attr: "data-whatsapp", text: "Per WhatsApp schicken" })}
      ${knopf({ href: "#kontakt", art: "knopf--rand", attr: "data-formular", text: "Ins Formular übernehmen" })}
    </div>
  </div>`;
}

export function bewertungsKarte() {
  const b = BETRIEB.bewertung;
  return `<a class="karte wert" href="#stimmen">
    ${ring(100, b.schnitt, "von 5")}
    <p><strong>${b.anzahl} Bewertungen auf Google</strong><span>„Super professionelle Arbeit, schnelle Termine, sehr faires Gutachten.“ Andre E.</span></p>
    <span class="rund">${SCHRAEG}</span>
  </a>`;
}

// Rechtsquellen, auf die sich die Kostenaussagen stützen
export const quellen = () => `<ul class="quellen">${QUELLEN.map((q) => `<li><a class="link" href="${q.url}" rel="noopener">${q.name}</a><p>${q.was}</p></li>`).join("")}</ul>`;

// Ansprechpartner: Passbild, Name, Abschluss, Sitz, Erreichbarkeit
export function ansprechpartner(s) {
  return `<div class="karte person-karte" role="group" aria-label="Ihr Ansprechpartner">
  <div class="person-karte__bild"><img src="${s.u("bilder/nurettin-sogukcesme-256.webp")}" width="256" height="256" alt="Nurettin Sogukcesme, Kfz-Sachverständiger" loading="lazy"></div>
  <p class="person-karte__name"><strong>${BETRIEB.inhaber}</strong><span>${BETRIEB.abschluss}<br>Freier Kfz-Sachverständiger</span></p>
  <dl>
    <div><dt>Sitz</dt><dd>${BETRIEB.strasse}, ${BETRIEB.plz} ${BETRIEB.ort}</dd></div>
    <div><dt>Erreichbar</dt><dd>${BETRIEB.zeiten}, <a href="${BETRIEB.telefonLink}">${BETRIEB.telefon}</a></dd></div>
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

export function stimmen(anzahl = 3, start = 0, titel = "") {
  const liste = STIMMEN.slice(start, start + anzahl);
  const b = BETRIEB.bewertung;
  return `<div class="stimmen">
  <div class="stimmen__kopf">${titel ? `<h2>${titel}</h2>` : ""}
    <div class="stimmen__wert">${ring(100, b.schnitt, "von 5")}<p><strong>${b.anzahl} Google-Bewertungen</strong><small>Stand ${b.stand}</small></p></div>
  </div>
  <div class="stimmen__liste">
${liste.map((x) => `    <blockquote class="karte stimme" data-neigen="3"><p>„${x.text}“</p><footer>${x.name} · Google-Bewertung</footer></blockquote>`).join("\n")}
  </div>
  <p class="stimmen__mehr"><a class="link" href="${BETRIEB.google}" rel="noopener">Alle Bewertungen auf Google ansehen ${PFEIL}</a></p>
</div>`;
}

export function brotkrumen(s, kette) {
  const teile = [["", "Startseite"], ...kette];
  return `<nav class="brotkrumen rahmen" aria-label="Sie sind hier"><ol>${teile.map(([p, n], i) => i === teile.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${s.u(p)}">${n}</a></li>`).join("")}</ol></nav>`;
}

// Seitenkopf für Unterseiten: großer Titel, Antwort zuerst („Kurz gesagt“).
// bild = Anlage als Karte rechts, grund = Aufnahme als dunkles Band hinter dem Titel, die Kurzantwort schwebt über der Kante
export function seitenkopf(s, { kette, eyebrow: e, h1, lead, kurzText, bild, grund }) {
  const text = `<div class="seitenkopf__text">
    ${eyebrow(e)}
    <h1>${titelStrich(h1)}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
  </div>`;
  const antwort = kurzText ? `<div class="karte seitenkopf__kurz">${kurz(kurzText)}
    <div class="verantwortlich"><img src="${s.u("bilder/nurettin-sogukcesme-256.webp")}" width="256" height="256" alt="" loading="lazy"><p>Verantwortlich: <strong>${BETRIEB.inhaber}</strong><br>${BETRIEB.abschluss}<br>Stand ${STAND.text}</p></div>
  </div>` : "";
  if (grund) return `<header class="kopfband nacht">
  <div class="kopfband__bild" aria-hidden="true">${s.bild(grund, { alt: "", sizes: "(min-width: 1000px) 60vw, 100vw", prio: true })}</div>
  ${brotkrumen(s, kette)}
  <div class="seitenkopf rahmen">
  ${text}
  </div>
</header>
<div class="rahmen kopfband__antwort">${antwort}</div>`;
  return `${brotkrumen(s, kette)}
<header class="seitenkopf rahmen${bild ? " seitenkopf--bild" : ""}">
  ${text}
  ${bild ? `<div class="seitenkopf__bild">${figurAnlage(s, bild, { prio: true, klasse: "karte", sizes: "(min-width: 1000px) 40vw, 100vw" })}</div>` : ""}
  ${antwort}
</header>
${massstab()}`;
}

export function schluss(s, { titel = "Unfall gehabt? Rufen Sie an.", text = `Die Erstanfrage ist kostenlos. Sie sprechen direkt mit mir, nicht mit einem Callcenter. ${BETRIEB.zeitenLang}.` } = {}) {
  return `<section class="schluss rahmen">
  <div class="schluss__innen">
    <img src="${s.u("bilder/nurettin-sogukcesme-256.webp")}" width="256" height="256" alt="" loading="lazy">
    <div>
      <h2>${titel}</h2>
      <p>${text}</p>
      <a class="schluss__tel" href="${BETRIEB.telefonLink}">${BETRIEB.telefon.replace(" ", "&nbsp;")}</a>
      ${knoepfe(s.u("kontakt/"))}
    </div>
  </div>
</section>`;
}

export function weitereLeistungen(s, ohne) {
  return `<ul class="querverweise">${LEISTUNGEN.filter((l) => l.slug !== ohne).map((l) => `<li><a href="${s.u(`leistungen/${l.slug}/`)}">${l.name} ${PFEIL}</a></li>`).join("")}</ul>`;
}

// Die sechs Leistungen als Karten in ungleichem Raster, jede mit Gutachtenfoto oder Messzeichnung
const LEISTUNGSFOTO = { unfallgutachten: "toyota-corolla-stossfaenger", "technische-analyse": "bmw-dellensegel-lack" };
const LEISTUNGSPUNKTE = {
  unfallgutachten: ["Reparaturkosten", "Wertminderung", "Wiederbeschaffungswert", "Reparaturdauer"],
  "technische-analyse": ["Vorschäden", "Reparaturkontrolle", "Vermessung"],
};
export function leistungsZeilen(s) {
  return `<ol class="leistungen">
${LEISTUNGEN.map((l, i) => {
    const foto = LEISTUNGSFOTO[l.slug];
    return `  <li class="leistung-${i + 1}"><a class="karte leistung${i === 1 || i === 4 ? " leistung--hoch" : ""}" data-neigen="3" href="${s.u(`leistungen/${l.slug}/`)}">
    <span class="leistung__text"><span class="leistung__nr">${nummer(i + 1)}</span><strong>${l.name}</strong><span>${l.kurz}</span>${LEISTUNGSPUNKTE[l.slug] ? `<span class="merkmale">${LEISTUNGSPUNKTE[l.slug].map((p) => `<span>${p}</span>`).join("")}</span>` : ""}</span>
    ${foto ? `<span class="leistung__bild">${s.bild(foto, { alt: altText(anlage(foto)), sizes: "(min-width: 1000px) 400px, 100vw" })}</span>` : `<span class="leistung__bild leistung__bild--plan">${ZEICHNUNG[l.slug]}</span>`}
    <span class="rund">${SCHRAEG}</span>
  </a></li>`;
  }).join("\n")}
</ol>`;
}

// Mappe: ein Gutachten als Papierstapel (Muster, ohne erfundene Angaben), Deckblatt mit echter Aufnahme
export const mappe = (s) => `<div class="mappe" data-neigen="7" aria-hidden="true">
  <i></i><i></i>
  <div class="mappe__blatt"><img src="${s.u("bilder/logo-hell.svg")}" width="360" height="123" alt="" loading="lazy"><b>Gutachten</b><span class="mappe__bild">${s.bild("bmw-x1-streifschaden", { alt: "", sizes: "320px" })}</span><u></u><u></u><u></u><em>Muster</em></div>
</div>`;

// Beiwerk neben Fragenlisten
export const rueckfrage = (s) => `<div class="rueckfrage"><img src="${s.u("bilder/nurettin-sogukcesme-256.webp")}" width="256" height="256" alt="" loading="lazy"><p><strong>Ihre Frage ist nicht dabei?</strong><a href="#kontakt">Frage schreiben ${PFEIL}</a><span>Direkt an mich, kein Callcenter.</span></p></div>`;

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
  ${knopf({ text: "Anfrage senden" })}
  <p class="st-form__status" role="status" hidden></p>
</form>`;
}

// Lageskizze: Heppenheim in der Mitte, Kreise 10/20/30 km Luftlinie. 1 km = 9 Einheiten.
// Lage der Orte aus Koordinaten (gerundet) – eine Skizze, keine Karte.
const ORTE = [
  ["Bensheim", 49.681, 8.618], ["Zwingenberg", 49.723, 8.611], ["Lorsch", 49.653, 8.568], ["Bürstadt", 49.643, 8.454, "oben"],
  ["Lampertheim", 49.597, 8.471], ["Viernheim", 49.540, 8.578], ["Weinheim", 49.549, 8.665], ["Mannheim", 49.487, 8.466],
  ["Worms", 49.632, 8.359], ["Darmstadt", 49.873, 8.651], ["Heidelberg", 49.398, 8.672], ["Lindenfels", 49.684, 8.781],
  ["Fürth (Odw.)", 49.650, 8.783], ["Biblis", 49.691, 8.457],
];
export function lageskizze() {
  const H = [49.641, 8.638];
  const xy = (lat, lon) => [Math.round((lon - H[1]) * 72.2 * 9), Math.round(-(lat - H[0]) * 111.2 * 9)];
  const orte = ORTE.map(([n, lat, lon, lage]) => {
    const [x, y] = xy(lat, lon);
    const links = x < -30;
    if (lage === "oben") return `<g class="ort"><circle cx="${x}" cy="${y}" r="5"/><text x="${x + 4}" y="${y - 11}" text-anchor="end">${n}</text></g>`;
    return `<g class="ort"><circle cx="${x}" cy="${y}" r="5"/><text x="${x + (links ? -10 : 10)}" y="${y + 7}" text-anchor="${links ? "end" : "start"}">${n}</text></g>`;
  }).join("");
  return `<figure class="skizze">
  <svg viewBox="-300 -300 600 600" role="img" aria-labelledby="skizze-titel">
    <title id="skizze-titel">Lageskizze: Heppenheim und Orte in der Umgebung, Kreise im Abstand von 10, 20 und 30 Kilometern</title>
    <defs><radialGradient id="skizze-licht"><stop offset="0" stop-color="#5b95ff" stop-opacity=".75"/><stop offset=".45" stop-color="#1f62d6" stop-opacity=".28"/><stop offset="1" stop-color="#1f62d6" stop-opacity="0"/></radialGradient></defs>
    <circle r="290" fill="url(#skizze-licht)"/><circle class="skizze__welle" r="270"/>
    <g class="skizze__kreise">${[90, 180, 270].map((r, i) => `<circle r="${r}"/><text x="${Math.round(r * 0.809) + 6}" y="${Math.round(r * 0.588) + 8}">${(i + 1) * 10} km</text>`).join("")}</g>
    <path class="skizze__kreuz" d="M-300 0H300M0 -300V300"/>
    ${orte}
    <g class="ort ort--mitte"><rect x="-8" y="-8" width="16" height="16"/><text x="0" y="36" text-anchor="middle">Heppenheim</text></g>
    <g class="skizze__mass"><path d="M-280 280h90M-280 274v12M-235 277v6M-190 274v12"/><text x="-280" y="268">0</text><text x="-190" y="268" text-anchor="middle">10 km</text></g>
    <text class="skizze__nord" x="270" y="-270" text-anchor="middle">N ↑</text>
  </svg>
  <figcaption>Lageskizze. Kreise: 10, 20 und 30 km Luftlinie um Heppenheim.</figcaption>
</figure>`;
}
