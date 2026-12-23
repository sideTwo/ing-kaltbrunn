// Stammdaten und Bausteine an EINER Stelle. Adresse, Telefon, Zeiten nur hier ändern.

export const DOMAIN = "https://ing-kaltbrunn.de/";

export const BETRIEB = {
  name: "Ingenieurbüro Kaltbrunn",
  auchGenannt: "Ingenieurbüro Nuri",
  inhaber: "Nurettin Sogukcesme",
  abschluss: "B. Eng. Maschinenbau",
  beruf: "Kfz-Sachverständiger",
  strasse: "Mannheimer Straße 1",
  plz: "64646",
  ort: "Heppenheim",
  region: "in der Bergstraße, im Rhein-Neckar- und im Rhein-Main-Gebiet",
  telefon: "0176 37998836",
  telefonIntl: "+49 176 37998836",
  telefonLink: "tel:+4917637998836",
  whatsapp: "https://wa.me/4917637998836",
  mail: "info@ing-kaltbrunn.de",
  zeiten: "Mo–Fr 8–18 Uhr",
  zeitenLang: "Montag bis Freitag, 8 bis 18 Uhr",
  google: "https://share.google/R1Ykk0Uk0Oa66Wgu0",
  bewertung: { schnitt: "5,0", anzahl: 25, stand: "November 2026" },
  route: "https://www.google.com/maps/dir/?api=1&destination=Mannheimer+Stra%C3%9Fe+1%2C+64646+Heppenheim",
};

// Stand der Texte: steht sichtbar auf jeder Inhaltsseite und im JSON-LD (dateModified)
export const STAND = { text: "Dezember 2026", iso: "2026-12-23" };

export const esc = (t = "") =>
  String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- Zeichen ---------- */
export const HOERER = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z" fill="currentColor"/></svg>`;
export const WHATSAPP = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
export const PFEIL = `<svg class="ico ico--pfeil" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/></svg>`;

// Knopf: Punkt (mit oder ohne Zeichen) füllt bei Maus/Tastatur/Druck den Knopf,
// der Text gleitet hinaus, derselbe Text kommt mit Pfeil herein. Der zweite Text steht nur im CSS (data-text),
// damit Suchmaschinen und Vorleser ihn nicht doppelt lesen.
export const knopf = ({ text, href, ico = "", art = "", attr = "" }) => {
  const k = `class="knopf${art ? " " + art : ""}"${attr ? " " + attr : ""}`;
  const innen = `<i class="knopf__punkt${ico ? " knopf__punkt--ico" : ""}">${ico}</i><span class="knopf__text">${text}</span><span class="knopf__neu" aria-hidden="true" data-text="${esc(text)}">${PFEIL}</span>`;
  return href ? `<a ${k} href="${href}">${innen}</a>` : `<button ${k} type="submit">${innen}</button>`;
};

// Dünne Linien-Zeichen für Werkzeuge und Karten
const strich = (d, k = "") => `<svg class="ico ico--strich ${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const SCHRAEG = strich("M7 17 17 7M8.5 7H17v8.5");
export const AUGE = strich("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z");
export const LUPE = strich("M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5");
export const PAUSE = strich("M9 6v12M15 6v12", "ico--pause");
export const WEITER = strich("M8 5.5v13l10.5-6.5Z", "ico--weiter");

/* ---------- Leistungen: Reihenfolge = Menü, Startseite, Hub ---------- */
export const LEISTUNGEN = [
  { slug: "unfallgutachten", name: "Unfallgutachten", kurz: "Nach einem unverschuldeten Unfall: Schaden, Wertminderung und Nutzungsausfall festhalten. Die Kosten trägt die Versicherung des Unfallgegners." },
  { slug: "wertgutachten", name: "Wertgutachten", kurz: "Für Kauf, Verkauf oder Versicherung: ein belegter Wert, den Sie einem Käufer, Verkäufer oder Ihrer Versicherung vorlegen können." },
  { slug: "gegengutachten", name: "Gutachten prüfen und Gegengutachten", kurz: "Die Versicherung kürzt oder ein Gutachten ist nicht schlüssig: Ich prüfe es Punkt für Punkt und halte dagegen, wo es nötig ist." },
  { slug: "nutzfahrzeuge-fuhrpark", name: "Nutzfahrzeuge und Fuhrpark", kurz: "Lkw, Transporter, Busse und Anhänger, dazu die technische Betreuung ganzer Flotten. Hier habe ich als Mechatroniker angefangen." },
  { slug: "wohnmobil-wohnwagen", name: "Wohnmobil und Wohnwagen", kurz: "Fahrzeug und Wohnung zugleich: Schaden bewerten, Wert ermitteln, Technik von Fahrgestell bis Aufbau beurteilen." },
  { slug: "technische-analyse", name: "Karosserievermessung und technische Analyse", kurz: "Verdeckte Vorschäden finden, Reparaturen kontrollieren, unklare Fehlerbilder technisch herleiten." },
];

/* ---------- Rechtsquellen: am Wortlaut geprüft am 2026-12-23 ---------- */
export const QUELLEN = [
  { name: "§ 249 BGB", was: "Wer den Schaden verursacht, muss den Zustand vor dem Unfall herstellen oder den Geldbetrag dafür zahlen. Darauf stützt sich auch der Anspruch auf die Gutachterkosten.", url: "https://www.gesetze-im-internet.de/bgb/__249.html" },
  { name: "BGH, 30. November 2004, VI ZR 365/03", was: "Ab rund 716 Euro Schaden durfte ein Gericht den Bagatellschaden verneinen. Der Betrag liegt laut BGH im Bereich der allgemein angenommenen Bagatellgrenze.", url: "https://lexetius.com/2004,3154" },
  { name: "BGH, 7. Februar 2012, VI ZR 133/11", was: "Bei geteilter Schuld werden die Gutachterkosten wie der übrige Schaden nur im Umfang der Haftungsquote ersetzt.", url: "https://www.otto-schmidt.de/news//schadensersatz-nach-verkehrsunfallen-bgh-entscheidet-sich-fur-quotelung-von-sachverstandigenkosten-2012-02-08.html" },
];

/* ---------- Kundenstimmen: wörtlich aus dem Google-Profil, Namen gekürzt (Stand November 2026) ---------- */
export const STIMMEN = [
  { name: "Andre E.", text: "Kann das Ingenieurbüro Nuri nur jedem empfehlen. Bei mir wurde ein Unfallgutachten erstellt. Super professionelle Arbeit, schnelle Termine, sehr faires Gutachten. Genau so, wie es sein soll. Es hat einfach alles gepasst!" },
  { name: "Albi R.", text: "Ich bin mit dem Kfz-Gutachten wirklich sehr zufrieden. Nuri war von Anfang an freundlich, kompetent und zuverlässig. Er hat sich Zeit genommen, alles verständlich zu erklären, und das Gutachten wurde zügig sowie sehr sorgfältig erstellt." },
  { name: "Baris K.", text: "Herr Nuri war nicht nur sehr kompetent, sondern auch überaus freundlich und geduldig. Er hat alle meine Fragen verständlich beantwortet und den gesamten Prozess transparent erklärt. Besonders beeindruckt hat mich, wie schnell ich einen Termin erhalten habe." },
  { name: "Aysun B.", text: "Ich kann Nuri als Gutachter nur wärmstens empfehlen. Er war äußerst professionell, pünktlich und nahm sich viel Zeit, um alle Details meines Autos gründlich zu prüfen. Seine Expertise und klare Erklärung der Ergebnisse haben mir sehr geholfen, alles genau zu verstehen. Ich fühlte mich bestens betreut und geschätzt – ein Service, wie man ihn sich wünscht!" },
  { name: "Daniel M.", text: "Ein Freund hat mir diesen Gutachter empfohlen und es hat sich definitiv gelohnt! Die Kontaktaufnahme war schnell und unkompliziert, und wir konnten schnell einen Termin vereinbaren. Der Gutachter erwies sich als äußerst kompetent und bot mir eine ausgezeichnete Unterstützung. Ich wurde über alle Schritte gründlich aufgeklärt und stets auf dem neuesten Stand gehalten." },
  { name: "Baryalei A.", text: "Nuri arbeitet schnell und professionell. Ich bin sehr zufrieden. Gutachten bei Nuri kann ich nur weiter empfehlen." },
];

/* ---------- Anlagen: echte Aufnahmen aus abgeschlossenen Gutachten (Texte von der alten Seite, vom Kunden freigegeben) ---------- */
export const ANLAGEN = [
  { bild: "mercedes-e-klasse-front-massstab", wagen: "Mercedes-Benz E-Klasse", titel: "Front rechts, mit Maßstab", monat: "Juli 2025",
    text: "Der Maßstab hält die Höhe über der Fahrbahn fest, bevor das Fahrzeug bewegt wird. Danach lässt sie sich nicht mehr sauber ermitteln." },
  { bild: "bmw-x1-streifschaden", wagen: "BMW X1", titel: "Streifschaden über beide Türen", monat: "Februar 2026",
    text: "Langgezogener Streifschaden über hintere Tür, Schweller und Seitenwand. Die Höhe über der Fahrbahn zeigt, welche Fahrzeughöhe zum Schadenbild passt." },
  { bild: "toyota-corolla-heck-links", wagen: "Toyota Corolla Hybrid", titel: "Lenkachse gebrochen", monat: "Januar 2025",
    text: "Von außen sieht man Stoßfänger und Radlauf. Dass die Achse gebrochen ist, zeigt sich erst darunter. Solche verdeckten Schäden entscheiden über die Reparaturkosten." },
  { bild: "bmw-dellensegel-lack", wagen: "BMW", titel: "Delle im Dellensegel", monat: "Mai 2025",
    text: "Eine flache Delle sieht man auf dunklem Lack kaum. Im gespiegelten Streifenmuster verzieht sie sich zum Wirbel und ist damit belegt. Mit derselben Technik prüft man in der Fertigung Oberflächen." },
  { bild: "toyota-corolla-stossfaenger", wagen: "Toyota Corolla Hybrid", titel: "Heckstoßfänger im Detail", monat: "August 2024",
    text: "Stoßfänger großflächig eingedrückt und aufgerissen. Kunststoff federt zurück: Ohne Aufnahme im verformten Zustand lässt sich die Tiefe später nicht mehr belegen." },
  { bild: "audi-a5-front-massstab", wagen: "Audi A5", titel: "Front, Aufnahme mit Maßstab", monat: "Juli 2024",
    text: "Auch ohne sichtbare Verformung gehört die Aufnahme dazu. Sie belegt den Zustand zum Zeitpunkt der Besichtigung." },
  { bild: "audi-a6-heck-rechts", wagen: "Audi A6", titel: "Heckschaden mit starker Verformung", monat: "Juni 2024",
    text: "Streifspuren und Dellen im Heck sind nur das, was von außen zu sehen ist. Erst am zerlegten Fahrzeug zeigt sich der ganze Schaden." },
];
export const anlage = (bild) => {
  const i = ANLAGEN.findIndex((a) => a.bild === bild);
  if (i < 0) throw new Error("Anlage fehlt: " + bild);
  return { ...ANLAGEN[i], nr: i + 1, punkte: BEFUNDE[bild] || [] };
};

// Befund-Markierungen je Foto: [x %, y %, Text]. Nur was der Fall-Text belegt.
export const BEFUNDE = {
  "mercedes-e-klasse-front-massstab": [[23, 44, "Maßstab: Höhe über der Fahrbahn"], [40, 30, "Front rechts"]],
  "bmw-x1-streifschaden": [[20, 34, "Seitenwand"], [50, 47, "Hintere Tür"], [42, 54, "Schweller"], [64, 30, "Maßstab: Höhe über der Fahrbahn"]],
  "toyota-corolla-heck-links": [[80, 32, "Stoßfänger und Radlauf"], [49, 62, "Lenkachse gebrochen, von außen verdeckt"]],
  "bmw-dellensegel-lack": [[61, 48, "Delle: Streifenmuster verzieht sich"]],
  "toyota-corolla-stossfaenger": [[42, 33, "Stoßfänger eingedrückt"], [55, 63, "Kunststoff aufgerissen"]],
  "audi-a5-front-massstab": [[77, 55, "Maßstab: Höhe über der Fahrbahn"]],
  "audi-a6-heck-rechts": [[32, 50, "Dellen im Heck"], [53, 64, "Streifspuren"]],
};
